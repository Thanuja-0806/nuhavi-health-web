"""
Mix continuous narration with ambient bed, then replace audio track on existing video.
Steps:
1. Mix narration_continuous.wav (start at 0.5s) + ambient_bed_40s.wav -> master_continuous_40s.wav (40s)
2. Replace audio on video_track_40s.mp4 -> public/videos/nuhavi-cardiology-angioplasty-stenting.mp4
3. Verify final MP4
4. Update VTT captions
"""
import subprocess, os, sys

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
narration = r"scratch\angio40_female\narration_continuous.wav"
ambient = r"scratch\angio40_audio\ambient_bed_40s.wav"
master_out = r"scratch\angio40_audio\master_continuous_40s.wav"
video_track = r"scratch\angio40_clips\video_track_40s.mp4"
final_mp4 = r"public\videos\nuhavi-cardiology-angioplasty-stenting.mp4"

# ------------------------------------------------------------------
# Step 1: Mix narration + ambient into a 40s stereo master WAV
# ------------------------------------------------------------------
print("Step 1: Mixing audio...")
filter_complex = (
    "[0:a]volume=0.15[bgm];"
    "[1:a]adelay=500|500,"
    "highpass=f=80,"
    "equalizer=f=3200:t=q:w=1.5:g=1.8,"
    "volume=1.5,"
    "compand=attacks=0.02:decays=0.2:"
    "points=-80/-80|-40/-32|-20/-16|0/-2:gain=1[voice];"
    "[bgm][voice]amix=inputs=2:duration=first:dropout_transition=0,"
    "volume=1.1,"
    "alimiter=limit=0.92[outa]"
)

cmd = [
    ffmpeg, "-y",
    "-i", ambient,
    "-i", narration,
    "-filter_complex", filter_complex,
    "-map", "[outa]",
    "-t", "40",
    "-ar", "48000",
    "-ac", "2",
    master_out
]
r = subprocess.run(cmd, capture_output=True, text=True)
if r.returncode != 0:
    print("STDERR:", r.stderr[-2000:])
    sys.exit(1)
print("  -> Master audio written:", os.path.getsize(master_out), "bytes")

# Check duration
r2 = subprocess.run([ffmpeg, "-i", master_out], capture_output=True, text=True)
for line in r2.stderr.splitlines():
    if "Duration" in line:
        print("  -> Duration:", line.strip())
        break

# ------------------------------------------------------------------
# Step 2: Replace audio track
# ------------------------------------------------------------------
print("Step 2: Muxing video + new audio...")
cmd2 = [
    ffmpeg, "-y",
    "-i", video_track,
    "-i", master_out,
    "-c:v", "copy",
    "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
    "-shortest", "-movflags", "+faststart",
    final_mp4
]
r3 = subprocess.run(cmd2, capture_output=True, text=True)
if r3.returncode != 0:
    print("STDERR:", r3.stderr[-2000:])
    sys.exit(1)
print("  -> Final MP4 written:", os.path.getsize(final_mp4), "bytes")

# ------------------------------------------------------------------
# Step 3: Verify final MP4
# ------------------------------------------------------------------
print("Step 3: Verifying final MP4...")
r4 = subprocess.run([ffmpeg, "-v", "error", "-i", final_mp4, "-f", "null", "-"], capture_output=True, text=True)
if r4.returncode != 0 or r4.stderr.strip():
    print("ERRORS:", r4.stderr)
else:
    print("  -> No errors found.")

r5 = subprocess.run([ffmpeg, "-i", final_mp4], capture_output=True, text=True)
for line in r5.stderr.splitlines():
    if "Duration" in line or "Video:" in line or "Audio:" in line:
        print(" ", line.strip())

print("\nDone! Final MP4 is ready at:", final_mp4)
