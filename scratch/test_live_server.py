import urllib.request
import urllib.error

base_url = "http://localhost:4322"

def test_url(path, desc):
    url = base_url + path
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req) as resp:
            code = resp.getcode()
            length = resp.headers.get("Content-Length")
            ctype = resp.headers.get("Content-Type")
            print(f"[OK] {desc} ({path}): HTTP {code}, Content-Type: {ctype}, Size: {length}")
            return resp.read()
    except Exception as e:
        print(f"[FAIL] {desc} ({path}): {e}")
        return None

# 1. Test HTML Pages
print("=== TESTING HTML PAGES ===")
videos_html = test_url("/en/videos/", "Videos Page").decode("utf-8")
chemo_art_html = test_url("/en/knowledge-centre/oncology/chemotherapy-what-should-patients-expect/", "Chemotherapy Article Page").decode("utf-8")
rad_art_html = test_url("/en/knowledge-centre/oncology/radiation-therapy-explained/", "Radiation Therapy Article Page").decode("utf-8")

# 2. Test Media Assets
print("\n=== TESTING MEDIA ASSETS ===")
mp4_data = test_url("/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4", "Chemo & Radiation MP4")
poster_data = test_url("/videos/poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg", "Chemo & Radiation Poster JPG")
vtt_data = test_url("/videos/nuhavi-oncology-chemotherapy-radiation-therapy.vtt", "Chemo & Radiation VTT Captions")

# 3. Test HTTP Range Request (Video Streaming Simulation)
print("\n=== TESTING HTTP RANGE REQUEST (VIDEO STREAMING) ===")
req_range = urllib.request.Request(
    base_url + "/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4",
    headers={"Range": "bytes=0-1024", "User-Agent": "Mozilla/5.0"}
)
try:
    with urllib.request.urlopen(req_range) as resp:
        print(f"[OK] Range Request: HTTP {resp.getcode()}, Content-Range: {resp.headers.get('Content-Range')}, Bytes: {len(resp.read())}")
except Exception as e:
    print(f"[FAIL] Range Request: {e}")

# 4. Verify DOM Contents
print("\n=== VERIFYING DOM CONTENTS ON VIDEOS PAGE ===")
print("  Contains 'How Chemotherapy and Radiation Therapy Work':", "How Chemotherapy and Radiation Therapy Work" in videos_html)
print("  Contains card-video-element for script-04:", 'id="card-player-script-04"' in videos_html)
print("  Contains poster path:", 'poster="/videos/poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg"' in videos_html)
print("  Contains video source:", 'src="/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4"' in videos_html)
print("  Contains captions track:", 'src="/videos/nuhavi-oncology-chemotherapy-radiation-therapy.vtt"' in videos_html)
print("  Contains 'Available to watch' badge:", 'Available to watch' in videos_html)

print("\n=== VERIFYING DOM CONTENTS ON CHEMOTHERAPY ARTICLE ===")
print("  Contains 'How Chemotherapy and Radiation Therapy Work':", "How Chemotherapy and Radiation Therapy Work" in chemo_art_html)
print("  Contains explainer-video-element:", 'class="explainer-video-element"' in chemo_art_html)
print("  Contains video source in article:", '/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4' in chemo_art_html)
print("  Contains Video Guide link in TOC:", 'href="#video-explainer"' in chemo_art_html)

print("\n=== VERIFYING DOM CONTENTS ON RADIATION ARTICLE ===")
print("  Contains 'How Chemotherapy and Radiation Therapy Work':", "How Chemotherapy and Radiation Therapy Work" in rad_art_html)
print("  Contains explainer-video-element:", 'class="explainer-video-element"' in rad_art_html)
print("  Contains video source in article:", '/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4' in rad_art_html)
print("  Contains Video Guide link in TOC:", 'href="#video-explainer"' in rad_art_html)
