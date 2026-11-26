import subprocess

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
ref_video = r"public\videos\nuhavi-cardiology-heart-bypass-surgery.mp4"

res = subprocess.run([ffmpeg, "-i", ref_video], capture_output=True, text=True)
for line in res.stderr.splitlines():
    if "Audio:" in line or "Duration:" in line:
        print(line.strip())

# Extract 10s of audio
subprocess.run([
    ffmpeg, "-y",
    "-ss", "5",
    "-t", "10",
    "-i", ref_video,
    "-vn",
    "-ar", "48000",
    "-ac", "1",
    "scratch/ref_voice_sample.wav"
], check=True)

print("Saved scratch/ref_voice_sample.wav")
