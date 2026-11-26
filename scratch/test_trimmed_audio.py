import wave, struct

for i in range(1, 8):
    p = f"scratch/cart_trimmed/scene{i}_trimmed.wav"
    with wave.open(p, "rb") as w:
        rate = w.getframerate()
        nframes = w.getnframes()
        channels = w.getnchannels()
        sampwidth = w.getsampwidth()
        data = w.readframes(nframes)
        samples = struct.unpack(f"<{nframes * channels}h", data)
        max_val = max(abs(s) for s in samples)
        peak_db = 20 * (max_val / 32768.0)
        dur = nframes / rate
        print(f"scene{i}_trimmed.wav: dur={dur:.3f}s, rate={rate}, peak={max_val} ({peak_db:.2f} relative)")
