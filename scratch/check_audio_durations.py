import subprocess
import glob
import os

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"

for i in range(1, 6):
    wav_file = f"scratch/angio40_audio/scene{i}.wav"
    if os.path.exists(wav_file):
        cmd = [ffmpeg, "-i", wav_file]
        res = subprocess.run(cmd, capture_output=True, text=True)
        for line in res.stderr.splitlines():
            if "Duration:" in line:
                print(f"Scene {i} Audio: {line.strip()} (size: {os.path.getsize(wav_file)} bytes)")
    else:
        print(f"Scene {i} NOT FOUND!")
