import subprocess
import os

winmd_path = r"C:\Windows\System32\WinMetadata\Windows.winmd"
net_runtime = r"C:\Windows\Microsoft.NET\Framework64\v4.0.30319\System.Runtime.WindowsRuntime.dll"
csc_path = r"C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"

print("WinMD exists:", os.path.exists(winmd_path))
print("Runtime exists:", os.path.exists(net_runtime))

cs_code = """
using System;
using System.IO;
using System.Threading.Tasks;
using Windows.Media.SpeechSynthesis;
using Windows.Storage.Streams;

namespace MyTTS {
    public class Program {
        public static async Task Main(string[] args) {
            string text = args[0];
            string voiceName = args[1];
            string outPath = args[2];

            using (var synth = new SpeechSynthesizer()) {
                foreach (var v in SpeechSynthesizer.AllVoices) {
                    if (v.DisplayName.IndexOf(voiceName, StringComparison.OrdinalIgnoreCase) >= 0) {
                        synth.Voice = v;
                        break;
                    }
                }
                Console.WriteLine("Synthesizing with: " + synth.Voice.DisplayName);
                using (var stream = await synth.SynthesizeTextToStreamAsync(text)) {
                    using (var reader = new DataReader(stream.GetInputStreamAt(0))) {
                        await reader.LoadAsync((uint)stream.Size);
                        byte[] bytes = new byte[stream.Size];
                        reader.ReadBytes(bytes);
                        File.WriteAllBytes(outPath, bytes);
                    }
                }
            }
            Console.WriteLine("Done! Wrote " + outPath);
        }
    }
}
"""

with open("scratch/tts_cli.cs", "w", encoding="utf-8") as f:
    f.write(cs_code)

cmd = [
    csc_path,
    "/target:exe",
    f"/r:{winmd_path}",
    f"/r:{net_runtime}",
    "/r:System.IO.dll",
    "/r:System.Threading.Tasks.dll",
    "/out:scratch/tts_cli.exe",
    "scratch/tts_cli.cs"
]

res = subprocess.run(cmd, capture_output=True, text=True)
print("Compiler Output:\n", res.stdout)
if res.stderr:
    print("Compiler Error:\n", res.stderr)
print("Return code:", res.returncode)

if res.returncode == 0:
    # Test run
    test_run = subprocess.run([
        "scratch/tts_cli.exe",
        "When coronary arteries narrow, blood flow to the heart becomes restricted.",
        "Mark",
        "scratch/test_mark_output.wav"
    ], capture_output=True, text=True)
    print("Test run output:\n", test_run.stdout)
    if test_run.stderr:
        print("Test run error:\n", test_run.stderr)
    print("Test run code:", test_run.returncode)
    if os.path.exists("scratch/test_mark_output.wav"):
        print("Generated file size:", os.path.getsize("scratch/test_mark_output.wav"))
