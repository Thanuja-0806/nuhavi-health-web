"""
Measure word-boundary timings in narration_continuous.wav using FFmpeg silence detect.
Then print suggested VTT timings.
"""
import subprocess, re

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
narration = r"scratch\angio40_female\narration_continuous.wav"

# Use silencedetect to find gaps between sentences (the 350ms breaks)
cmd = [
    ffmpeg, "-i", narration,
    "-af", "silencedetect=noise=-40dB:d=0.2",
    "-f", "null", "-"
]
r = subprocess.run(cmd, capture_output=True, text=True)
output = r.stderr
print("Silence detect output:")
print(output)

# Parse silence_start and silence_end
starts = [float(m) for m in re.findall(r"silence_start: ([\d.]+)", output)]
ends   = [float(m) for m in re.findall(r"silence_end: ([\d.]+)", output)]
print(f"\nSilence starts: {starts}")
print(f"Silence ends:   {ends}")

# Build sentence boundaries
# Narration starts at t=0 in the WAV (we'll add 0.5s offset when writing VTT)
OFFSET = 0.5  # narration is delayed 500ms in the mix

sentences = [
    "When coronary arteries narrow, blood flow to the heart becomes restricted.",
    "Doctors guide a thin catheter to the heart and use contrast dye to locate the blockage.",
    "A tiny balloon inflates, widening the narrowed artery and restoring space for blood flow.",
    "A mesh stent stays inside the artery, helping keep it open and maintain blood flow.",
    "After angioplasty, prescribed medicines and regular follow-up help protect your heart.",
]

# Sentence boundaries from silence gaps
boundaries = []
seg_start = 0.0
for i, (s, e) in enumerate(zip(starts, ends)):
    boundaries.append((seg_start, s))  # sentence i ends at silence_start
    seg_start = e                       # next sentence starts at silence_end

# Last sentence goes to end of file
r2 = subprocess.run([ffmpeg, "-i", narration], capture_output=True, text=True)
for line in r2.stderr.splitlines():
    if "Duration" in line:
        dur_str = re.search(r"Duration: ([\d:.]+)", line).group(1)
        h, m, s = dur_str.split(":")
        total_dur = int(h)*3600 + int(m)*60 + float(s)
        break
boundaries.append((seg_start, total_dur))

print(f"\nTotal WAV duration: {total_dur:.3f}s")
print("\nSuggested VTT cues (with +0.5s offset):")
print("WEBVTT - How Angioplasty and Stenting Work\n")
for i, ((t0, t1), text) in enumerate(zip(boundaries, sentences), 1):
    start = t0 + OFFSET
    end   = t1 + OFFSET
    def fmt(t):
        mm = int(t // 60)
        ss = t - mm*60
        return f"00:{mm:02d}:{ss:06.3f}"
    print(f"{i}")
    print(f"{fmt(start)} --> {fmt(end)}")
    print(text)
    print()
