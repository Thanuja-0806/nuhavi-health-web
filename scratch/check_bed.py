import wave, struct

p = "scratch/angio40_audio/ambient_bed_40s.wav"
with wave.open(p, "rb") as w:
    dur = w.getnframes() / float(w.getframerate())
    rate = w.getframerate()
    ch = w.getnchannels()
    data = w.readframes(w.getnframes())
    samples = struct.unpack(f"<{len(data)//2}h", data)
    peak = max(abs(s) for s in samples)
    print(f"ambient_bed: dur={dur:.3f}s, rate={rate}, ch={ch}, peak={peak}")
