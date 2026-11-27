import subprocess

ps_script = """
[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voices = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices
foreach ($v in $voices) {
    Write-Host "WinRT Voice: $($v.DisplayName) | $($v.Language) | $($v.Gender) | ID: $($v.Id)"
}
"""

res = subprocess.run(["powershell", "-NoProfile", "-Command", ps_script], capture_output=True, text=True)
print("WinRT Output:\n", res.stdout)
if res.stderr:
    print("WinRT Error:\n", res.stderr)
