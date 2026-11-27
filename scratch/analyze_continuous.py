import wave

p = "scratch/cart_audio/narration_continuous_112.wav"
with wave.open(p, "rb") as w:
    dur = w.getnframes() / float(w.getframerate())
    print(f"narration_continuous_112.wav duration = {dur:.3f}s")
