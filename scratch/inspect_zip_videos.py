import os, re, subprocess, json

base = 'scratch/nuhavivideos/nuhavivideos'
ffmpeg = os.path.abspath('node_modules/ffmpeg-static/ffmpeg.exe')

print("=== CHECKING FOR YOUTUBE LINKS IN EXTRACTED ZIP FILES ===")
youtube_links = []
for root, dirs, files in os.walk(base):
    for f in files:
        fp = os.path.join(root, f)
        if not f.endswith('.mp4'):
            try:
                with open(fp, 'r', encoding='utf-8', errors='ignore') as fl:
                    content = fl.read()
                    matches = re.findall(r'(https?://[^\s\'\"\<\>]*(?:youtube\.com|youtu\.be)[^\s\'\"\<\>]*)', content)
                    if matches:
                        youtube_links.append((fp, matches))
            except Exception as e:
                pass

print(f"Found YouTube links: {youtube_links}")

print("\n=== INSPECTING ALL 16 MP4 VIDEOS ===")
videos = [f for f in os.listdir(base) if f.endswith('.mp4')]
videos.sort()

video_info = []
for v in videos:
    v_path = os.path.join(base, v)
    size = os.path.getsize(v_path)
    cmd = [ffmpeg, '-i', v_path]
    p = subprocess.run(cmd, capture_output=True, text=True)
    duration = 'N/A'
    resolution = 'N/A'
    streams = []
    for line in p.stderr.split('\n'):
        if 'Duration:' in line:
            duration = line.strip().split(',')[0].replace('Duration: ', '')
        if 'Stream #' in line:
            streams.append(line.strip())
            if 'Video:' in line:
                m = re.search(r'(\d{3,4}x\d{3,4})', line)
                if m:
                    resolution = m.group(1)
    
    video_info.append({
        'filename': v,
        'size_mb': round(size / (1024*1024), 2),
        'duration': duration,
        'resolution': resolution,
        'streams_count': len(streams)
    })
    print(f"{v} | {round(size/(1024*1024), 2)} MB | {duration} | {resolution} | streams: {len(streams)}")

with open('scratch/zip_videos_info.json', 'w', encoding='utf-8') as f:
    json.dump(video_info, f, indent=2)
