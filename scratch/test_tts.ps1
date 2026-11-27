Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$synth.SetOutputToWaveFile("$PSScriptRoot\test_tts.wav")
$synth.Speak("Your heart is a muscle, and like every muscle it needs a steady supply of blood.")
$synth.Dispose()
Write-Host "TTS Generated:" (Get-Item "$PSScriptRoot\test_tts.wav").Length
