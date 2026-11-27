import wave, struct, math

p = "scratch/chemo_audio.wav"
with wave.open(p, "rb") as w:
    rate = w.getframerate()
    nframes = w.getnframes()
    data = w.readframes(nframes)

samples = struct.unpack(f"<{nframes}h", data)
step = int(rate * 0.5) # 500ms

print("Time(s) | Max Amp | RMS")
for i in range(0, len(samples) - step, step):
    sub = samples[i:i + step]
    max_amp = max(abs(s) for s in sub)
    rms = int(math.sqrt(sum(s*s for s in sub) / len(sub)))
    t = i / rate
    bar = "#" * int(rms / 300)
    print(f"{t:4.1f}s   | {max_amp:5d}   | {rms:5d} | {bar}")
