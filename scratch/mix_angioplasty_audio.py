import subprocess, os

FFMPEG = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')
scratch = os.path.abspath('scratch')
audio_dir = os.path.join(scratch, 'angioplasty_audio')

# Delays in milliseconds:
# Scene 1: delay 1000ms (ends at ~7.2s)
# Scene 2: delay 11500ms (ends at ~21.4s)
# Scene 3: delay 26500ms (ends at ~31.8s)
# Scene 4: delay 37000ms (ends at ~44.5s)
# Scene 5: delay 52000ms (ends at ~62.0s)
# Scene 6: delay 66000ms (ends at ~73.7s)

master_audio = os.path.join(audio_dir, 'master_narration_75s.wav')

audio_cmd = [
    FFMPEG, '-y',
    '-i', os.path.join(audio_dir, 'scene1.wav'),
    '-i', os.path.join(audio_dir, 'scene2.wav'),
    '-i', os.path.join(audio_dir, 'scene3.wav'),
    '-i', os.path.join(audio_dir, 'scene4.wav'),
    '-i', os.path.join(audio_dir, 'scene5.wav'),
    '-i', os.path.join(audio_dir, 'scene6.wav'),
    # Soft cinematic ambient background pads: 130Hz and 195Hz lowpassed
    '-f', 'lavfi', '-i', 'sine=frequency=110:duration=75',
    '-f', 'lavfi', '-i', 'sine=frequency=165:duration=75',
    '-filter_complex',
    '[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay=1000|1000,volume=1.25[a1];'
    '[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=11500|11500,volume=1.25[a2];'
    '[2:a]aresample=48000,aformat=channel_layouts=stereo,adelay=26500|26500,volume=1.25[a3];'
    '[3:a]aresample=48000,aformat=channel_layouts=stereo,adelay=37000|37000,volume=1.25[a4];'
    '[4:a]aresample=48000,aformat=channel_layouts=stereo,adelay=52000|52000,volume=1.25[a5];'
    '[5:a]aresample=48000,aformat=channel_layouts=stereo,adelay=66000|66000,volume=1.25[a6];'
    '[6:a]volume=0.030,lowpass=f=350[bg1];'
    '[7:a]volume=0.020,lowpass=f=350[bg2];'
    '[bg1][bg2]amix=inputs=2[bg];'
    '[bg]afade=t=in:st=0:d=1.5,afade=t=out:st=73:d=2[bgfade];'
    '[bgfade][a1][a2][a3][a4][a5][a6]amix=inputs=7:duration=first:dropout_transition=0[amaster]',
    '-map', '[amaster]',
    '-t', '75.00',
    '-c:a', 'pcm_s16le',
    master_audio
]

res = subprocess.run(audio_cmd, capture_output=True, text=True)
if res.returncode != 0:
    print('Audio Error:', res.stderr)
    exit(1)
print(f'Master audio created: {master_audio} ({os.path.getsize(master_audio)} bytes)')
