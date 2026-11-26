import os, subprocess, wave

os.makedirs(r"scratch\ivf_audio", exist_ok=True)

sentences = [
    {
        "id": 1,
        "text": "In natural conception, an egg released from the ovary meets sperm in the fallopian tube. IVF carries out this step in a laboratory."
    },
    {
        "id": 2,
        "text": "First, hormone injections help the ovaries develop several eggs. Regular scans track their growth."
    },
    {
        "id": 3,
        "text": "When the eggs are ready, they are collected in a short procedure under sedation, using a thin needle guided by ultrasound."
    },
    {
        "id": 4,
        "text": "In the laboratory, the eggs are combined with sperm. Sometimes a single sperm is injected into each egg, a technique called ICSI."
    }
]

ps_script = """
Add-Type -AssemblyName System.Speech

function SpeakToFile($text, $file) {
    $speak = New-Object System.Speech.Synthesis.SpeechSynthesizer
    $voices = $speak.GetInstalledVoices()
    foreach ($v in $voices) {
        if ($v.VoiceInfo.Name -like "*Zira*") {
            $speak.SelectVoice($v.VoiceInfo.Name)
            break
        }
    }
    $speak.Rate = -2
    $speak.Volume = 100
    $speak.SetOutputToWaveFile($file)
    $speak.Speak($text)
    $speak.SetOutputToNull()
    $speak.Dispose()
}

"""

for s in sentences:
    sid = s["id"]
    stext = s["text"].replace('"', '`"')
    wav_path = os.path.abspath(f"scratch/ivf_audio/scene_{sid}.wav").replace("\\", "\\\\")
    ps_script += f"""
SpeakToFile "{stext}" "{wav_path}"
"""

with open("scratch/synth_ivf_audio.ps1", "w", encoding="utf-8") as f:
    f.write(ps_script)

print("PowerShell script written. Running synthesis...")
res = subprocess.run(["powershell", "-File", "scratch/synth_ivf_audio.ps1"], capture_output=True, text=True)
print("Synthesis result:", res.returncode)

# Measure audio durations
for s in sentences:
    sid = s["id"]
    wav_file = f"scratch/ivf_audio/scene_{sid}.wav"
    with wave.open(wav_file, "rb") as w:
        frames = w.getnframes()
        rate = w.getframerate()
        dur = frames / float(rate)
        s["duration"] = dur
        print(f"Sentence {sid}: {dur:.3f}s ({frames} frames @ {rate}Hz) | {s['text']}")
