"""
Fix angioplasty video audio:
- Extract 5 sentences from existing narration_continuous.wav (same Zira voice)
- Re-place each sentence at its correct SCENE start time
- Scene boundaries: S1=0-6s, S2=6-13s, S3=13-22s, S4=22-32s, S5=32-40s
- Mix with ambient bed
- Mux onto existing video track (no visual changes)
- Write accurate VTT captions
"""
import subprocess, os, sys

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
continuous_wav = r"scratch\angio40_female\narration_continuous.wav"
ambient        = r"scratch\angio40_audio\ambient_bed_40s.wav"
video_track    = r"scratch\angio40_clips\video_track_40s.mp4"
final_mp4      = r"public\videos\nuhavi-cardiology-angioplasty-stenting.mp4"
seg_dir        = r"scratch\angio40_female\segs"
master_out     = r"scratch\angio40_audio\master_scene_aligned_40s.wav"

os.makedirs(seg_dir, exist_ok=True)

# ---------------------------------------------------------------
# Sentence boundaries in narration_continuous.wav (from silencedetect)
# sentence_start, sentence_end (seconds within the WAV)
# Inter-sentence breaks (350ms break) are ~0.87s long in the WAV.
# ---------------------------------------------------------------
segments = [
    # (wav_start, wav_end, scene_start_in_video)
    (0.000,  3.788, 0.5),   # S1 → scene 1 (video 0–6s)
    (4.657,  8.777, 6.5),   # S2 → scene 2 (video 6–13s)
    (9.645, 14.177, 13.5),  # S3 → scene 3 (video 13–22s)
    (15.025, 19.373, 22.5), # S4 → scene 4 (video 22–32s)
    (20.230, 24.997, 32.5), # S5 → scene 5 (video 32–40s) ← THE FIX
]

sentences = [
    "When coronary arteries narrow, blood flow to the heart becomes restricted.",
    "Doctors guide a thin catheter to the heart and use contrast dye to locate the blockage.",
    "A tiny balloon inflates, widening the narrowed artery and restoring space for blood flow.",
    "A mesh stent stays inside the artery, helping keep it open and maintain blood flow.",
    "After angioplasty, prescribed medicines and regular follow-up help protect your heart.",
]

# ---------------------------------------------------------------
# Step 1: Extract each sentence segment from continuous WAV
# ---------------------------------------------------------------
print("Step 1: Extracting sentence segments from continuous WAV...")
seg_files = []
for i, (t0, t1, scene_t) in enumerate(segments, 1):
    out = os.path.join(seg_dir, f"seg{i}.wav")
    duration = t1 - t0
    cmd = [
        ffmpeg, "-y",
        "-ss", str(t0), "-t", str(duration),
        "-i", continuous_wav,
        "-ar", "48000", "-ac", "1",
        out
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(f"  ERROR extracting seg{i}:", r.stderr[-500:])
        sys.exit(1)
    sz = os.path.getsize(out)
    print(f"  seg{i}: {t0:.3f}s–{t1:.3f}s ({duration:.3f}s) → {sz} bytes, scene start={scene_t}s")
    seg_files.append((out, scene_t, duration))

# ---------------------------------------------------------------
# Step 2: Build filter_complex to place each segment at scene time
# ---------------------------------------------------------------
print("\nStep 2: Building filter_complex for scene-aligned mix...")

# Inputs: [0] = ambient, [1..5] = seg1..seg5
# Apply adelay to each segment, then amix with ambient
inputs_args = ["-i", ambient]
for sf, _, _ in seg_files:
    inputs_args += ["-i", sf]

# Build filter
filter_parts = []
filter_parts.append("[0:a]volume=0.14[bgm]")

for i, (_, scene_t, duration) in enumerate(seg_files, 1):
    delay_ms = int(scene_t * 1000)
    filter_parts.append(
        f"[{i}:a]adelay={delay_ms}|{delay_ms},"
        f"highpass=f=80,"
        f"equalizer=f=3200:t=q:w=1.5:g=1.8,"
        f"volume=1.5,"
        f"compand=attacks=0.02:decays=0.2:"
        f"points=-80/-80|-40/-32|-20/-16|0/-2:gain=1[v{i}]"
    )

# amix all 6 streams (bgm + 5 voice segs)
voice_labels = "".join(f"[v{i}]" for i in range(1, 6))
n_inputs = 6
filter_parts.append(
    f"[bgm]{voice_labels}amix=inputs={n_inputs}:duration=first:dropout_transition=0,"
    f"volume=1.1,alimiter=limit=0.92[outa]"
)

filter_complex = ";".join(filter_parts)

cmd2 = (
    [ffmpeg, "-y"]
    + inputs_args
    + ["-filter_complex", filter_complex,
       "-map", "[outa]",
       "-t", "40",
       "-ar", "48000", "-ac", "2",
       master_out]
)
print("  Running FFmpeg mix...")
r2 = subprocess.run(cmd2, capture_output=True, text=True)
if r2.returncode != 0:
    print("  STDERR:", r2.stderr[-3000:])
    sys.exit(1)
print(f"  -> Master WAV: {os.path.getsize(master_out)} bytes")

# verify duration
r2b = subprocess.run([ffmpeg, "-i", master_out], capture_output=True, text=True)
for line in r2b.stderr.splitlines():
    if "Duration" in line:
        print("  ->", line.strip())

# ---------------------------------------------------------------
# Step 3: Mux new audio onto existing video track
# ---------------------------------------------------------------
print("\nStep 3: Muxing video + scene-aligned audio...")
cmd3 = [
    ffmpeg, "-y",
    "-i", video_track,
    "-i", master_out,
    "-c:v", "copy",
    "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
    "-shortest", "-movflags", "+faststart",
    final_mp4
]
r3 = subprocess.run(cmd3, capture_output=True, text=True)
if r3.returncode != 0:
    print("  STDERR:", r3.stderr[-2000:])
    sys.exit(1)
print(f"  -> Final MP4: {os.path.getsize(final_mp4)} bytes")

# ---------------------------------------------------------------
# Step 4: Verify final MP4
# ---------------------------------------------------------------
print("\nStep 4: Verifying final MP4...")
r4 = subprocess.run([ffmpeg, "-v", "error", "-i", final_mp4, "-f", "null", "-"], capture_output=True, text=True)
if r4.returncode != 0 or r4.stderr.strip():
    print("  ERRORS:", r4.stderr)
else:
    print("  -> No errors.")

r5 = subprocess.run([ffmpeg, "-i", final_mp4], capture_output=True, text=True)
for line in r5.stderr.splitlines():
    if "Duration" in line or "Video:" in line or "Audio:" in line:
        print(" ", line.strip())

# ---------------------------------------------------------------
# Step 5: Confirm silence map of the final MP4
# ---------------------------------------------------------------
print("\nStep 5: Silence map of final MP4 (verify scene 5 has voice)...")
r6 = subprocess.run(
    [ffmpeg, "-i", final_mp4, "-af", "silencedetect=noise=-40dB:d=0.3", "-f", "null", "-"],
    capture_output=True, text=True
)
for line in r6.stderr.splitlines():
    if "silence" in line:
        print(" ", line.strip())

# ---------------------------------------------------------------
# Step 6: Write corrected VTT
# ---------------------------------------------------------------
print("\nStep 6: Writing corrected VTT captions...")
vtt_path = r"public\videos\nuhavi-cardiology-angioplasty-stenting.vtt"

def fmt_vtt(t):
    mm = int(t // 60)
    ss = t - mm * 60
    return f"00:{mm:02d}:{ss:06.3f}"

lines = ["WEBVTT - How Angioplasty and Stenting Work", ""]
for i, ((_, scene_t, duration), text) in enumerate(zip(seg_files, sentences), 1):
    t0 = scene_t
    t1 = scene_t + duration
    lines.append(str(i))
    lines.append(f"{fmt_vtt(t0)} --> {fmt_vtt(t1)}")
    lines.append(text)
    lines.append("")

with open(vtt_path, "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print(f"  -> VTT written: {vtt_path}")
print("\n=== VTT CONTENTS ===")
for line in lines:
    print(line)

print("\n=== DONE ===")
print("All 5 sentences now aligned with their visual scenes.")
print("Scene 5 (medicines/follow-up) will have narration from 32.5s to 37.3s.")
