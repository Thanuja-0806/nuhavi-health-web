"""
Detect speech boundaries (start & end) in each sentence audio file.
"""
import wave, struct, os

def get_speech_bounds(wav_path, threshold=500):
    with wave.open(wav_path, 'rb') as w:
        rate = w.getframerate()
        n = w.getnframes()
        data = w.readframes(n)
        samples = struct.unpack(f"<{n}h", data)
        
        # Window size 10ms
        win = int(rate * 0.01)
        start_idx = 0
        end_idx = n
        
        # Find start
        for i in range(0, n - win, win):
            rms = (sum(s*s for s in samples[i:i+win]) / win) ** 0.5
            if rms > threshold:
                start_idx = max(0, i - int(rate * 0.05)) # 50ms buffer
                break
                
        # Find end
        for i in range(n - win, 0, -win):
            rms = (sum(s*s for s in samples[i:i+win]) / win) ** 0.5
            if rms > threshold:
                end_idx = min(n, i + win + int(rate * 0.05)) # 50ms buffer
                break
                
        total_dur = n / float(rate)
        speech_start = start_idx / float(rate)
        speech_end = end_idx / float(rate)
        speech_dur = speech_end - speech_start
        return total_dur, speech_start, speech_end, speech_dur

files = [
    ("scratch/dbs_audio/s1_sentence1.wav", "Scene 1, Sent 1"),
    ("scratch/dbs_audio/s2_sentence1.wav", "Scene 2, Sent 1"),
    ("scratch/dbs_audio/s2_sentence2.wav", "Scene 2, Sent 2"),
    ("scratch/dbs_audio/s3_sentence1.wav", "Scene 3, Sent 1"),
    ("scratch/dbs_audio/s3_sentence2.wav", "Scene 3, Sent 2"),
    ("scratch/dbs_audio/s4_sentence1.wav", "Scene 4, Sent 1"),
]

for p, label in files:
    total, s, e, dur = get_speech_bounds(p)
    print(f"{label}: total={total:.3f}s, start={s:.3f}s, end={e:.3f}s, dur={dur:.3f}s")
