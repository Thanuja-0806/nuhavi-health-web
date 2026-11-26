$voice = New-Object -ComObject SAPI.SpVoice
$voice.Rate = 0  # Normal natural calm pacing
$voice.Volume = 100

$scenes = @(
    @{
        id = "scene1"
        text = "When a coronary artery becomes narrowed or blocked, the heart muscle does not get enough blood."
    },
    @{
        id = "scene2"
        text = "Angioplasty opens the artery without open surgery. A thin tube, called a catheter, is guided from the wrist or groin up to the heart."
    },
    @{
        id = "scene3"
        text = "A special dye is injected so the doctor can see exactly where the blockage is."
    },
    @{
        id = "scene4"
        text = "A fine wire crosses the blockage. A tiny balloon is then inflated to press the plaque against the artery wall."
    },
    @{
        id = "scene5"
        text = "A small mesh tube called a stent is expanded and left in place to keep the artery open. Most stents release medicine slowly to help prevent re-narrowing."
    },
    @{
        id = "scene6"
        text = "Most patients go home within a day or two. Taking your blood-thinning medicines exactly as prescribed is essential."
    }
)

$outDir = "c:\Users\91818\OneDrive\Desktop\nuhavi-health-web\scratch\angioplasty_audio"
if (!(Test-Path $outDir)) {
    New-Item -ItemType Directory -Path $outDir -Force | Out-Null
}

foreach ($s in $scenes) {
    $outFile = Join-Path $outDir ($s.id + ".wav")
    $stream = New-Object -ComObject SAPI.SpFileStream
    $stream.Open($outFile, 3, $false)  # 3 = SSFMCreateForWrite
    $voice.AudioOutputStream = $stream
    $voice.Speak($s.text)
    $stream.Close()
    Write-Host "Generated: $outFile"
}
