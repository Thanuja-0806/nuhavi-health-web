import zipfile
import re
import os

zip_path = 'scratch/nuhavivideos/nuhavivideos/Nuhavi-Bariatric-YouTube-captions-11-languages.zip'
out_dir = 'public/subtitles/weight-loss-surgery'
os.makedirs(out_dir, exist_ok=True)

lang_map = {
    'Arabic': 'ar',
    'Bengali': 'bn',
    'English': 'en',
    'Spanish': 'es',
    'French': 'fr',
    'Hindi': 'hi',
    'Portuguese': 'pt',
    'Russian': 'ru',
    'Somali': 'so',
    'Swahili': 'sw',
    'Uzbek': 'uz'
}

def srt_to_vtt(srt_content):
    # normalize newlines
    text = srt_content.replace('\r\n', '\n').replace('\r', '\n')
    # strip BOM
    if text.startswith('\ufeff'):
        text = text[1:]
    # replace timestamp commas with dots: 00:00:01,234 -> 00:00:01.234
    text = re.sub(r'(\d{2}:\d{2}:\d{2}),(\d{3})', r'\1.\2', text)
    return "WEBVTT\n\n" + text.strip() + "\n"

with zipfile.ZipFile(zip_path, 'r') as zf:
    for filename in zf.namelist():
        content = zf.read(filename).decode('utf-8', errors='replace')
        matched_lang = None
        for lang_name, code in lang_map.items():
            if lang_name.lower() in filename.lower():
                matched_lang = code
                break
        if matched_lang:
            vtt = srt_to_vtt(content)
            out_file = os.path.join(out_dir, f"{matched_lang}.vtt")
            with open(out_file, 'w', encoding='utf-8') as f:
                f.write(vtt)
            print(f"Written: {out_file} for {matched_lang}")

print("Weight loss subtitles extraction complete!")
