"""
Render 40-second CAR-T Cell Therapy Explainer Video.
Exact FFmpeg filter syntax with semicolons between independent streams and commas within the linear draw chain.
"""
import os, sys, time, subprocess

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
header_overlay = r"scratch\nuhavi_header_overlay.png"
ambient_bed = r"scratch\angio40_audio\ambient_bed_40s.wav"
out_dir = r"scratch\cart_clips"
final_mp4 = r"public\videos\nuhavi-oncology-car-t-cell-therapy.mp4"
root_mp4 = r"nuhavi-oncology-car-t-cell-therapy.mp4"
poster_jpg = r"public\videos\poster-nuhavi-oncology-car-t-cell-therapy.jpg"
vtt_file = r"public\videos\nuhavi-oncology-car-t-cell-therapy.vtt"

os.makedirs(out_dir, exist_ok=True)

# -------------------------------------------------------------------------
# Scene definitions (Total = 1200 frames @ 30 fps = 40.00 seconds)
# -------------------------------------------------------------------------
scenes = [
    {
        "id": 1,
        "image": r"scratch\cart_scenes\scene1.jpg",
        "duration": 6.0,
        "frames": 180,
        "zoom": "min(1.0+0.05*on/180,1.05)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "THE IMMUNE SYSTEM & CANCER",
        "sub_line1": "Your immune system uses T-cells to fight disease,",
        "sub_line2": "but some cancer cells can hide from them."
    },
    {
        "id": 2,
        "image": r"scratch\cart_scenes\scene2.jpg",
        "duration": 5.5,
        "frames": 165,
        "zoom": "min(1.0+0.05*on/165,1.05)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "APHERESIS & T-CELL EXTRACTION",
        "sub_line1": "CAR-T therapy starts by collecting",
        "sub_line2": "the patient’s own T-cells from the blood."
    },
    {
        "id": 3,
        "image": r"scratch\cart_scenes\scene3.jpg",
        "duration": 8.0,
        "frames": 240,
        "zoom": "min(1.0+0.06*on/240,1.06)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "CHIMERIC ANTIGEN RECEPTOR (CAR)",
        "sub_line1": "In a specialised laboratory, these cells receive new receptors",
        "sub_line2": "that recognise specific cancer markers, such as CD19."
    },
    {
        "id": 4,
        "image": r"scratch\cart_scenes\scene4.jpg",
        "duration": 5.0,
        "frames": 150,
        "zoom": "min(1.0+0.05*on/150,1.05)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "CELLULAR EXPANSION",
        "sub_line1": "The modified cells are multiplied into millions.",
        "sub_line2": ""
    },
    {
        "id": 5,
        "image": r"scratch\cart_scenes\scene5.jpg",
        "duration": 5.5,
        "frames": 165,
        "zoom": "min(1.0+0.05*on/165,1.05)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "PATIENT INFUSION",
        "sub_line1": "After preparatory chemotherapy, the CAR-T cells",
        "sub_line2": "are infused back into the body."
    },
    {
        "id": 6,
        "image": r"scratch\cart_scenes\scene6.jpg",
        "duration": 5.0,
        "frames": 150,
        "zoom": "min(1.0+0.05*on/150,1.05)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "TARGETED CANCER DESTRUCTION",
        "sub_line1": "They recognise and attack cancer cells,",
        "sub_line2": "then multiply to continue the fight."
    },
    {
        "id": 7,
        "image": r"scratch\cart_scenes\scene7.jpg",
        "duration": 5.0,
        "frames": 150,
        "zoom": "min(1.0+0.04*on/150,1.04)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "MONITORING & CLINICAL SAFETY",
        "sub_line1": "Close monitoring is essential.",
        "sub_line2": "Ask a haematologist if this treatment may be suitable."
    }
]

print("=== STEP 1: RENDERING 7 SCENE CLIPS (40.0s TOTAL) ===")
clip_files = []

for sc in scenes:
    clip_path = os.path.join(out_dir, f"clip_{sc['id']}.mp4")
    clip_files.append(clip_path)
    print(f"[{sc['id']}/7] Rendering Scene {sc['id']}: {sc['title']} ({sc['duration']}s, {sc['frames']} frames)...")
    t0 = time.time()

    # Clean typography formatting
    title_escaped = sc['title'].replace("'", "’")
    sub1_escaped = sc['sub_line1'].replace("'", "’")
    sub2_escaped = sc['sub_line2'].replace("'", "’")

    draw_filters = [
        "drawbox=x=80:y=130:w=5:h=46:color=#A88B5A:t=fill",
        "drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='NUHAVI CLINICAL EXPLAINER':fontsize=15:fontcolor=#A88B5A:x=96:y=132",
        f"drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='{title_escaped}':fontsize=27:fontcolor=white:x=96:y=154"
    ]

    # Scene 7 on-screen safety cards
    if sc['id'] == 7:
        draw_filters.extend([
            "drawbox=x=420:y=310:w=1080:h=60:color=#0A1830@0.88:t=fill",
            "drawbox=x=420:y=310:w=6:h=60:color=#A88B5A:t=fill",
            "drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='1. Close monitoring is essential':fontsize=24:fontcolor=white:x=450:y=327",
            "drawbox=x=420:y=390:w=1080:h=60:color=#0A1830@0.88:t=fill",
            "drawbox=x=420:y=390:w=6:h=60:color=#E53E3E:t=fill",
            "drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='2. Possible side effects\\: fever and confusion':fontsize=24:fontcolor=white:x=450:y=407",
            "drawbox=x=420:y=470:w=1080:h=60:color=#0A1830@0.88:t=fill",
            "drawbox=x=420:y=470:w=6:h=60:color=#A88B5A:t=fill",
            "drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='3. Suitable only for certain blood cancers':fontsize=24:fontcolor=white:x=450:y=487"
        ])

    # Subtitles in lower third
    if sc['sub_line2']:
        draw_filters.extend([
            f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='{sub1_escaped}':fontsize=26:fontcolor=white:box=1:boxcolor=black@0.72:boxborderw=8:x=(w-tw)/2:y=945",
            f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='{sub2_escaped}':fontsize=26:fontcolor=white:box=1:boxcolor=black@0.72:boxborderw=8:x=(w-tw)/2:y=984"
        ])
    else:
        draw_filters.append(
            f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='{sub1_escaped}':fontsize=26:fontcolor=white:box=1:boxcolor=black@0.72:boxborderw=8:x=(w-tw)/2:y=960"
        )

    draw_chain = ",".join(draw_filters)

    filter_complex = (
        f"[0:v]scale=1920:1080,zoompan=z='{sc['zoom']}':x='{sc['x']}':y='{sc['y']}':d={sc['frames']}:s=1920x1080:fps=30[bg];"
        f"[bg][1:v]overlay=0:0[with_hdr];"
        f"[with_hdr]{draw_chain}[v]"
    )

    cmd = [
        ffmpeg, "-y",
        "-loop", "1", "-i", sc["image"],
        "-loop", "1", "-i", header_overlay,
        "-filter_complex", filter_complex,
        "-map", "[v]",
        "-t", str(sc["duration"]),
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "fast", "-crf", "18",
        clip_path
    ]

    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(f"Error rendering Scene {sc['id']}:", r.stderr[-2000:])
        sys.exit(1)
    print(f"  -> Done in {time.time()-t0:.1f}s ({os.path.getsize(clip_path):,} bytes)")

# -------------------------------------------------------------------------
# Step 2: Concatenate scene clips into video_track_40s.mp4
# -------------------------------------------------------------------------
print("\n=== STEP 2: CONCATENATING SCENE CLIPS ===")
concat_list_path = os.path.join(out_dir, "concat_list.txt")
with open(concat_list_path, "w", encoding="utf-8") as f:
    for cp in clip_files:
        f.write(f"file '{os.path.abspath(cp)}'\n")

video_track = os.path.join(out_dir, "video_track_40s.mp4")
cmd_concat = [
    ffmpeg, "-y",
    "-f", "concat", "-safe", "0",
    "-i", concat_list_path,
    "-c", "copy",
    video_track
]
subprocess.run(cmd_concat, check=True)
print(f"Concatenated video track: {os.path.getsize(video_track):,} bytes")

# -------------------------------------------------------------------------
# Step 3: Mix audio (7 scene voiceovers + continuous ambient bed)
# -------------------------------------------------------------------------
print("\n=== STEP 3: MIXING 40-SECOND MASTER AUDIO ===")
# Audio scene start offsets (ms):
delays = [350, 6100, 11600, 19600, 24600, 30100, 35100]

audio_inputs = ["-i", ambient_bed]
for i in range(1, 8):
    audio_inputs += ["-i", f"scratch\\cart_audio\\scene{i}.wav"]

filter_parts = [
    # Ambient music bed volume boosted to broadcast medical explainer level (-22 dB)
    "[0:a]volume=35.0,afade=t=out:st=38.5:d=1.5[bgm]"
]

for i in range(1, 8):
    d = delays[i-1]
    filter_parts.append(
        f"[{i}:a]adelay={d}|{d},highpass=f=80,equalizer=f=3200:t=q:w=1.5:g=1.8,volume=1.5[v{i}]"
    )

voice_tags = "".join(f"[v{i}]" for i in range(1, 8))
filter_parts.append(
    f"{voice_tags}amix=inputs=7:duration=longest:dropout_transition=0,compand=attacks=0.02:decays=0.2:points=-80/-80|-40/-32|-20/-16|0/-2:gain=1[voice]"
)
filter_parts.append(
    "[bgm][voice]amix=inputs=2:duration=first:dropout_transition=0,volume=1.1,alimiter=limit=0.92[outa]"
)

master_audio = r"scratch\cart_audio\master_cart_40s.wav"
cmd_audio = (
    [ffmpeg, "-y"]
    + audio_inputs
    + ["-filter_complex", ";".join(filter_parts),
       "-map", "[outa]",
       "-t", "40.00",
       "-ar", "48000", "-ac", "2",
       master_audio]
)
subprocess.run(cmd_audio, check=True)
print(f"Master audio generated: {os.path.getsize(master_audio):,} bytes")

# -------------------------------------------------------------------------
# Step 4: Mux final video + audio
# -------------------------------------------------------------------------
print("\n=== STEP 4: MUXING FINAL MP4 ===")
cmd_mux = [
    ffmpeg, "-y",
    "-i", video_track,
    "-i", master_audio,
    "-c:v", "copy",
    "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
    "-shortest", "-movflags", "+faststart",
    final_mp4
]
subprocess.run(cmd_mux, check=True)
print(f"Exported final MP4 to: {final_mp4} ({os.path.getsize(final_mp4):,} bytes)")

# Also copy to root directory
subprocess.run(["cmd", "/c", f"copy /Y {final_mp4} {root_mp4}"], check=True)

# -------------------------------------------------------------------------
# Step 5: Generate Poster Image from Scene 6 (Targeted cancer destruction)
# -------------------------------------------------------------------------
print("\n=== STEP 5: GENERATING POSTER IMAGE ===")
cmd_poster = [
    ffmpeg, "-y",
    "-ss", "32.0",
    "-i", final_mp4,
    "-vframes", "1",
    "-q:v", "2",
    poster_jpg
]
subprocess.run(cmd_poster, check=True)
print(f"Generated poster image: {poster_jpg} ({os.path.getsize(poster_jpg):,} bytes)")

# -------------------------------------------------------------------------
# Step 6: Write Synchronized WebVTT Subtitles
# -------------------------------------------------------------------------
print("\n=== STEP 6: WRITING WEBVTT SUBTITLES ===")
vtt_content = """WEBVTT - How CAR-T Cell Therapy Works

1
00:00:00.350 --> 00:00:05.970
Your immune system uses T-cells to fight disease, but some cancer cells can hide from them.

2
00:00:06.100 --> 00:00:10.500
CAR-T therapy starts by collecting the patient's own T-cells from the blood.

3
00:00:11.600 --> 00:00:19.430
In a specialised laboratory, these cells receive new receptors that recognise specific cancer markers, such as CD19.

4
00:00:19.600 --> 00:00:22.780
The modified cells are multiplied into millions.

5
00:00:24.600 --> 00:00:29.680
After preparatory chemotherapy, the CAR-T cells are infused back into the body.

6
00:00:30.100 --> 00:00:34.720
They recognise and attack cancer cells, then multiply to continue the fight.

7
00:00:35.100 --> 00:00:39.500
Close monitoring is essential. Ask a haematologist if this treatment may be suitable.
"""

with open(vtt_file, "w", encoding="utf-8") as f:
    f.write(vtt_content.strip() + "\n")
print(f"Generated WebVTT subtitles: {vtt_file}")

# -------------------------------------------------------------------------
# Step 7: Integrity verification
# -------------------------------------------------------------------------
print("\n=== STEP 7: VERIFICATION ===")
r_check = subprocess.run([ffmpeg, "-v", "error", "-i", final_mp4, "-f", "null", "-"], capture_output=True, text=True)
if r_check.returncode == 0 and not r_check.stderr.strip():
    print("Verification SUCCESS: 0 errors in final MP4!")
else:
    print("Verification warnings/errors:", r_check.stderr)

r_info = subprocess.run([ffmpeg, "-i", final_mp4], capture_output=True, text=True)
for l in r_info.stderr.splitlines():
    if "Duration:" in l or "Video:" in l or "Audio:" in l:
        print(" ", l.strip())

print("\n=== CAR-T CELL THERAPY VIDEO RENDER COMPLETE! ===")
