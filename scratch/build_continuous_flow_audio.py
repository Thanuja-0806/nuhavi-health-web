"""
Build the corrected Angioplasty video audio:
1. 5 sentences with exactly 0.30s short natural pauses between consecutive sentences:
   - S1 (3.788s): 0.500s -> 4.288s
   - pause: 0.300s
   - S2 (4.120s): 4.588s -> 8.708s
   - pause: 0.300s
   - S3 (4.532s): 9.008s -> 13.540s
   - pause: 0.300s
   - S4 (4.348s): 13.840s -> 18.188s
   - pause: 0.300s
   - S5 (4.767s): 18.488s -> 23.255s
2. Audible, professional ambient background music bed (-21 dB) playing continuously for the full 40.0s duration.
   No silent gaps between scenes!
3. Mux onto existing video_track_40s.mp4 without modifying visuals.
4. Update public/videos/nuhavi-cardiology-angioplasty-stenting.vtt.
"""
import subprocess, os, sys

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
seg_dir = r"scratch\angio40_female\segs"
ambient = r"scratch\angio40_audio\ambient_bed_40s.wav"
video_track = r"scratch\angio40_clips\video_track_40s.mp4"
master_out = r"scratch\angio40_audio\master_continuous_flow_40s.wav"
final_mp4 = r"public\videos\nuhavi-cardiology-angioplasty-stenting.mp4"
vtt_path = r"public\videos\nuhavi-cardiology-angioplasty-stenting.vtt"

# Segments
seg1 = os.path.join(seg_dir, "seg1.wav") # 3.788s
seg2 = os.path.join(seg_dir, "seg2.wav") # 4.120s
seg3 = os.path.join(seg_dir, "seg3.wav") # 4.532s
seg4 = os.path.join(seg_dir, "seg4.wav") # 4.348s
seg5 = os.path.join(seg_dir, "seg5.wav") # 4.767s

# Check segments exist
for s in [seg1, seg2, seg3, seg4, seg5, ambient, video_track]:
    if not os.path.exists(s):
        print(f"Missing file: {s}")
        sys.exit(1)

# Timing calculation: 0.3s pause between sentences
t_s1 = 0.500
t_s2 = t_s1 + 3.788 + 0.300  # 4.588
t_s3 = t_s2 + 4.120 + 0.300  # 9.008
t_s4 = t_s3 + 4.532 + 0.300  # 13.840
t_s5 = t_s4 + 4.348 + 0.300  # 18.488
t_end = t_s5 + 4.767         # 23.255

print(f"S1: {t_s1:.3f}s -> {t_s1+3.788:.3f}s")
print(f"S2: {t_s2:.3f}s -> {t_s2+4.120:.3f}s")
print(f"S3: {t_s3:.3f}s -> {t_s3+4.532:.3f}s")
print(f"S4: {t_s4:.3f}s -> {t_s4+4.348:.3f}s")
print(f"S5: {t_s5:.3f}s -> {t_s5+4.767:.3f}s")

d_s1 = int(t_s1 * 1000)
d_s2 = int(t_s2 * 1000)
d_s3 = int(t_s3 * 1000)
d_s4 = int(t_s4 * 1000)
d_s5 = int(t_s5 * 1000)

# Ambient music volume:
# ambient_bed_40s.wav is at -57.8 dB mean volume. We need it to be around -22 dB.
# -22 dB - (-57.8 dB) = +35.8 dB -> volume multiplier ~ 40 to 50.
# Let's normalize ambient bed to -22 dB LUFS or use volume multiplier.
# Filter chain:
filter_complex = (
    # Boost ambient bed so it's a rich, audible background bed around -22 dB
    "[0:a]volume=35.0,afade=t=out:st=38.5:d=1.5[bgm];"
    f"[1:a]adelay={d_s1}|{d_s1},highpass=f=80,equalizer=f=3200:t=q:w=1.5:g=1.8,volume=1.5[v1];"
    f"[2:a]adelay={d_s2}|{d_s2},highpass=f=80,equalizer=f=3200:t=q:w=1.5:g=1.8,volume=1.5[v2];"
    f"[3:a]adelay={d_s3}|{d_s3},highpass=f=80,equalizer=f=3200:t=q:w=1.5:g=1.8,volume=1.5[v3];"
    f"[4:a]adelay={d_s4}|{d_s4},highpass=f=80,equalizer=f=3200:t=q:w=1.5:g=1.8,volume=1.5[v4];"
    f"[5:a]adelay={d_s5}|{d_s5},highpass=f=80,equalizer=f=3200:t=q:w=1.5:g=1.8,volume=1.5[v5];"
    "[v1][v2][v3][v4][v5]amix=inputs=5:duration=longest:dropout_transition=0,compand=attacks=0.02:decays=0.2:points=-80/-80|-40/-32|-20/-16|0/-2:gain=1[voice];"
    "[bgm][voice]amix=inputs=2:duration=first:dropout_transition=0,volume=1.1,alimiter=limit=0.92[outa]"
)

cmd_mix = [
    ffmpeg, "-y",
    "-i", ambient,
    "-i", seg1,
    "-i", seg2,
    "-i", seg3,
    "-i", seg4,
    "-i", seg5,
    "-filter_complex", filter_complex,
    "-map", "[outa]",
    "-t", "40",
    "-ar", "48000", "-ac", "2",
    master_out
]

print("Mixing continuous audio...")
r_mix = subprocess.run(cmd_mix, capture_output=True, text=True)
if r_mix.returncode != 0:
    print("Mix error:", r_mix.stderr[-2000:])
    sys.exit(1)
print(f"Master audio created: {os.path.getsize(master_out)} bytes")

# Check master volume
r_vol = subprocess.run([ffmpeg, "-i", master_out, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True)
for l in r_vol.stderr.splitlines():
    if "mean_volume" in l or "max_volume" in l:
        print("Master volume:", l.strip())

# Mux onto video
print("Muxing video with corrected audio...")
cmd_mux = [
    ffmpeg, "-y",
    "-i", video_track,
    "-i", master_out,
    "-c:v", "copy",
    "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
    "-shortest", "-movflags", "+faststart",
    final_mp4
]
r_mux = subprocess.run(cmd_mux, capture_output=True, text=True)
if r_mux.returncode != 0:
    print("Mux error:", r_mux.stderr[-2000:])
    sys.exit(1)
print(f"Final MP4 created: {os.path.getsize(final_mp4)} bytes")

# Write VTT
vtt_content = f"""WEBVTT - How Angioplasty and Stenting Work

1
00:00:00.500 --> 00:00:04.288
When coronary arteries narrow, blood flow to the heart becomes restricted.

2
00:00:04.588 --> 00:00:08.708
Doctors guide a thin catheter to the heart and use contrast dye to locate the blockage.

3
00:00:09.008 --> 00:00:13.540
A tiny balloon inflates, widening the narrowed artery and restoring space for blood flow.

4
00:00:13.840 --> 00:00:18.188
A mesh stent stays inside the artery, helping keep it open and maintain blood flow.

5
00:00:18.488 --> 00:00:23.255
After angioplasty, prescribed medicines and regular follow-up help protect your heart.
"""

with open(vtt_path, "w", encoding="utf-8") as f:
    f.write(vtt_content.strip() + "\n")
print(f"Updated VTT: {vtt_path}")

# Verify integrity
r_ver = subprocess.run([ffmpeg, "-v", "error", "-i", final_mp4, "-f", "null", "-"], capture_output=True, text=True)
if r_ver.returncode == 0 and not r_ver.stderr.strip():
    print("Verification SUCCESS: 0 errors in final MP4!")
else:
    print("Verification warnings/errors:", r_ver.stderr)
