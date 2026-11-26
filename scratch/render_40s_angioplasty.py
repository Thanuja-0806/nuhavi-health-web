import os
import subprocess
import time

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
header_overlay = r"scratch\nuhavi_header_overlay.png"
master_audio = r"scratch\angio40_audio\master_audio_40s.wav"
out_dir = r"scratch\angio40_clips"
os.makedirs(out_dir, exist_ok=True)

scenes = [
    {
        "id": 1,
        "image": r"scratch\angio40_scenes\scene1.jpg",
        "duration": 6.0,
        "frames": 180,
        "zoom": "min(1.0+0.05*on/180,1.05)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "CORONARY ARTERY BLOCKAGE",
        "sub_line1": "When coronary arteries narrow,",
        "sub_line2": "blood flow to the heart becomes restricted."
    },
    {
        "id": 2,
        "image": r"scratch\angio40_scenes\scene2.jpg",
        "duration": 7.0,
        "frames": 210,
        "zoom": "min(1.0+0.06*on/210,1.06)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "LOCATING THE BLOCKAGE",
        "sub_line1": "Doctors guide a thin catheter to the heart",
        "sub_line2": "and use contrast dye to locate the blockage."
    },
    {
        "id": 3,
        "image": r"scratch\angio40_scenes\scene3.jpg",
        "duration": 9.0,
        "frames": 270,
        "zoom": "min(1.0+0.07*on/270,1.07)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "BALLOON ANGIOPLASTY",
        "sub_line1": "A tiny balloon inflates, widening the narrowed artery",
        "sub_line2": "and restoring space for blood flow."
    },
    {
        "id": 4,
        "image": r"scratch\angio40_scenes\scene4.jpg",
        "duration": 10.0,
        "frames": 300,
        "zoom": "min(1.0+0.07*on/300,1.07)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "STENT PLACEMENT",
        "sub_line1": "A mesh stent stays inside the artery,",
        "sub_line2": "helping keep it open and maintain blood flow."
    },
    {
        "id": 5,
        "image": r"scratch\angio40_scenes\scene5.jpg",
        "duration": 8.0,
        "frames": 240,
        "zoom": "min(1.0+0.06*on/240,1.06)",
        "x": "iw/2-(iw/zoom/2)",
        "y": "ih/2-(ih/zoom/2)",
        "title": "BETTER BLOOD FLOW. BETTER HEART CARE.",
        "sub_line1": "After angioplasty, prescribed medicines",
        "sub_line2": "and regular follow-up help protect your heart."
    }
]

print("=== RENDERING 40-SECOND REVISED ANGIOPLASTY & STENTING VIDEO ===")
clip_files = []

for sc in scenes:
    clip_path = os.path.join(out_dir, f"clip_{sc['id']}.mp4")
    clip_files.append(clip_path)
    print(f"[{sc['id']}/5] Rendering Scene {sc['id']}: {sc['title']} ({sc['duration']}s, {sc['frames']} frames)...")
    t0 = time.time()

    title_escaped = sc['title'].replace("'", "\\'")
    sub1_escaped = sc['sub_line1'].replace("'", "\\'")
    sub2_escaped = sc['sub_line2'].replace("'", "\\'")

    filter_complex = (
        f"[0:v]scale=1920:1080,"
        f"zoompan=z='{sc['zoom']}':x='{sc['x']}':y='{sc['y']}':d={sc['frames']}:s=1920x1080:fps=30[bg];"
        f"[bg][1:v]overlay=0:0[with_hdr];"
        f"[with_hdr]drawbox=x=80:y=130:w=5:h=46:color=#A88B5A:t=fill,"
        f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='NUHAVI CLINICAL EXPLAINER':fontsize=15:fontcolor=#A88B5A:x=96:y=132,"
        f"drawtext=fontfile='C\\:/Windows/Fonts/georgiab.ttf':text='{title_escaped}':fontsize=27:fontcolor=white:x=96:y=154,"
        f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='{sub1_escaped}':fontsize=26:fontcolor=white:box=1:boxcolor=black@0.70:boxborderw=8:x=(w-tw)/2:y=945,"
        f"drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='{sub2_escaped}':fontsize=26:fontcolor=white:box=1:boxcolor=black@0.70:boxborderw=8:x=(w-tw)/2:y=982[v]"
    )

    cmd = [
        ffmpeg, "-y",
        "-loop", "1", "-i", sc["image"],
        "-i", header_overlay,
        "-filter_complex", filter_complex,
        "-map", "[v]",
        "-t", str(sc["duration"]),
        "-c:v", "libx264",
        "-preset", "medium",
        "-crf", "18",
        "-pix_fmt", "yuv420p",
        "-r", "30",
        clip_path
    ]

    subprocess.run(cmd, check=True)
    t_el = time.time() - t0
    print(f" -> Scene {sc['id']} completed in {t_el:.2f}s ({os.path.getsize(clip_path)} bytes)")

# 3. Concatenate all 5 clips
concat_txt = os.path.join(out_dir, "concat_list.txt")
with open(concat_txt, "w") as f:
    for c in clip_files:
        f.write(f"file '{os.path.abspath(c)}'\n")

concat_video = os.path.join(out_dir, "video_track_40s.mp4")
cmd_concat = [
    ffmpeg, "-y",
    "-f", "concat",
    "-safe", "0",
    "-i", concat_txt,
    "-c", "copy",
    concat_video
]
subprocess.run(cmd_concat, check=True)
print("Concatenated video track created:", concat_video)

# 4. Mux video track with master 40s audio track to produce final deliverables
final_public_mp4 = r"public\videos\nuhavi-cardiology-angioplasty-stenting.mp4"
final_root_mp4 = r"nuhavi-cardiology-angioplasty-stenting.mp4"

print("Muxing final 40-second H.264 Full HD video with AAC stereo audio...")
cmd_mux = [
    ffmpeg, "-y",
    "-i", concat_video,
    "-i", master_audio,
    "-c:v", "copy",
    "-c:a", "aac",
    "-b:a", "192k",
    "-ar", "44100",
    "-shortest",
    "-movflags", "+faststart",
    final_public_mp4
]
t0 = time.time()
subprocess.run(cmd_mux, check=True)
print(f"Public video created in {time.time()-t0:.2f}s! Size: {os.path.getsize(final_public_mp4)} bytes")

# Also copy to root
import shutil
shutil.copyfile(final_public_mp4, final_root_mp4)
print(f"Root video created: {os.path.abspath(final_root_mp4)}")

# 5. Extract poster image from Scene 4 (Stent expanded, ~26.0s)
poster_path = r"public\videos\poster-nuhavi-cardiology-angioplasty-stenting.jpg"
cmd_poster = [
    ffmpeg, "-y",
    "-ss", "26.0",
    "-i", final_public_mp4,
    "-vframes", "1",
    "-q:v", "2",
    poster_path
]
subprocess.run(cmd_poster, check=True)
print(f"Poster extracted: {os.path.abspath(poster_path)} ({os.path.getsize(poster_path)} bytes)")

# 6. Generate synchronized WebVTT captions
vtt_path = r"public\videos\nuhavi-cardiology-angioplasty-stenting.vtt"
vtt_content = """WEBVTT - How Angioplasty and Stenting Work

1
00:00:00.500 --> 00:00:05.500
When coronary arteries narrow, blood flow to the heart becomes restricted.

2
00:00:06.600 --> 00:00:12.000
Doctors guide a thin catheter to the heart and use contrast dye to locate the blockage.

3
00:00:13.600 --> 00:00:20.500
A tiny balloon inflates, widening the narrowed artery and restoring space for blood flow.

4
00:00:22.600 --> 00:00:29.500
A mesh stent stays inside the artery, helping keep it open and maintain blood flow.

5
00:00:32.600 --> 00:00:39.000
After angioplasty, prescribed medicines and regular follow-up help protect your heart.
"""
with open(vtt_path, "w", encoding="utf-8") as f:
    f.write(vtt_content.strip())
print(f"VTT captions created: {os.path.abspath(vtt_path)}")

print("=== FINAL 40-SECOND ANGIOPLASTY VIDEO PRODUCTION COMPLETED ===")
