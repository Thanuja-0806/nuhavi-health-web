import os, re

print("=== VERIFYING DIST OUTPUTS ===")

# 1. Videos page
videos_html = "dist/en/videos/index.html"
with open(videos_html, "r", encoding="utf-8") as f:
    v_content = f.read()

has_video_file = "nuhavi-oncology-chemotherapy-radiation-therapy.mp4" in v_content
has_poster_file = "poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg" in v_content
has_vtt_file = "nuhavi-oncology-chemotherapy-radiation-therapy.vtt" in v_content
has_title = "How Chemotherapy and Radiation Therapy Work" in v_content
has_produced_badge = "Available to watch" in v_content

print("--- Videos Page (/en/videos/) ---")
print(f"  Video MP4 referenced: {has_video_file}")
print(f"  Poster JPG referenced: {has_poster_file}")
print(f"  VTT Captions referenced: {has_vtt_file}")
print(f"  Title present: {has_title}")
print(f"  Available to watch badge: {has_produced_badge}")

# 2. Knowledge Centre Chemotherapy Article
chemo_art_html = "dist/en/knowledge-centre/oncology/chemotherapy-what-should-patients-expect/index.html"
with open(chemo_art_html, "r", encoding="utf-8") as f:
    c_content = f.read()

print("\n--- Knowledge Centre Chemotherapy Article ---")
print(f"  Video tag present: {'<video' in c_content}")
print(f"  Video src present: {'nuhavi-oncology-chemotherapy-radiation-therapy.mp4' in c_content}")
print(f"  Video Guide in TOC: {'Video Guide' in c_content}")

# 3. Knowledge Centre Radiation Article
rad_art_html = "dist/en/knowledge-centre/oncology/radiation-therapy-explained/index.html"
with open(rad_art_html, "r", encoding="utf-8") as f:
    r_content = f.read()

print("\n--- Knowledge Centre Radiation Article ---")
print(f"  Video tag present: {'<video' in r_content}")
print(f"  Video src present: {'nuhavi-oncology-chemotherapy-radiation-therapy.mp4' in r_content}")
print(f"  Video Guide in TOC: {'Video Guide' in r_content}")

# 4. Check files in public/videos
print("\n--- Public Video Files ---")
for fn in [
    "public/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4",
    "public/videos/poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg",
    "public/videos/nuhavi-oncology-chemotherapy-radiation-therapy.vtt",
    "nuhavi-oncology-chemotherapy-radiation-therapy.mp4"
]:
    exists = os.path.exists(fn)
    sz = os.path.getsize(fn) if exists else 0
    print(f"  {fn}: exists={exists}, size={sz:,} bytes")
