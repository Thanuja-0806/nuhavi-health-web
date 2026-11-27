
import wave, struct, math, os

def load_wav(path):
    with wave.open(path, 'rb') as w:
        rate = w.getframerate()
        n = w.getnframes()
        channels = w.getnchannels()
        data = w.readframes(n)
        samples = struct.unpack(f"<{n*channels}h", data)
        # convert to mono if stereo
        if channels == 2:
            mono = [samples[i] for i in range(0, len(samples), 2)]
            return mono, rate
        return list(samples), rate

s1, rate = load_wav("scratch/dbs_audio/rate85_s1_trimmed.wav")
s2, _ = load_wav("scratch/dbs_audio/rate85_s2_trimmed.wav")
s3, _ = load_wav("scratch/dbs_audio/rate85_s3_trimmed.wav")
s4, _ = load_wav("scratch/dbs_audio/rate85_s4_trimmed.wav")
s5, _ = load_wav("scratch/dbs_audio/rate85_s5_trimmed.wav")
s6, _ = load_wav("scratch/dbs_audio/rate85_s6_trimmed.wav")

total_seconds = 45.0
total_frames = int(total_seconds * rate)

narration_track = [0.0] * total_frames

def place_sentence(samples, start_sec):
    start_frame = int(start_sec * rate)
    for i, s in enumerate(samples):
        if start_frame + i < total_frames:
            narration_track[start_frame + i] = s / 32768.0
    end_sec = (start_frame + len(samples)) / float(rate)
    return end_sec

# Sentence timestamps
e1 = place_sentence(s1, 0.350)
print(f"S1: 0.350s - {e1:.3f}s (dur: {len(s1)/rate:.3f}s)")

# Scene 1 cut at 10.800s (0.20s after S1 ends)
s2_start = 10.800
e2 = place_sentence(s2, s2_start)
print(f"S2: {s2_start:.3f}s - {e2:.3f}s (dur: {len(s2)/rate:.3f}s)")

# S3 starts 0.20s after S2 ends
s3_start = round(e2 + 0.200, 3)
e3 = place_sentence(s3, s3_start)
print(f"S3: {s3_start:.3f}s - {e3:.3f}s (dur: {len(s3)/rate:.3f}s)")

# Scene 2 cut at 18.030s (0.20s after S3 ends)
s4_start = 18.030
e4 = place_sentence(s4, s4_start)
print(f"S4: {s4_start:.3f}s - {e4:.3f}s (dur: {len(s4)/rate:.3f}s)")

# S5 starts 0.20s after S4 ends
s5_start = round(e4 + 0.200, 3)
e5 = place_sentence(s5, s5_start)
print(f"S5: {s5_start:.3f}s - {e5:.3f}s (dur: {len(s5)/rate:.3f}s)")

# Scene 3 cut at 30.480s (0.20s after S5 ends)
s6_start = 30.480
e6 = place_sentence(s6, s6_start)
print(f"S6: {s6_start:.3f}s - {e6:.3f}s (dur: {len(s6)/rate:.3f}s)")

# Ambient bed: 110Hz + 165Hz + 220Hz, lowpassed, very subtle (amplitude ~0.02)
music_track = [0.0] * total_frames
fade_in_len = int(1.2 * rate)
fade_out_start = int((total_seconds - 2.5) * rate)

for i in range(total_frames):
    t = i / float(rate)
    # harmonic drone chord (A2 + E3 + A3)
    val = (
        0.015 * math.sin(2 * math.pi * 110.0 * t) +
        0.009 * math.sin(2 * math.pi * 164.81 * t) +
        0.006 * math.sin(2 * math.pi * 220.0 * t) +
        0.004 * math.sin(2 * math.pi * 329.63 * t)
    )
    # gentle slow modulation (breathing effect)
    lfo = 0.85 + 0.15 * math.sin(2 * math.pi * 0.15 * t)
    val *= lfo
    
    # envelope
    if i < fade_in_len:
        val *= (i / float(fade_in_len))
    elif i > fade_out_start:
        val *= ((total_frames - i) / float(total_frames - fade_out_start))
        
    music_track[i] = val

# Mix and export stereo WAV
stereo_samples = []
for i in range(total_frames):
    voice = narration_track[i] * 0.95
    music = music_track[i]
    mixed = voice + music
    # clamp
    mixed = max(-0.98, min(0.98, mixed))
    int_sample = int(mixed * 32767)
    stereo_samples.append(int_sample) # L
    stereo_samples.append(int_sample) # R

out_wav = "scratch/dbs_audio/master_audio_v2.wav"
with wave.open(out_wav, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(rate)
    w.writeframes(struct.pack(f"<{len(stereo_samples)}h", *stereo_samples))

print(f"\nMaster audio v2 created: {out_wav} (Duration: {total_seconds}s, Rate: {rate}Hz)")
