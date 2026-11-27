import os

files_to_check = [
    r"dist\en\videos\index.html",
    r"dist\en\knowledge-centre\ivf\what-is-ivf-and-how-does-it-work\index.html"
]

for f in files_to_check:
    if os.path.exists(f):
        with open(f, 'r', encoding='utf-8') as handle:
            content = handle.read()
            has_video = "nuhavi-ivf-treatment.mp4" in content
            has_poster = "poster-nuhavi-ivf-treatment.jpg" in content
            has_vtt = "nuhavi-ivf-treatment.vtt" in content
            has_title = "How IVF and Embryo Transfer Work" in content
            print(f"File: {f}")
            print(f"  has_video: {has_video}")
            print(f"  has_poster: {has_poster}")
            print(f"  has_vtt: {has_vtt}")
            print(f"  has_title: {has_title}")
    else:
        print(f"File NOT found: {f}")
