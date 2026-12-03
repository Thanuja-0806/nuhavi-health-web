import json
import subprocess

with open('scratch/zip_videos_info.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

print("=== ALL ENTRIES IN zip_videos_info.json ===")
for d in data:
    print(f"{d['filename']}: duration={d['duration']}, streams={d['streams_count']}")

print("\n=== FFPROBE ON public/videos/nuhavi-ayush-wellness-therapies.mp4 ===")
res = subprocess.run([
    'node_modules/ffmpeg-static/ffmpeg.exe',
    '-i', 'public/videos/nuhavi-ayush-wellness-therapies.mp4'
], capture_output=True, text=True)
print(res.stderr[:2000])
