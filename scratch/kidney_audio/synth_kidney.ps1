Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer

$synth.SetOutputToWaveFile('C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/kidney_audio/s1_raw.wav')
$synth.SpeakSsml([System.IO.File]::ReadAllText('C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/kidney_audio/s1.xml'))

$synth.SetOutputToWaveFile('C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/kidney_audio/s2_raw.wav')
$synth.SpeakSsml([System.IO.File]::ReadAllText('C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/kidney_audio/s2.xml'))

$synth.SetOutputToWaveFile('C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/kidney_audio/s3_raw.wav')
$synth.SpeakSsml([System.IO.File]::ReadAllText('C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/kidney_audio/s3.xml'))

$synth.SetOutputToWaveFile('C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/kidney_audio/s4_raw.wav')
$synth.SpeakSsml([System.IO.File]::ReadAllText('C:/Users/91818/OneDrive/Desktop/nuhavi-health-web/scratch/kidney_audio/s4.xml'))

$synth.Dispose()
Write-Host 'Speech synthesis completed.'
