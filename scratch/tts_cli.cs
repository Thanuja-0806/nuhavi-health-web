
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
