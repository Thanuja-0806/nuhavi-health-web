import subprocess
import os

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"

for name in ["scratch/test_female_zira.wav", "scratch/test_female_heera.wav"]:
    if os.path.exists(name):
        res = subprocess.run([ffmpeg, "-i", name], capture_output=True, text=True)
        for line in res.stderr.splitlines():
            if "Duration:" in line or "Stream #0:0" in line:
                print(f"{name} ({os.path.getsize(name)} bytes): {line.strip()}")
