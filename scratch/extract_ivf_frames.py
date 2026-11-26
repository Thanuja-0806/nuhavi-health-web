import subprocess, os

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
video = r"public\videos\nuhavi-ivf-treatment.mp4"
out_dir = r"scratch\ivf_verification_frames"
os.makedirs(out_dir, exist_ok=True)

times = [5.0, 15.0, 25.0, 35.0, 45.0, 50.0]
for t in times:
    out_img = os.path.join(out_dir, f"frame_{int(t)}s.jpg")
    cmd = [
        ffmpeg, "-y",
        "-ss", str(t),
        "-i", video,
        "-frames:v", "1",
        "-q:v", "2",
        out_img
    ]
    subprocess.run(cmd, check=True)
    print(f"Extracted frame at {t}s: {out_img}")
