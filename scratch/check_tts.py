import subprocess
import os

print("Checking Windows OneCore / SAPI voices...")
ps_script = """
Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
foreach ($v in $synth.GetInstalledVoices()) {
    Write-Host "$($v.VoiceInfo.Name) | $($v.VoiceInfo.Culture) | $($v.VoiceInfo.Gender)"
}
"""
res = subprocess.run(["powershell", "-NoProfile", "-Command", ps_script], capture_output=True, text=True)
print("SAPI Voices:\n", res.stdout)

# Check Windows Registry for OneCore / Natural Voices
ps_onecore = """
Get-ItemProperty "HKLM:\\SOFTWARE\\Microsoft\\Speech_OneCore\\Voices\\Tokens\\*" | Select-Object -Property PSChildName, Lang, Gender
"""
res_oc = subprocess.run(["powershell", "-NoProfile", "-Command", ps_onecore], capture_output=True, text=True)
print("OneCore Voices:\n", res_oc.stdout)

# Check if edge-tts or pyttsx3 or similar are installed
for pkg in ["edge_tts", "pyttsx3", "gtts"]:
    try:
        __import__(pkg)
        print(f"Package {pkg}: INSTALLED")
    except ImportError:
        print(f"Package {pkg}: NOT INSTALLED")
