import subprocess
import os

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
os.makedirs("scratch/angio40_audio", exist_ok=True)

bed_wav = "scratch/angio40_audio/ambient_bed_40s.wav"
master_wav = "scratch/angio40_audio/master_audio_40s.wav"

cmd_mix = [
    ffmpeg, "-y",
    "-i", bed_wav,                                # 0: 40s ambient bed
    "-i", "scratch/angio40_audio/scene1.wav",     # 1
    "-i", "scratch/angio40_audio/scene2.wav",     # 2
    "-i", "scratch/angio40_audio/scene3.wav",     # 3
    "-i", "scratch/angio40_audio/scene4.wav",     # 4
    "-i", "scratch/angio40_audio/scene5.wav",     # 5
    "-filter_complex",
    "[0:a]volume=0.25[a0];"
    "[1:a]adelay=500|500,volume=1.35[a1];"
    "[2:a]adelay=6600|6600,volume=1.35[a2];"
    "[3:a]adelay=13600|13600,volume=1.35[a3];"
    "[4:a]adelay=22600|22600,volume=1.35[a4];"
    "[5:a]adelay=32600|32600,volume=1.35[a5];"
    "[a0][a1][a2][a3][a4][a5]amix=inputs=6:duration=longest:dropout_transition=0,volume=1.25,alimiter=limit=0.92[outa]",
    "-map", "[outa]",
    "-t", "40.00",
    "-ar", "48000",
    "-ac", "2",
    master_wav
]

subprocess.run(cmd_mix, check=True)
print("Generated master 40s audio:", master_wav)

# Inspect duration
res = subprocess.run([ffmpeg, "-i", master_wav], capture_output=True, text=True)
for line in res.stderr.splitlines():
    if "Duration:" in line or "Stream #0:0" in line:
        print("Master Audio Info:", line.strip())
