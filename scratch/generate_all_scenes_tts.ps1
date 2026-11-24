$scenes = @(
    @{
        id = 1
        text = "Your heart is a muscle, and like every muscle it needs a steady supply of blood. That blood flows through small vessels called coronary arteries."
    },
    @{
        id = 2
        text = "Over time, fatty plaque can build up inside these arteries, narrowing them. Less blood reaches the heart, which can cause chest pain, breathlessness or a heart attack."
    },
    @{
        id = 3
        text = "When several arteries are badly blocked, doctors may recommend bypass surgery. Just like a road bypass lets traffic avoid a jam, a surgical bypass lets blood flow around a blockage."
    },
    @{
        id = 4
        text = "The surgeon uses a healthy blood vessel called a graft, usually taken from inside the chest wall, the leg or the forearm."
    },
    @{
        id = 5
        text = "One end of the graft is attached above the blockage and the other end below it. Blood now has a new path to reach the heart muscle."
    },
    @{
        id = 6
        text = "Most patients spend a few days in hospital and recover over two to three months. Medicines, cardiac rehabilitation and healthy habits help keep the new grafts open for years. Talk to your heart specialist about whether bypass surgery is right for you."
    }
)

foreach ($sc in $scenes) {
    $outPath = "$PSScriptRoot\scene$($sc.id)_audio.wav"
    $voice = New-Object -ComObject SAPI.SpVoice
    $stream = New-Object -ComObject SAPI.SpFileStream
    $stream.Open($outPath, 3, $false)
    $voice.AudioOutputStream = $stream
    # Set speech rate slightly slower for clear, calm medical pacing
    $voice.Rate = -1
    $voice.Speak($sc.text)
    $stream.Close()
    $len = (Get-Item $outPath).Length
    Write-Host "Generated Scene $($sc.id) Audio: $outPath ($len bytes)"
}
