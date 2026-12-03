import os
import re
import asyncio
import edge_tts

# Selected female neural voices for each of the 10 languages
VOICE_MAP = {
    'hi': ('hi-IN-SwaraNeural', 'Hindi'),
    'bn': ('bn-IN-TanishaaNeural', 'Bengali'),
    'ar': ('ar-SA-ZariyahNeural', 'Arabic'),
    'fr': ('fr-FR-DeniseNeural', 'French'),
    'es': ('es-ES-ElviraNeural', 'Spanish'),
    'pt': ('pt-BR-FranciscaNeural', 'Portuguese'),
    'ru': ('ru-RU-SvetlanaNeural', 'Russian'),
    'sw': ('sw-KE-ZuriNeural', 'Kiswahili'),
    'uz': ('uz-UZ-MadinaNeural', 'Uzbek'),
    'so': ('so-SO-UbaxNeural', 'Somali')
}

OUT_DIR = os.path.join(os.getcwd(), 'scratch', 'test_edge_tts_cabg')
os.makedirs(OUT_DIR, exist_ok=True)

def parse_vtt(vtt_path):
    with open(vtt_path, 'r', encoding='utf-8') as f:
        text = f.read()
    
    # Strip headers
    lines = text.replace('\r\n', '\n').replace('\r', '\n').split('\n')
    cues = []
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if '-->' in line:
            parts = line.split('-->')
            cue_lines = []
            i += 1
            while i < len(lines) and lines[i].strip() != '':
                clean_line = re.sub(r'<[^>]+>', '', lines[i].strip())
                if clean_line:
                    cue_lines.append(clean_line)
                i += 1
            if cue_lines:
                cues.append(' '.join(cue_lines))
        i += 1
    return cues

async def synthesize_lang(lang_code, voice_name, lang_name):
    vtt_path = os.path.join(os.getcwd(), 'public', 'subtitles', 'cabg', f'{lang_code}.vtt')
    out_mp3 = os.path.join(OUT_DIR, f'cabg_test_{lang_code}.mp3')
    
    if not os.path.exists(vtt_path):
        return {'lang': lang_code, 'name': lang_name, 'status': 'FAILED', 'reason': f'VTT file not found: {vtt_path}'}
    
    cues = parse_vtt(vtt_path)
    full_text = ' '.join(cues)
    
    if not full_text.strip():
        return {'lang': lang_code, 'name': lang_name, 'status': 'FAILED', 'reason': 'VTT contains no text'}
    
    try:
        communicate = edge_tts.Communicate(full_text, voice_name)
        await communicate.save(out_mp3)
        file_size = os.path.getsize(out_mp3)
        return {
            'lang': lang_code,
            'name': lang_name,
            'voice': voice_name,
            'status': 'SUCCESS',
            'file': out_mp3,
            'size': file_size,
            'text_len': len(full_text),
            'sample_text': full_text[:90] + '...'
        }
    except Exception as e:
        return {
            'lang': lang_code,
            'name': lang_name,
            'voice': voice_name,
            'status': 'FAILED',
            'reason': str(e)
        }

async def main():
    print(f'Starting edge-tts synthesis test across all 10 languages for CABG clinical video...')
    print(f'Destination directory: {OUT_DIR}\n')
    
    results = []
    for lang_code, (voice_name, lang_name) in VOICE_MAP.items():
        print(f'Synthesizing [{lang_code.upper()}] {lang_name} using voice "{voice_name}"...')
        res = await synthesize_lang(lang_code, voice_name, lang_name)
        results.append(res)
        if res['status'] == 'SUCCESS':
            print(f'  --> SUCCESS! Generated {res["size"]:,} bytes -> {res["file"]}')
        else:
            print(f'  --> FAILED: {res.get("reason")}')
    
    print('\n================ TEST SUMMARY ================')
    success_count = sum(1 for r in results if r['status'] == 'SUCCESS')
    print(f'Total: {len(results)} | Success: {success_count} | Failed: {len(results) - success_count}\n')
    for r in results:
        status_symbol = '[PASS]' if r['status'] == 'SUCCESS' else '[FAIL]'
        print(f'{status_symbol} {r["lang"].upper()} ({r["name"]}): {r.get("voice", "N/A")} | Status: {r["status"]}')
        if r['status'] == 'SUCCESS':
            print(f'       File: {r["file"]} ({r["size"]:,} bytes)')
        else:
            print(f'       Error: {r.get("reason")}')

if __name__ == '__main__':
    asyncio.run(main())
