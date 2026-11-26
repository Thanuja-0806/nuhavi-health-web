import subprocess, os

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
video_path = r"public/videos/nuhavi-kidney-transplant.mp4"
verify_dir = "scratch/kidney_verification_frames"
os.makedirs(verify_dir, exist_ok=True)

# Probe video
print("Probing video...")
probe = subprocess.run([ffmpeg, "-i", video_path], capture_output=True, text=True)
for line in probe.stderr.split("\n"):
    if any(k in line for k in ["Duration:", "Stream #0:0", "Stream #0:1"]):
        print(line.strip())

# Extract verification frames at key timestamps
timestamps = [
    ("scene1_start", 2.0),
    ("scene1_fail", 7.0),
    ("scene2_living", 12.0),
    ("scene2_deceased", 15.5),
    ("scene3_keyhole", 20.0),
    ("scene3_remaining", 25.0),
    ("scene4_position", 30.0),
    ("scene4_anastomosis", 36.0),
    ("scene4_flourishing", 43.0),
    ("outro", 47.0)
]

for label, ts in timestamps:
    out_f = os.path.join(verify_dir, f"{label}_{ts}s.jpg")
    cmd = [
        ffmpeg, "-y",
        "-ss", str(ts),
        "-i", video_path,
        "-frames:v", "1",
        "-q:v", "2",
        out_f
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"Extracted {label} at {ts}s: {out_f}")

print("\nAll verification frames extracted successfully.")
