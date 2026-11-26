import os, subprocess, time

FFMPEG = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')
scenes_dir = os.path.abspath('scratch/angioplasty_scenes')
scratch_dir = os.path.abspath('scratch')
header_overlay = os.path.abspath('scratch/nuhavi_header_overlay.png')
public_videos = os.path.abspath('public/videos')
os.makedirs(public_videos, exist_ok=True)

scenes = [
    {
        "img": "scene1.jpg",
        "dur": 10.0,
        "frames": 300,
        "eyebrow": "CORONARY ARTERY DISEASE",
        "title": "NARROWED CORONARY ARTERY",
        "lines": [
            "When a coronary artery becomes narrowed or blocked, the heart muscle does not get enough blood."
        ],
        "zoom": 0.0004
    },
    {
        "img": "scene2.jpg",
        "dur": 15.0,
        "frames": 450,
        "eyebrow": "MINIMALLY INVASIVE ACCESS",
        "title": "GUIDING THE CATHETER",
        "lines": [
            "Angioplasty opens the artery without open surgery.",
            "A thin tube, called a catheter, is guided from the wrist or groin up to the heart."
        ],
        "zoom": 0.0003
    },
    {
        "img": "scene3.jpg",
        "dur": 10.0,
        "frames": 300,
        "eyebrow": "CORONARY ANGIOGRAM",
        "title": "FINDING THE BLOCKAGE",
        "lines": [
            "A special dye is injected so the doctor can see exactly where the blockage is."
        ],
        "zoom": 0.0004
    },
    {
        "img": "scene4.jpg",
        "dur": 15.0,
        "frames": 450,
        "eyebrow": "BALLOON ANGIOPLASTY",
        "title": "DILATING THE ARTERY",
        "lines": [
            "A fine wire crosses the blockage.",
            "A tiny balloon is then inflated to press the plaque against the artery wall."
        ],
        "zoom": 0.0003
    },
    {
        "img": "scene5.jpg",
        "dur": 15.0,
        "frames": 450,
        "eyebrow": "STENT IMPLANTATION",
        "title": "STENT KEEPS THE ARTERY OPEN",
        "lines": [
            "A small mesh tube called a stent is expanded and left in place to keep the artery open.",
            "Most stents release medicine slowly to help prevent re-narrowing."
        ],
        "zoom": 0.0003
    },
    {
        "img": "scene6.jpg",
        "dur": 10.0,
        "frames": 300,
        "eyebrow": "PATIENT OUTCOME",
        "title": "RECOVERY AND MEDICATION",
        "lines": [
            "Most patients go home within a day or two.",
            "Taking your blood-thinning medicines exactly as prescribed is essential."
        ],
        "zoom": 0.0004
    }
]

clip_paths = []

print("=== RENDERING 75-SECOND CINEMATIC ANGIOPLASTY & STENTING VIDEO ===")

for idx, s in enumerate(scenes, 1):
    clip_p = os.path.join(scratch_dir, f'angio_v2_clip_{idx}.mp4')
    clip_paths.append(clip_p)
    img_p = os.path.join(scenes_dir, s['img'])
    dur = s['dur']
    frames = s['frames']
    eyebrow = s['eyebrow']
    title = s['title']
    lines = s['lines']
    zoom_rate = s['zoom']

    print(f"[{idx}/6] Rendering Scene {idx}: {title} ({dur}s, {frames} frames)...")
    t0 = time.time()

    # Subtitle drawtext commands
    if len(lines) == 1:
        sub_filter = f"drawtext=text='{lines[0]}':font='Segoe UI':fontsize=26:fontcolor=white:x=(w-tw)/2:y=960:box=1:boxcolor=black@0.65:boxborderw=10"
    else:
        sub_filter = (
            f"drawtext=text='{lines[0]}':font='Segoe UI':fontsize=25:fontcolor=white:x=(w-tw)/2:y=945:box=1:boxcolor=black@0.65:boxborderw=8,"
            f"drawtext=text='{lines[1]}':font='Segoe UI':fontsize=25:fontcolor=white:x=(w-tw)/2:y=982:box=1:boxcolor=black@0.65:boxborderw=8"
        )

    filter_complex = (
        f"[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,"
        f"zoompan=z='min(zoom+{zoom_rate},1.12)':d={frames}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1920x1080:fps=30,"
        f"fade=t=in:st=0:d=0.5,"
        f"fade=t=out:st={dur-0.5:.2f}:d=0.5[vbase];"
        f"[vbase][1:v]overlay=0:0[vbranded];"
        f"[vbranded]drawbox=x=70:y=620:w=4:h=90:color=0xB08D57@1:t=fill,"
        f"drawtext=text='{eyebrow}':font='Segoe UI':fontsize=18:fontcolor=0xB08D57:x=90:y=625,"
        f"drawtext=text='{title}':font='Segoe UI':fontsize=34:fontcolor=white:x=90:y=655,"
        f"{sub_filter}[outv]"
    )

    cmd = [
        FFMPEG, '-y',
        '-i', img_p,
        '-i', header_overlay,
        '-filter_complex', filter_complex,
        '-map', '[outv]',
        '-r', '30',
        '-c:v', 'libx264',
        '-preset', 'veryfast',
        '-pix_fmt', 'yuv420p',
        clip_p
    ]

    res = subprocess.run(cmd, capture_output=True, text=True)
    t1 = time.time()
    if res.returncode != 0:
        print(f"Error rendering Scene {idx}:", res.stderr)
        exit(1)

    print(f" -> Scene {idx} done in {t1-t0:.2f}s ({os.path.getsize(clip_p)} bytes)")

# Concatenate clips and mux with master audio
concat_list = os.path.join(scratch_dir, 'angio_v2_concat.txt')
with open(concat_list, 'w', encoding='utf-8') as f:
    for cp in clip_paths:
        f.write(f"file '{cp.replace(chr(92), '/')}'\n")

master_audio = os.path.join(scratch_dir, 'angioplasty_audio', 'master_narration_75s.wav')
assert os.path.exists(master_audio), f"Missing {master_audio}"

out_public = os.path.join(public_videos, 'nuhavi-cardiology-angioplasty-stenting.mp4')
out_root = os.path.abspath('nuhavi-cardiology-angioplasty-stenting.mp4')

print("\nMuxing final 75-second H.264 Full HD video with AAC stereo audio...")
t0 = time.time()
mux_cmd = [
    FFMPEG, '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', concat_list,
    '-i', master_audio,
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-crf', '19',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-ac', '2',
    '-t', '75.00',
    out_public
]

res = subprocess.run(mux_cmd, capture_output=True, text=True)
t1 = time.time()
if res.returncode != 0:
    print("Muxing error:", res.stderr)
    exit(1)

print(f"Public video created in {t1-t0:.2f}s! Size: {os.path.getsize(out_public)} bytes ({os.path.getsize(out_public)/(1024*1024):.2f} MB)")

# Copy to root as requested by user
import shutil
shutil.copyfile(out_public, out_root)
print(f"Root video created: {out_root} ({os.path.getsize(out_root)} bytes)")

# Extract poster frame from Scene 1
poster_file = os.path.join(public_videos, 'poster-nuhavi-cardiology-angioplasty-stenting.jpg')
subprocess.run([
    FFMPEG, '-y',
    '-ss', '00:00:03.000',
    '-i', out_public,
    '-vframes', '1',
    '-q:v', '2',
    poster_file
], capture_output=True)
print(f"Poster extracted: {poster_file} ({os.path.getsize(poster_file)} bytes)")

# Generate WebVTT captions
vtt_file = os.path.join(public_videos, 'nuhavi-cardiology-angioplasty-stenting.vtt')
with open(vtt_file, 'w', encoding='utf-8') as f:
    f.write("""WEBVTT - How Angioplasty and Stenting Work

1
00:00:01.000 --> 00:00:07.500
When a coronary artery becomes narrowed or blocked, the heart muscle does not get enough blood.

2
00:00:11.500 --> 00:00:21.500
Angioplasty opens the artery without open surgery. A thin tube, called a catheter, is guided from the wrist or groin up to the heart.

3
00:00:26.500 --> 00:00:32.000
A special dye is injected so the doctor can see exactly where the blockage is.

4
00:00:37.000 --> 00:00:45.000
A fine wire crosses the blockage. A tiny balloon is then inflated to press the plaque against the artery wall.

5
00:00:52.000 --> 00:01:02.500
A small mesh tube called a stent is expanded and left in place to keep the artery open. Most stents release medicine slowly to help prevent re-narrowing.

6
00:01:06.000 --> 00:01:14.000
Most patients go home within a day or two. Taking your blood-thinning medicines exactly as prescribed is essential.
""")
print(f"VTT captions created: {vtt_file}")
print("\n=== FINAL CINEMATIC ANGIOPLASTY VIDEO PRODUCTION COMPLETED ===")
