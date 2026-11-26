import subprocess, os

# Extract raw grayscale pixels from subtitle region (x=100, y=410, w=648, h=60)
ffmpeg = "node_modules/ffmpeg-static/ffmpeg.exe"
cmd = [
    ffmpeg, "-y",
    "-i", "public/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4",
    "-vf", "crop=648:60:100:410,fps=10,format=gray",
    "-f", "rawvideo",
    "-"
]
p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
raw = p.stdout.read()

frame_size = 648 * 60
num_frames = len(raw) // frame_size
print(f"Sampled {num_frames} frames at 10 fps (0.1s step)")

# For each frame, compute count of bright pixels (> 180)
timeline = []
for f_idx in range(num_frames):
    t = f_idx * 0.1
    frame_bytes = raw[f_idx * frame_size : (f_idx + 1) * frame_size]
    bright_pixels = sum(1 for b in frame_bytes if b > 180)
    has_sub = bright_pixels > 200
    timeline.append((t, has_sub, bright_pixels))

# Group contiguous subtitle spans
spans = []
in_span = False
start_t = 0
for t, has_sub, count in timeline:
    if has_sub:
        if not in_span:
            in_span = True
            start_t = t
    else:
        if in_span:
            in_span = False
            spans.append((start_t, t))
if in_span:
    spans.append((start_t, num_frames * 0.1))

print(f"Detected {len(spans)} subtitle spans:")
for s, e in spans:
    print(f"  {s:.1f}s --> {e:.1f}s (dur: {e-s:.1f}s)")
