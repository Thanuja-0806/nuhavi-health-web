import subprocess
import os
import shutil

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
video_track = r"scratch\angio40_clips\video_track_40s.mp4"
female_audio = r"scratch\angio40_audio\master_female_audio_40s.wav"

public_mp4 = r"public\videos\nuhavi-cardiology-angioplasty-stenting.mp4"
root_mp4 = r"nuhavi-cardiology-angioplasty-stenting.mp4"
poster_jpg = r"public\videos\poster-nuhavi-cardiology-angioplasty-stenting.jpg"
vtt_file = r"public\videos\nuhavi-cardiology-angioplasty-stenting.vtt"

print("Muxing final 40-second H.264 video with professional female audio...")
cmd_mux = [
    ffmpeg, "-y",
    "-i", video_track,
    "-i", female_audio,
    "-c:v", "copy",
    "-c:a", "aac",
    "-b:a", "192k",
    "-ar", "44100",
    "-shortest",
    "-movflags", "+faststart",
    public_mp4
]
subprocess.run(cmd_mux, check=True)
print(f"Generated {public_mp4} ({os.path.getsize(public_mp4)} bytes)")

# Copy to root
shutil.copyfile(public_mp4, root_mp4)
print(f"Generated {root_mp4} ({os.path.getsize(root_mp4)} bytes)")

# Extract poster from Scene 4 (Stent expanded in artery at 26.0s)
cmd_poster = [
    ffmpeg, "-y",
    "-ss", "26.0",
    "-i", public_mp4,
    "-vframes", "1",
    "-q:v", "2",
    poster_jpg
]
subprocess.run(cmd_poster, check=True)
print(f"Extracted {poster_jpg} ({os.path.getsize(poster_jpg)} bytes)")

# WebVTT caption track synchronized with female voiceover
vtt_content = """WEBVTT - How Angioplasty and Stenting Work

1
00:00:00.500 --> 00:00:05.200
When coronary arteries narrow, blood flow to the heart becomes restricted.

2
00:00:06.500 --> 00:00:11.800
Doctors guide a thin catheter to the heart and use contrast dye to locate the blockage.

3
00:00:13.500 --> 00:00:19.200
A tiny balloon inflates, widening the narrowed artery and restoring space for blood flow.

4
00:00:22.500 --> 00:00:28.000
A mesh stent stays inside the artery, helping keep it open and maintain blood flow.

5
00:00:32.500 --> 00:00:38.200
After angioplasty, prescribed medicines and regular follow-up help protect your heart.
"""
with open(vtt_file, "w", encoding="utf-8") as f:
    f.write(vtt_content.strip())
print(f"Updated {vtt_file}")

# Verify integrity and duration with ffmpeg
res = subprocess.run([ffmpeg, "-i", public_mp4], capture_output=True, text=True)
for line in res.stderr.splitlines():
    if "Duration:" in line or "Stream #" in line:
        print("Final Stream Info:", line.strip())

check_res = subprocess.run([ffmpeg, "-v", "error", "-i", public_mp4, "-f", "null", "-"], capture_output=True, text=True)
print("FFmpeg integrity check return code:", check_res.returncode)
if check_res.stderr:
    print("Integrity warnings/errors:", check_res.stderr)
else:
    print("FFmpeg integrity check: 0 errors! 100% playable.")
