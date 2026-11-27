$voice = New-Object -ComObject SAPI.SpVoice
$voices = $voice.GetVoices()
Write-Host "Found $($voices.Count) voices:"
for ($i = 0; $i -lt $voices.Count; $i++) {
    Write-Host "  $($voices.Item($i).GetDescription())"
}

# Test speaking to wav file via SAPI.SpFileStream
$stream = New-Object -ComObject SAPI.SpFileStream
$stream.Open("$PSScriptRoot\test_sapi.wav", 3, $false)
$voice.AudioOutputStream = $stream
$voice.Speak("Your heart is a muscle, and like every muscle it needs a steady supply of blood.")
$stream.Close()

Write-Host "WAV file created successfully! Size:" (Get-Item "$PSScriptRoot\test_sapi.wav").Length
