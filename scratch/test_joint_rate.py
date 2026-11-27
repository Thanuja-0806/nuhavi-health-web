
import subprocess, wave, struct

ps_code = """
Add-Type -AssemblyName "System.Runtime.WindowsRuntime"
[Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime] | Out-Null
[Windows.Storage.Streams.DataReader, Windows.Storage, ContentType = WindowsRuntime] | Out-Null

$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.DisplayName -like "*Zira*" } | Select-Object -First 1
$synth.Voice = $voice

$asTaskMethod = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1
$closedMethod = $asTaskMethod.MakeGenericMethod([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$asStreamMethod = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1

function Synth-SSML($ssml, $outPath) {
    $asyncOp = $synth.SynthesizeSsmlToStreamAsync($ssml)
    $task = $closedMethod.Invoke($null, @($asyncOp))
    $task.Wait()
    $stream = $task.Result
    $netStream = $asStreamMethod.Invoke($null, @($stream))
    $fileStream = [System.IO.File]::Create($outPath)
    $netStream.CopyTo($fileStream)
    $fileStream.Flush()
    $fileStream.Close()
    $netStream.Close()
}

# Rate 0.84 with comfortable phrasing
$s1 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">Healthy joints are covered with smooth cartilage. <break time="220ms"/> In arthritis, <break time="180ms"/> this cartilage wears away and bone rubs on bone, <break time="180ms"/> causing pain and stiffness.</prosody></speak>'

$s2 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In a knee replacement, <break time="180ms"/> the surgeon removes the damaged surfaces of the thigh and shin bones, <break time="200ms"/> and fits smooth metal parts with a plastic spacer in between.</prosody></speak>'

$s3 = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><prosody rate="0.84">In a hip replacement, <break time="180ms"/> the worn ball and socket are replaced with a new socket in the pelvis, <break time="200ms"/> and a ball on a stem fitted into the thigh bone.</prosody></speak>'

Synth-SSML $s1 "scratch/joint_audio/s1_r84.wav"
Synth-SSML $s2 "scratch/joint_audio/s2_r84.wav"
Synth-SSML $s3 "scratch/joint_audio/s3_r84.wav"
Write-Host "Rate 0.84 synthesized."
"""

with open("scratch/synth_joint_r84.ps1", "w", encoding="utf-8") as f:
    f.write(ps_code)

subprocess.run(["powershell", "-ExecutionPolicy", "Bypass", "-File", "scratch/synth_joint_r84.ps1"], check=True)

def trim_wav(in_wav, out_wav, threshold=400):
    with wave.open(in_wav, 'rb') as w:
        nchannels = w.getnchannels()
        sampwidth = w.getsampwidth()
        rate = w.getframerate()
        n = w.getnframes()
        data = w.readframes(n)
        samples = struct.unpack(f"<{n*nchannels}h", data)
        win = int(rate * 0.01) * nchannels
        start_idx = 0
        end_idx = len(samples)
        for i in range(0, len(samples) - win, win):
            if (sum(s*s for s in samples[i:i+win]) / win) ** 0.5 > threshold:
                start_idx = max(0, i - int(rate * 0.03) * nchannels)
                break
        for i in range(len(samples) - win, 0, -win):
            if (sum(s*s for s in samples[i:i+win]) / win) ** 0.5 > threshold:
                end_idx = min(len(samples), i + win + int(rate * 0.05) * nchannels)
                break
        trimmed_samples = samples[start_idx:end_idx]
        trimmed_data = struct.pack(f"<{len(trimmed_samples)}h", *trimmed_samples)
    with wave.open(out_wav, 'wb') as out_w:
        out_w.setnchannels(nchannels)
        out_w.setsampwidth(sampwidth)
        out_w.setframerate(rate)
        out_w.writeframes(trimmed_data)
    dur = len(trimmed_samples) / float(rate * nchannels)
    return dur

for i in [1, 2, 3]:
    dur = trim_wav(f"scratch/joint_audio/s{i}_r84.wav", f"scratch/joint_audio/s{i}_r84_trimmed.wav")
    print(f"Scene {i} (rate 0.84) duration: {dur:.3f}s")
