import subprocess

ffmpeg = "node_modules/ffmpeg-static/ffmpeg.exe"
cmd = [
    ffmpeg, "-y",
    "-i", "public/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4",
    "-vf", "crop=648:60:100:410,fps=20,format=gray",
    "-f", "rawvideo",
    "-"
]
p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
raw = p.stdout.read()

frame_size = 648 * 60
num_frames = len(raw) // frame_size
fps = 20

diffs = []
for i in range(1, num_frames):
    f_prev = raw[(i-1) * frame_size : i * frame_size]
    f_curr = raw[i * frame_size : (i+1) * frame_size]
    diff = sum(abs(a - b) for a, b in zip(f_prev, f_curr)) // frame_size
    t = i / fps
    diffs.append((t, diff))

# Find spikes
spikes = [(t, d) for t, d in diffs if d > 12]
print(f"Detected {len(spikes)} subtitle transition spikes:")
for t, d in spikes:
    print(f"  t={t:.2f}s, diff={d}")
