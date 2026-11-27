import os, sys, subprocess, json, time, re

FFMPEG = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')
assert os.path.exists(FFMPEG), f"FFmpeg not found at {FFMPEG}"

def escape_ffmpeg_text(text):
    if not text:
        return ""
    # Escape characters for FFmpeg drawtext: ' -> ’, , -> \,, : -> \:
    return text.replace("'", "’").replace(",", "\\,").replace(":", "\\:").replace(";", "\\;").replace("%", "\\%")

def get_audio_duration(wav_path):
    cmd = [FFMPEG, '-i', wav_path]
    res = subprocess.run(cmd, capture_output=True, text=True)
    for line in res.stderr.splitlines():
        if "Duration:" in line:
            m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", line)
            if m:
                h, mins, s = m.groups()
                return int(h)*3600 + int(mins)*60 + float(s)
    return 0.0

def synthesize_audio_tracks(shots, audio_dir):
    os.makedirs(audio_dir, exist_ok=True)
    ps_lines = [
        'Add-Type -AssemblyName "System.Runtime.WindowsRuntime"',
        '[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null',
        '[Windows.Storage.Streams.DataReader, Windows.Storage, ContentType = WindowsRuntime] | Out-Null',
        '$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer',
        '$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Zira*" } | Select-Object -First 1',
        '$synth.Voice = $voice',
        '$asTaskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq \'AsTask\' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1',
        '$closedMethod = $asTaskMethod.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])',
        '$asStreamMethod = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq \'AsStreamForRead\' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1',
        'function Synth-SSML($ssml, $outPath) {',
        '    $asyncOp = $synth.SynthesizeSsmlToStreamAsync($ssml)',
        '    $task = $closedMethod.Invoke($null, @($asyncOp))',
        '    $task.Wait()',
        '    $stream = $task.Result',
        '    $netStream = $asStreamMethod.Invoke($null, @($stream))',
        '    $fileStream = [System.IO.File]::Create($outPath)',
        '    $netStream.CopyTo($fileStream)',
        '    $fileStream.Flush()',
        '    $fileStream.Close()',
        '    $netStream.Close()',
        '}'
    ]
    
    for idx, s in enumerate(shots, 1):
        ssml_esc = s['ssml'].replace('"', '`"')
        out_wav = os.path.join(audio_dir, f"shot_{idx}.wav").replace('\\', '/')
        ps_lines.append(f'$s_{idx} = @"\n{s["ssml"]}\n"@')
        ps_lines.append(f'Synth-SSML $s_{idx} "{out_wav}"')
        
    ps_file = os.path.join(audio_dir, "synth.ps1")
    with open(ps_file, "w", encoding="utf-8") as f:
        f.write("\n".join(ps_lines))
        
    print(f"Synthesizing voice tracks for {len(shots)} shots via WinRT OneCore Zira...")
    res = subprocess.run(["powershell", "-ExecutionPolicy", "Bypass", "-File", ps_file], capture_output=True, text=True)
    if res.returncode != 0:
        print("Speech synthesis error:", res.stderr)
        raise RuntimeError(res.stderr)
    print("Voice tracks synthesized successfully.")

def assemble_master_audio(shots, audio_dir, pause_between=0.20):
    shot_durations = []
    shot_wavs = []
    for idx in range(1, len(shots) + 1):
        wav_p = os.path.join(audio_dir, f"shot_{idx}.wav")
        dur = get_audio_duration(wav_p)
        shot_durations.append(dur)
        shot_wavs.append(wav_p)
        
    # Calculate exact start times with natural pause
    timeline = []
    current_time = 0.40 # small initial breath
    for idx, dur in enumerate(shot_durations):
        t_start = current_time
        t_end = t_start + dur
        timeline.append({
            "idx": idx + 1,
            "t_start": t_start,
            "t_end": t_end,
            "audio_dur": dur,
            "shot_dur": dur + pause_between
        })
        current_time = t_end + pause_between
        
    total_audio_dur = current_time + 0.50
    master_wav = os.path.join(audio_dir, "master_narration.wav")
    
    filter_inputs = []
    filter_delays = []
    for idx, t in enumerate(timeline):
        filter_inputs.extend(['-i', shot_wavs[idx]])
        delay_ms = int(t['t_start'] * 1000)
        filter_delays.append(f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={delay_ms}|{delay_ms}[a{idx+1}]")
        
    mix_ins = "".join([f"[a{i+1}]" for i in range(len(timeline))])
    filter_complex = f"{';'.join(filter_delays)};[asil]{mix_ins}amix=inputs={len(timeline)+1}:duration=first:dropout_transition=2[amaster]"
    
    cmd = [
        FFMPEG, '-y',
        *filter_inputs,
        '-f', 'lavfi', '-i', f'anullsrc=r=48000:cl=stereo',
        '-filter_complex',
        f"{';'.join(filter_delays)};[{len(timeline)}:a]atrim=duration={total_audio_dur:.2f}[asil];[asil]{mix_ins}amix=inputs={len(timeline)+1}:duration=first:dropout_transition=2[amaster]",
        '-map', '[amaster]',
        '-t', f"{total_audio_dur:.2f}",
        '-c:a', 'pcm_s16le',
        master_wav
    ]
    
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print("Master audio assembly error:", res.stderr)
        raise RuntimeError(res.stderr)
        
    return master_wav, timeline, total_audio_dur

def build_vtt_file(shots, timeline, vtt_path):
    lines = ["WEBVTT\n"]
    for idx, (s, t) in enumerate(zip(shots, timeline), 1):
        s_h = int(t['t_start'] // 3600)
        s_m = int((t['t_start'] % 3600) // 60)
        s_s = t['t_start'] % 60
        e_h = int(t['t_end'] // 3600)
        e_m = int((t['t_end'] % 3600) // 60)
        e_s = t['t_end'] % 60
        
        start_str = f"{s_h:02d}:{s_m:02d}:{s_s:06.3f}"
        end_str = f"{e_h:02d}:{e_m:02d}:{e_s:06.3f}"
        lines.append(f"{idx}\n{start_str} --> {end_str}\n{s['sub_text']}\n")
        
    with open(vtt_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print(f"Generated VTT subtitles: {vtt_path}")

def render_shot_clip(shot, shot_meta, clip_path, header_overlay, specialty_name):
    dur = shot_meta['shot_dur']
    frames = int(dur * 30)
    img_p = shot['base_image']
    assert os.path.exists(img_p), f"Image not found: {img_p}"
    
    # 1. Camera Motion
    cam = shot.get('camera', 'zoom_in')
    if cam == 'zoom_in':
        zoom_expr = f"min(1.0+0.10*on/{frames},1.10)"
        x_expr = "iw/2-(iw/zoom/2)"
        y_expr = "ih/2-(ih/zoom/2)"
    elif cam == 'zoom_out':
        zoom_expr = f"max(1.10-0.10*on/{frames},1.0)"
        x_expr = "iw/2-(iw/zoom/2)"
        y_expr = "ih/2-(ih/zoom/2)"
    elif cam == 'pan_right':
        zoom_expr = "1.08"
        x_expr = f"(iw-iw/zoom)*(on/{frames})"
        y_expr = "ih/2-(ih/zoom/2)"
    elif cam == 'pan_left':
        zoom_expr = "1.08"
        x_expr = f"(iw-iw/zoom)*(1-on/{frames})"
        y_expr = "ih/2-(ih/zoom/2)"
    else:
        zoom_expr = f"min(1.0+0.08*on/{frames},1.08)"
        x_expr = "iw/2-(iw/zoom/2)"
        y_expr = "ih/2-(ih/zoom/2)"

    # 2. Dynamic Biological / Medical Procedural Movement
    pulse_filter = "eq=contrast='1.0+0.045*sin(2*PI*t*1.2)':brightness='0.02*sin(2*PI*t*1.2)':saturation=1.06"
    
    # 3. Dynamic Procedural Flowing Energy / Particle / Light Wave
    mtype = shot.get('motion_type', 'flow')
    if mtype == 'pulsing_blood_flow':
        # Flowing blood luminous sweep + vascular focus
        fx_filter = (
            "drawbox=x='mod(t*520\\,2500)-250':y=0:w=220:h=1080:color=red@0.06:t=fill,"
            "drawbox=x='mod(t*520\\,2500)-180':y=0:w=80:h=1080:color=#FFB4B4@0.08:t=fill"
        )
    elif mtype == 'advancing_catheter' or mtype == 'guidewire':
        # Catheter guide wire tracking beam
        fx_filter = (
            "drawbox=x='mod(t*480\\,2400)-200':y=0:w=160:h=1080:color=#38BDF8@0.07:t=fill,"
            "drawbox=x='mod(t*480\\,2400)-140':y=0:w=40:h=1080:color=white@0.12:t=fill"
        )
    elif mtype == 'balloon_expansion' or mtype == 'stent_expansion':
        # Expanding radial procedural glow
        fx_filter = (
            "drawbox=x=820:y=400:w=280:h=280:color=#E8C170@0.12:t=fill,"
            "drawbox=x='mod(t*450\\,2400)-200':y=0:w=180:h=1080:color=#D2B27A@0.06:t=fill"
        )
    elif mtype == 'dbs_stimulation':
        # Concentric neurostimulation waves
        fx_filter = (
            "drawbox=x=980:y=380:w=200:h=200:color=#38BDF8@0.12:t=fill,"
            "drawbox=x=930:y=330:w=300:h=300:color=#60A5FA@0.08:t=fill"
        )
    elif mtype == 'radiation_beam':
        # High-energy photon radiation beam traversal
        fx_filter = (
            "drawbox=x='mod(t*380\\,2200)-150':y=0:w=140:h=1080:color=#F59E0B@0.09:t=fill,"
            "drawbox=x='mod(t*380\\,2200)-100':y=0:w=40:h=1080:color=white@0.14:t=fill"
        )
    elif mtype == 'joint_articulation':
        # Smooth metallic articulation sweep
        fx_filter = (
            "drawbox=x='mod(t*460\\,2600)-200':y=0:w=180:h=1080:color=#94A3B8@0.08:t=fill,"
            "drawbox=x='mod(t*460\\,2600)-130':y=0:w=50:h=1080:color=white@0.10:t=fill"
        )
    elif mtype == 'spine_decompression':
        # Microscopic surgical illumination beam
        fx_filter = (
            "drawbox=x=860:y=390:w=220:h=220:color=#38BDF8@0.12:t=fill,"
            "drawbox=x='mod(t*420\\,2300)-180':y=0:w=150:h=1080:color=white@0.06:t=fill"
        )
    elif mtype == 'cellular_attack' or mtype == 'cellular':
        # Cytotoxic lysis glow pulses
        fx_filter = (
            "drawbox=x=840:y=420:w=240:h=240:color=#EC4899@0.12:t=fill,"
            "drawbox=x='mod(t*440\\,2400)-180':y=0:w=160:h=1080:color=#A855F7@0.06:t=fill"
        )
    else: # general biological fluid flow
        fx_filter = (
            "drawbox=x='mod(t*460\\,2400)-200':y=0:w=180:h=1080:color=#38BDF8@0.06:t=fill,"
            "drawbox=x='mod(t*460\\,2400)-130':y=0:w=50:h=1080:color=white@0.08:t=fill"
        )

    # 4. Branding & Left Info Card Overlays
    kicker_esc = escape_ffmpeg_text(shot.get('kicker', 'CLINICAL EDUCATION'))
    head_l1 = escape_ffmpeg_text(shot.get('headline_l1', ''))
    head_l2 = escape_ffmpeg_text(shot.get('headline_l2', ''))
    
    # 5. Subtitle Typography (Centered at y=960, font 28, drop shadow, NO dark box)
    sub_l1 = escape_ffmpeg_text(shot.get('sub_l1', shot.get('sub_text', '')))
    sub_l2 = escape_ffmpeg_text(shot.get('sub_l2', ''))
    
    # Left info card draw elements:
    card_h = 74 if head_l2 else 50
    left_card_filters = [
        f"drawbox=x=80:y=130:w=4:h={card_h}:color=#D2B27A:t=fill",
        f"drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='{kicker_esc}':fontsize=13:fontcolor=#D2B27A:x=94:y=132",
        f"drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='{head_l1}':fontsize=28:fontcolor=white:x=94:y=154"
    ]
    if head_l2:
        left_card_filters.append(f"drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='{head_l2}':fontsize=28:fontcolor=white:x=94:y=188")
        
    # Top-right specialty indicator
    spec_esc = escape_ffmpeg_text(f"KNOWLEDGE CENTRE · {specialty_name.upper()}")
    spec_filter = f"drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='{spec_esc}':fontsize=14:fontcolor=#94A3B8:x=w-tw-80:y=45"
    
    # Anatomical Callout Badge (if provided)
    badge_filters = []
    if shot.get('badge_text') and shot.get('badge_pos'):
        bx, by, lx1, ly1, lx2, ly2 = shot['badge_pos']
        btext_esc = escape_ffmpeg_text(shot['badge_text'])
        # Leader line
        badge_filters.append(f"drawbox=x={lx1}:y={ly1}:w={abs(lx2-lx1)}:h=2:color=#D2B27A@0.8:t=fill")
        # Dot
        badge_filters.append(f"drawbox=x={lx1-4}:y={ly1-4}:w=8:h=8:color=#E8C170:t=fill")
        # Pill badge background
        badge_filters.append(f"drawbox=x={bx}:y={by}:w=240:h=36:color=#0A1830@0.85:t=fill")
        badge_filters.append(f"drawbox=x={bx}:y={by}:w=240:h=36:color=#D2B27A@0.5:t=1")
        # Pill text
        badge_filters.append(f"drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='{btext_esc}':fontsize=15:fontcolor=white:x={bx}+14:y={by}+10")

    # Subtitles: Active during speech
    sub_filters = []
    if sub_l2:
        sub_filters.append(f"drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='{sub_l1}':fontsize=28:fontcolor=white:shadowcolor=black@0.85:shadowx=2:shadowy=2:x=(w-tw)/2:y=942")
        sub_filters.append(f"drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='{sub_l2}':fontsize=28:fontcolor=white:shadowcolor=black@0.85:shadowx=2:shadowy=2:x=(w-tw)/2:y=976")
    else:
        sub_filters.append(f"drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='{sub_l1}':fontsize=28:fontcolor=white:shadowcolor=black@0.85:shadowx=2:shadowy=2:x=(w-tw)/2:y=960")

    # Assemble filter chain
    fc = [
        f"[0:v]scale=2160:1215,zoompan=z='{zoom_expr}':x='{x_expr}':y='{y_expr}':d={frames}:s=1920x1080:fps=30[panned]",
        f"[panned]{pulse_filter},{fx_filter}[motion_fx]",
        f"[motion_fx][1:v]overlay=0:0[with_logo]",
        f"[with_logo]{','.join(left_card_filters)}"
    ]
    if badge_filters:
        fc[-1] += f",{','.join(badge_filters)}"
    if sub_filters:
        fc[-1] += f",{','.join(sub_filters)}"
    fc[-1] += f"[final_out]"
    
    filter_graph = ";".join(fc)
    
    cmd = [
        FFMPEG, '-y',
        '-loop', '1', '-i', img_p,
        '-i', header_overlay,
        '-filter_complex', filter_graph,
        '-map', '[final_out]',
        '-c:v', 'libx264',
        '-preset', 'veryfast',
        '-crf', '19',
        '-pix_fmt', 'yuv420p',
        '-frames:v', str(frames),
        '-r', '30',
        clip_path
    ]
    
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"Error rendering shot clip {clip_path}:", res.stderr)
        raise RuntimeError(res.stderr)

def render_closing_card(out_path, duration=3.5):
    frames = int(duration * 30)
    filter_graph = (
        "color=c=#0A1830:s=1920x1080:d=3.5:r=30[bg];"
        "[bg]drawbox=x=860:y=340:w=200:h=6:color=#D2B27A:t=fill,"
        "drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='NUHAVI HEALTH':fontsize=48:fontcolor=white:x=(w-text_w)/2:y=370,"
        "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='Transforming Specialised Care in India':fontsize=22:fontcolor=#D2B27A:x=(w-text_w)/2:y=434,"
        "drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='www.nuhavi.com':fontsize=22:fontcolor=#CBD5E1:x=(w-text_w)/2:y=492,"
        "drawbox=x=480:y=620:w=960:h=1:color=#1E293B:t=fill,"
        "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='Clinical Explainer Series · Patient Medical Guide':fontsize=16:fontcolor=#94A3B8:x=(w-text_w)/2:y=640[out]"
    )
    cmd = [
        FFMPEG, '-y',
        '-filter_complex', filter_graph,
        '-map', '[out]',
        '-c:v', 'libx264',
        '-preset', 'veryfast',
        '-crf', '19',
        '-pix_fmt', 'yuv420p',
        '-frames:v', str(frames),
        '-r', '30',
        out_path
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print("Closing card render error:", res.stderr)
        raise RuntimeError(res.stderr)

def render_complete_topic_video(config):
    topic_id = config['id']
    title = config['title']
    print(f"\n=======================================================")
    print(f"PRODUCING 3D ANIMATION VIDEO: {topic_id} - {title}")
    print(f"=======================================================")
    t0_all = time.time()
    
    scratch_dir = os.path.abspath(f"scratch/{config['slug']}_engine")
    os.makedirs(scratch_dir, exist_ok=True)
    
    audio_dir = os.path.join(scratch_dir, "audio")
    clips_dir = os.path.join(scratch_dir, "clips")
    os.makedirs(clips_dir, exist_ok=True)
    
    shots = config['shots']
    header_overlay = config['header_overlay']
    specialty = config['specialty_name']
    
    # Step 1: Synthesize all speech tracks
    synthesize_audio_tracks(shots, audio_dir)
    
    # Step 2: Assemble master narration audio track
    master_wav, timeline, total_audio_dur = assemble_master_audio(shots, audio_dir, pause_between=0.20)
    print(f"Master audio assembled: {master_wav} ({total_audio_dur:.2f}s)")
    
    # Step 3: Build WebVTT subtitle file
    build_vtt_file(shots, timeline, config['output_vtt'])
    if config.get('dist_vtt'):
        import shutil
        shutil.copy2(config['output_vtt'], config['dist_vtt'])
        
    # Step 4: Render individual 3D motion shot clips
    clip_paths = []
    for idx, (s, t) in enumerate(zip(shots, timeline), 1):
        cp = os.path.join(clips_dir, f"shot_{idx}.mp4")
        clip_paths.append(cp)
        print(f"[{idx}/{len(shots)}] Rendering Shot {idx}: '{s['headline_l1']}' ({t['shot_dur']:.2f}s, {s['motion_type']})...")
        t_shot0 = time.time()
        render_shot_clip(s, t, cp, header_overlay, specialty)
        print(f" -> Shot {idx} rendered in {time.time()-t_shot0:.2f}s")
        
    # Step 5: Render closing card
    closing_card_path = os.path.join(clips_dir, "closing_card.mp4")
    render_closing_card(closing_card_path, duration=3.0)
    clip_paths.append(closing_card_path)
    
    # Step 6: Concat shots and mux with audio
    concat_list = os.path.join(scratch_dir, "concat.txt")
    with open(concat_list, "w", encoding="utf-8") as f:
        for cp in clip_paths:
            f.write(f"file '{cp.replace(chr(92), '/')}'\n")
            
    final_mp4 = config['output_mp4']
    print(f"Concatenating {len(clip_paths)} clips and muxing with master audio...")
    mux_cmd = [
        FFMPEG, '-y',
        '-f', 'concat',
        '-safe', '0',
        '-i', concat_list,
        '-i', master_wav,
        '-c:v', 'libx264',
        '-preset', 'fast',
        '-crf', '19',
        '-pix_fmt', 'yuv420p',
        '-c:a', 'aac',
        '-b:a', '192k',
        '-ac', '2',
        '-shortest',
        final_mp4
    ]
    res = subprocess.run(mux_cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print("Muxing error:", res.stderr)
        raise RuntimeError(res.stderr)
        
    # Also copy to dist and root if specified
    if config.get('dist_mp4'):
        import shutil
        os.makedirs(os.path.dirname(config['dist_mp4']), exist_ok=True)
        shutil.copy2(final_mp4, config['dist_mp4'])
    if config.get('root_mp4'):
        import shutil
        shutil.copy2(final_mp4, config['root_mp4'])
        
    # Generate high-res poster from key shot
    poster_path = config['output_poster']
    key_frame_time = config.get('poster_time', '00:00:08.000')
    poster_cmd = [
        FFMPEG, '-y',
        '-ss', key_frame_time,
        '-i', final_mp4,
        '-vframes', '1',
        '-q:v', '2',
        poster_path
    ]
    subprocess.run(poster_cmd, capture_output=True, check=True)
    if config.get('dist_poster'):
        import shutil
        shutil.copy2(poster_path, config['dist_poster'])
        
    final_sz_mb = os.path.getsize(final_mp4) / (1024 * 1024)
    print(f"SUCCESS: {final_mp4} ({final_sz_mb:.2f} MB) in {time.time()-t0_all:.2f}s")
