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

sentences = []
for i in range(1, 8):
    s_audio, rate = load_and_trim(f"scratch/bmt_audio/s{i}.wav")
    sentences.append(s_audio)

# Let's compute placement with natural 0.20s pauses
# Lead-in: 0.35s
placements = []
curr_t = 0.350
for idx, s_audio in enumerate(sentences):
    dur = len(s_audio) / float(rate)
    start_t = curr_t
    end_t = start_t + dur
    placements.append((start_t, end_t, dur))
    print(f"Sentence {idx+1}: {start_t:.3f}s - {end_t:.3f}s (dur: {dur:.3f}s)")
    curr_t = round(end_t + 0.200, 3)

last_speech_end = placements[-1][1]
# Allow 3.5s after speech for post-transplant follow-up/recovery visual continuation, then 3.5s for outro card
scene7_end = round(last_speech_end + 3.500, 3)
total_seconds = round(scene7_end + 3.500, 3)
total_frames = int(total_seconds * rate)

print(f"Last speech end: {last_speech_end:.3f}s | Scene 7 end: {scene7_end:.3f}s | Total video duration: {total_seconds:.3f}s")

narration_track = [0.0] * total_frames
for idx, s_audio in enumerate(sentences):
    start_t, end_t, _ = placements[idx]
    start_frame = int(start_t * rate)
    for i, s in enumerate(s_audio):
        if start_frame + i < total_frames:
            narration_track[start_frame + i] = s / 32768.0

# Background music bed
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

out_wav = "scratch/bmt_audio/master_audio_bmt.wav"
with wave.open(out_wav, 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(rate)
    w.writeframes(struct.pack(f"<{len(stereo_samples)}h", *stereo_samples))

print(f"Master BMT audio created: {out_wav} (Duration: {total_seconds}s)")
