import re

def check_video_section(fname):
    print(f"=== {fname} ===")
    with open(fname, 'r', encoding='utf-8') as f:
        c = f.read()
    video_matches = re.findall(r'<figure class="nh-video"[\s\S]*?</figure>', c)
    if video_matches:
        for m in video_matches:
            print(m[:300])
            print("...")
    else:
        print("No <figure class='nh-video'> found")
        # search for any video or slot
        slots = re.findall(r'data-slot="[^"]+"', c)
        print("data-slots:", slots)

check_video_section('src/pages/en/how-it-works/index.astro')
check_video_section('src/pages/en/travel-visa/index.astro')
