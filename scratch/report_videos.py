import os

videos_dir = 'public/videos'
videos = [f for f in os.listdir(videos_dir) if f.endswith('.mp4')]

print(f"Total MP4 videos found: {len(videos)}")
print(f"{'Filename':<18} | {'Format':<6} | {'Size (MB)':<10} | {'Category':<15} | {'Language'}")
print("-" * 70)

categories = {
    'hiw': ('How It Works', 'How It Works page (/en/how-it-works/)'),
    'travel': ('Travel, Visa & Stay', 'Travel & Visa page (/en/travel-visa/)')
}

langs = {
    'en': 'English',
    'hi': 'Hindi (हिन्दी)',
    'ar': 'Arabic (العربية)',
    'bn': 'Bangla (বাংলা)',
    'fr': 'French (Français)',
    'es': 'Spanish (Español)',
    'pt': 'Portuguese (Português)',
    'ru': 'Russian (Русский)',
    'sw': 'Swahili (Kiswahili)',
    'uz': 'Uzbek (Oʻzbekcha)',
    'so': 'Somali (Soomaali)'
}

for v in sorted(videos):
    full_p = os.path.join(videos_dir, v)
    sz = os.path.getsize(full_p) / (1024 * 1024)
    prefix, lang = v.split('-')
    lang = lang.replace('.mp4', '')
    cat_name, target_page = categories.get(prefix, ('Unknown', 'Unknown'))
    lang_name = langs.get(lang, lang)
    print(f"{v:<18} | MP4    | {sz:<10.2f} | {cat_name:<15} | {lang_name}")
