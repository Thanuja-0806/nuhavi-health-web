import subprocess
import os

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"

bed_wav = "scratch/angio40_audio/ambient_bed_40s.wav"
master_female_wav = "scratch/angio40_audio/master_female_audio_40s.wav"

# Delays for each scene:
# Scene 1 (0:00 - 6:00, audio 4.48s): delay 500ms -> ends at 4.98s
# Scene 2 (6:00 - 13:00, audio 4.90s): delay 6500ms -> ends at 11.40s
# Scene 3 (13:00 - 22:00, audio 5.29s): delay 13500ms -> ends at 18.79s
# Scene 4 (22:00 - 32:00, audio 5.11s): delay 22500ms -> ends at 27.61s
# Scene 5 (32:00 - 40:00, audio 5.54s): delay 32500ms -> ends at 38.04s

# Filter chain with gentle vocal EQ and compand for silky medical explainer voice
filter_complex = (
    "[0:a]volume=0.18[bgm];"
    "[1:a]adelay=500|500[v1];"
    "[2:a]adelay=6500|6500[v2];"
    "[3:a]adelay=13500|13500[v3];"
    "[4:a]adelay=22500|22500[v4];"
    "[5:a]adelay=32500|32500[v5];"
    "[v1][v2][v3][v4][v5]amix=inputs=5:duration=longest:dropout_transition=0,"
    "highpass=f=80,equalizer=f=3200:t=q:w=1.5:g=1.8,volume=1.35,"
    "compand=attacks=0.02:decays=0.2:points=-80/-80|-40/-32|-20/-16|0/-2:gain=1[voice];"
    "[bgm][voice]amix=inputs=2:duration=first:dropout_transition=0,volume=1.1,alimiter=limit=0.92[outa]"
)

cmd = [
    ffmpeg, "-y",
    "-i", bed_wav,
    "-i", "scratch/angio40_female/scene1.wav",
    "-i", "scratch/angio40_female/scene2.wav",
    "-i", "scratch/angio40_female/scene3.wav",
    "-i", "scratch/angio40_female/scene4.wav",
    "-i", "scratch/angio40_female/scene5.wav",
    "-filter_complex", filter_complex,
    "-map", "[outa]",
    "-t", "40.00",
    "-ar", "48000",
    "-ac", "2",
    master_female_wav
]

subprocess.run(cmd, check=True)
print("Created master female 40s audio:", master_female_wav)

# Inspect duration & audio stats
res = subprocess.run([ffmpeg, "-i", master_female_wav], capture_output=True, text=True)
for line in res.stderr.splitlines():
    if "Duration:" in line or "Stream #0:0" in line:
        print(line.strip())
