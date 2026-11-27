import wave, struct, math, os

def load_and_trim(path, threshold=200):
    with wave.open(path, 'rb') as w:
        rate = w.getframerate()
        n = w.getnframes()
        channels = w.getnchannels()
        data = w.readframes(n)
        samples = struct.unpack(f"<{n*channels}h", data)
        if channels == 2:
            mono = [samples[i] for i in range(0, len(samples), 2)]
        else:
            mono = list(samples)
            
    # find first sample above threshold
    start = 0
    for i, s in enumerate(mono):
        if abs(s) > threshold:
            start = max(0, i - int(0.05 * rate)) # 50ms pre-roll
            break
            
    # find last sample above threshold
    end = len(mono)
    for i in range(len(mono) - 1, -1, -1):
        if abs(mono[i]) > threshold:
            end = min(len(mono), i + int(0.08 * rate)) # 80ms decay
            break
            
    trimmed = mono[start:end]
    print(f"Trimmed {path}: original {len(mono)/rate:.3f}s -> {len(trimmed)/rate:.3f}s")
    return trimmed, rate

s1, rate = load_and_trim("scratch/ivf_audio/s1.wav")
s2, _ = load_and_trim("scratch/ivf_audio/s2.wav")
s3, _ = load_and_trim("scratch/ivf_audio/s3.wav")
s4, _ = load_and_trim("scratch/ivf_audio/s4.wav")

total_seconds = 51.5
total_frames = int(total_seconds * rate)

narration_track = [0.0] * total_frames

def place_sentence(samples, start_sec):
    start_frame = int(start_sec * rate)
    for i, s in enumerate(samples):
        if start_frame + i < total_frames:
            narration_track[start_frame + i] = s / 32768.0
    end_sec = (start_frame + len(samples)) / float(rate)
    return end_sec

# S1
e1 = place_sentence(s1, 0.350)
print(f"S1: 0.350s - {e1:.3f}s (dur: {len(s1)/rate:.3f}s)")

# S2 starts 0.20s after S1 ends
s2_start = round(e1 + 0.200, 3)
e2 = place_sentence(s2, s2_start)
print(f"S2: {s2_start:.3f}s - {e2:.3f}s (dur: {len(s2)/rate:.3f}s)")

# S3 starts 0.20s after S2 ends
s3_start = round(e2 + 0.200, 3)
e3 = place_sentence(s3, s3_start)
print(f"S3: {s3_start:.3f}s - {e3:.3f}s (dur: {len(s3)/rate:.3f}s)")

# S4 starts 0.20s after S3 ends
s4_start = round(e3 + 0.200, 3)
e4 = place_sentence(s4, s4_start)
print(f"S4: {s4_start:.3f}s - {e4:.3f}s (dur: {len(s4)/rate:.3f}s)")

# Background music bed: warm harmonic pad (A2 + E3 + A3)
music_track = [0.0] * total_frames
fade_in_len = int(1.2 * rate)
fade_out_start = int((total_seconds - 2.5) * rate)

for i in range(total_frames):
    t = i / float(rate)
    val = (
        0.015 * math.sin(2 * math.pi * 110.0 * t) +
        0.009 * math.sin(2 * math.pi * 164.81 * t) +
        0.006 * math.sin(2 * math.pi * 220.0 * t) +
        0.004 * math.sin(2 * math.pi * 329.63 * t)
    )
    lfo = 0.85 + 0.15 * math.sin(2 * math.pi * 0.15 * t)
    val *= lfo
    
    if i < fade_in_len:
        val *= (i / float(fade_in_len))
    elif i > fade_out_start:
        val *= ((total_frames - i) / float(total_frames - fade_out_start))
        
    music_track[i] = val

stereo_samples = []
for i in range(total_frames):
    voice = narration_track[i] * 0.95
    music = music_track[i]
    mixed = max(-0.98, min(0.98, voice + music))
    int_sample = int(mixed * 32767)
    stereo_samples.append(int_sample)
    stereo_samples.append(int_sample)

out_wav = "scratch/ivf_audio/master_audio_ivf.wav"
with wave.open(out_wav, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(rate)
    w.writeframes(struct.pack(f"<{len(stereo_samples)}h", *stereo_samples))

print(f"Master IVF audio created: {out_wav} (Duration: {total_seconds}s)")
