"""
Assemble Master 65.00s Audio Track for DBS Explainer Video.
Mixes individual clean sentences with continuous soft ambient background music.
"""
import subprocess, os

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
audio_dir = r"scratch\dbs_audio"
master_wav = os.path.join(audio_dir, "master_audio_65s.wav")

# Audio timings (milliseconds):
# Scene 1: starts at global 0s -> Sent 1 at 1000ms
# Scene 2: starts at global 15000ms -> Sent 1 at 16000ms, Sent 2 at 18450ms
# Scene 3: starts at global 30000ms -> Sent 1 at 31000ms, Sent 2 at 36360ms
# Scene 4: starts at global 50000ms -> Sent 1 at 51000ms

cmd = [
    ffmpeg, "-y",
    "-i", os.path.join(audio_dir, "s1_sentence1.wav"),  # 0
    "-i", os.path.join(audio_dir, "s2_sentence1.wav"),  # 1
    "-i", os.path.join(audio_dir, "s2_sentence2.wav"),  # 2
    "-i", os.path.join(audio_dir, "s3_sentence1.wav"),  # 3
    "-i", os.path.join(audio_dir, "s3_sentence2.wav"),  # 4
    "-i", os.path.join(audio_dir, "s4_sentence1.wav"),  # 5
    # Ambient sound bed: gentle harmonic pads (110Hz + 165Hz with lowpass and subtle warmth)
    "-f", "lavfi", "-i", "sine=frequency=110:duration=65",  # 6
    "-f", "lavfi", "-i", "sine=frequency=165:duration=65",  # 7
    "-f", "lavfi", "-i", "sine=frequency=220:duration=65",  # 8
    "-filter_complex",
    # Delays for voiceover
    "[0:a]aresample=48000,aformat=channel_layouts=stereo,adelay=1000|1000,volume=1.30[v1];"
    "[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=16000|16000,volume=1.30[v2];"
    "[2:a]aresample=48000,aformat=channel_layouts=stereo,adelay=18450|18450,volume=1.30[v3];"
    "[3:a]aresample=48000,aformat=channel_layouts=stereo,adelay=31000|31000,volume=1.30[v4];"
    "[4:a]aresample=48000,aformat=channel_layouts=stereo,adelay=36360|36360,volume=1.30[v5];"
    "[5:a]aresample=48000,aformat=channel_layouts=stereo,adelay=51000|51000,volume=1.30[v6];"
    # Subtle ambient music bed: lowpassed soft chords, faded in and out
    "[6:a]volume=0.016,lowpass=f=280[bg1];"
    "[7:a]volume=0.012,lowpass=f=280[bg2];"
    "[8:a]volume=0.008,lowpass=f=280[bg3];"
    "[bg1][bg2][bg3]amix=inputs=3[bgmix];"
    "[bgmix]afade=t=in:st=0:d=1.5,afade=t=out:st=63:d=2.0[bgfade];"
    # Mix all narration + ambient
    "[bgfade][v1][v2][v3][v4][v5][v6]amix=inputs=7:duration=first:dropout_transition=0,volume=1.20,alimiter=limit=0.92[outa]",
    "-map", "[outa]",
    "-t", "65.00",
    "-c:a", "pcm_s16le",
    "-ar", "48000",
    "-ac", "2",
    master_wav
]

subprocess.run(cmd, check=True)
print("Master 65s audio generated successfully:", master_wav)

# Verify duration
res = subprocess.run([ffmpeg, "-i", master_wav], capture_output=True, text=True)
for line in res.stderr.splitlines():
    if "Duration:" in line or "Stream #0:0" in line:
        print("Audio Info:", line.strip())
