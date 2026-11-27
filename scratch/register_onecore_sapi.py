import subprocess

ps_script = """
$oneCorePath = "HKLM:\\SOFTWARE\\Microsoft\\Speech_OneCore\\Voices\\Tokens"
$userSapiPath = "HKCU:\\Software\\Microsoft\\Speech\\Voices\\Tokens"

if (-not (Test-Path $userSapiPath)) {
    New-Item -Path $userSapiPath -Force | Out-Null
}

$tokens = Get-ChildItem -Path $oneCorePath
foreach ($t in $tokens) {
    $dest = "$userSapiPath\\$($t.PSChildName)"
    Write-Host "Copying $($t.PSChildName) to HKCU..."
    Copy-Item -Path $t.PSPath -Destination $dest -Recurse -Force
}

Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
Write-Host "`nInstalled Voices after registering:"
foreach ($v in $synth.GetInstalledVoices()) {
    Write-Host "$($v.VoiceInfo.Name) | $($v.VoiceInfo.Culture) | $($v.VoiceInfo.Gender)"
}
"""

res = subprocess.run(["powershell", "-NoProfile", "-Command", ps_script], capture_output=True, text=True)
print("Output:\n", res.stdout)
if res.stderr:
    print("Error:\n", res.stderr)
