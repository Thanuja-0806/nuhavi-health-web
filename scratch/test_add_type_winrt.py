import subprocess

ps_script = """
$source = @"
using System;
using System.IO;
using System.Threading.Tasks;
using Windows.Media.SpeechSynthesis;
using Windows.Storage.Streams;

public class VoiceGen {
    public static void Speak(string text, string voiceSubstr, string outPath) {
        var synth = new SpeechSynthesizer();
        foreach (var v in SpeechSynthesizer.AllVoices) {
            if (v.DisplayName.IndexOf(voiceSubstr, StringComparison.OrdinalIgnoreCase) >= 0) {
                synth.Voice = v;
                break;
            }
        }
        var op = synth.SynthesizeTextToStreamAsync(text);
        var task = WindowsRuntimeSystemExtensions.AsTask(op);
        task.Wait();
        var stream = task.Result;
        
        var netStream = WindowsRuntimeStreamExtensions.AsStreamForRead(stream);
        using (var fs = File.Create(outPath)) {
            netStream.CopyTo(fs);
        }
    }
}
"@

Add-Type -TypeDefinition $source -ReferencedAssemblies "System.Runtime.WindowsRuntime", "Windows.Media", "Windows.Storage"
[VoiceGen]::Speak("When coronary arteries narrow, blood flow to the heart becomes restricted.", "Mark", "scratch/test_mark.wav")
Write-Host "Success! Created scratch/test_mark.wav"
"""

res = subprocess.run(["powershell", "-NoProfile", "-Command", ps_script], capture_output=True, text=True)
print("Output:\n", res.stdout)
if res.stderr:
    print("Error:\n", res.stderr)
