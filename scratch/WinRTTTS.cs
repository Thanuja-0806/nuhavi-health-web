using System;
using System.IO;
using System.Threading.Tasks;
using Windows.Media.SpeechSynthesis;
using Windows.Storage.Streams;

public class WinRTTTS
{
    public static async Task SynthesizeAsync(string text, string voiceName, string outputPath)
    {
        using (var synth = new SpeechSynthesizer())
        {
            foreach (var v in SpeechSynthesizer.AllVoices)
            {
                if (v.DisplayName.IndexOf(voiceName, StringComparison.OrdinalIgnoreCase) >= 0)
                {
                    synth.Voice = v;
                    break;
                }
            }

            using (var stream = await synth.SynthesizeTextToStreamAsync(text))
            {
                using (var reader = new DataReader(stream.GetInputStreamAt(0)))
                {
                    await reader.LoadAsync((uint)stream.Size);
                    byte[] bytes = new byte[stream.Size];
                    reader.ReadBytes(bytes);
                    File.WriteAllBytes(outputPath, bytes);
                }
            }
        }
    }
}
