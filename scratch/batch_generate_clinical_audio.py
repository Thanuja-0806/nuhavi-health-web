import os
import re
import asyncio
import edge_tts

# 10 Non-English languages and their verified female neural voices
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

ALL_17_TOPICS = [
    'cabg',
    'angioplasty-stenting',
    'car-t-cell-therapy',
    'chemo-radiation',
    'deep-brain-stimulation',
    'knee-hip-replacement',
    'mis-spine',
    'ivf-embryo-transfer',
    'bone-marrow-transplant',
    'kidney-transplant',
    'liver-transplant',
    'weight-loss-surgery',
    'hair-transplant',
    'dental-implants',
    'cosmetic-surgery',
    'laparoscopic-surgery',
    'ayush-wellness'
]

AUDIO_ROOT = os.path.join(os.getcwd(), 'public', 'audio')
SUBTITLES_ROOT = os.path.join(os.getcwd(), 'public', 'subtitles')
os.makedirs(AUDIO_ROOT, exist_ok=True)

def parse_vtt(vtt_path):
    if not os.path.exists(vtt_path):
        return []
    with open(vtt_path, 'r', encoding='utf-8') as f:
        text = f.read()
    
    lines = text.replace('\r\n', '\n').replace('\r', '\n').split('\n')
    cues = []
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if '-->' in line:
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

async def synthesize_one(semaphore, topic, lang, voice, lang_name):
    vtt_file = os.path.join(SUBTITLES_ROOT, topic, f'{lang}.vtt')
    topic_audio_dir = os.path.join(AUDIO_ROOT, topic)
    os.makedirs(topic_audio_dir, exist_ok=True)
    out_mp3 = os.path.join(topic_audio_dir, f'{lang}.mp3')

    # Reuse if already exists and valid (> 1000 bytes)
    if os.path.exists(out_mp3) and os.path.getsize(out_mp3) > 1000:
        return {'topic': topic, 'lang': lang, 'status': 'ALREADY_EXISTS', 'file': out_mp3, 'size': os.path.getsize(out_mp3)}

    # Check CABG test cache if applicable
    if topic == 'cabg':
        cabg_test_file = os.path.join(os.getcwd(), 'scratch', 'test_edge_tts_cabg', f'cabg_test_{lang}.mp3')
        if os.path.exists(cabg_test_file) and os.path.getsize(cabg_test_file) > 1000:
            import shutil
            shutil.copyfile(cabg_test_file, out_mp3)
            return {'topic': topic, 'lang': lang, 'status': 'COPIED_FROM_TEST', 'file': out_mp3, 'size': os.path.getsize(out_mp3)}

    cues = parse_vtt(vtt_file)
    if not cues:
        return {'topic': topic, 'lang': lang, 'status': 'FAILED', 'reason': f'No text cues in {vtt_file}'}

    full_text = ' '.join(cues)

    async with semaphore:
        for attempt in range(1, 4):
            try:
                comm = edge_tts.Communicate(full_text, voice)
                await comm.save(out_mp3)
                if os.path.exists(out_mp3) and os.path.getsize(out_mp3) > 1000:
                    return {
                        'topic': topic,
                        'lang': lang,
                        'voice': voice,
                        'status': 'SUCCESS',
                        'file': out_mp3,
                        'size': os.path.getsize(out_mp3)
                    }
                else:
                    raise Exception('File produced was empty or too small')
            except Exception as e:
                if attempt == 3:
                    return {'topic': topic, 'lang': lang, 'voice': voice, 'status': 'FAILED', 'reason': str(e)}
                await asyncio.sleep(1.5 * attempt)

async def main():
    print(f'Starting batch narration synthesis for 17 topics x 10 languages = 170 tracks...')
    print(f'Output Root: {AUDIO_ROOT}\n')

    # Semaphore to run up to 4 concurrent requests safely without rate limiting
    semaphore = asyncio.Semaphore(4)

    tasks = []
    for topic in ALL_17_TOPICS:
        for lang, (voice, lang_name) in VOICE_MAP.items():
            tasks.append(synthesize_one(semaphore, topic, lang, voice, lang_name))

    results = await asyncio.gather(*tasks)

    # Summarize
    success_count = sum(1 for r in results if r['status'] in ('SUCCESS', 'ALREADY_EXISTS', 'COPIED_FROM_TEST'))
    failed = [r for r in results if r['status'] == 'FAILED']

    print('\n================ BATCH SYNTHESIS SUMMARY ================')
    print(f'Total Requested: {len(results)}')
    print(f'Successful: {success_count}')
    print(f'Failed: {len(failed)}')

    if failed:
        print('\nFailed Tracks:')
        for f in failed:
            print(f' - [{f["topic"]}] {f["lang"]}: {f.get("reason")}')
    else:
        print('\nALL 170 NARRATION AUDIO TRACKS GENERATED AND READY!')

    # Print a breakdown per topic
    print('\nBreakdown by Topic:')
    for topic in ALL_17_TOPICS:
        topic_results = [r for r in results if r['topic'] == topic]
        topic_ok = sum(1 for r in topic_results if r['status'] in ('SUCCESS', 'ALREADY_EXISTS', 'COPIED_FROM_TEST'))
        print(f'  • {topic:25s}: {topic_ok}/10 languages complete')

if __name__ == '__main__':
    asyncio.run(main())
