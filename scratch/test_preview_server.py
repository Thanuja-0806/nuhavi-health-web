import http.server
import socketserver
import threading
import urllib.request
import os, sys

PORT = 54321
DIRECTORY = "dist"

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

server = socketserver.TCPServer(("127.0.0.1", PORT), Handler)
t = threading.Thread(target=server.serve_forever)
t.daemon = True
t.start()
print(f"Static test server started on http://127.0.0.1:{PORT}")

try:
    base = f"http://127.0.0.1:{PORT}"
    
    # 1. Videos page
    with urllib.request.urlopen(f"{base}/en/videos/index.html") as r:
        html_videos = r.read().decode("utf-8")
        print(f"[PASS] /en/videos/index.html returned HTTP {r.getcode()} ({len(html_videos):,} bytes)")
        assert "How Chemotherapy and Radiation Therapy Work" in html_videos, "Title missing"
        assert "nuhavi-oncology-chemotherapy-radiation-therapy.mp4" in html_videos, "Video src missing"
        assert "poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg" in html_videos, "Poster src missing"
        assert "nuhavi-oncology-chemotherapy-radiation-therapy.vtt" in html_videos, "VTT missing"
        assert "Available to watch" in html_videos, "Badge missing"
        print("  -> All DOM elements on Videos page verified successfully!")

    # 2. Chemotherapy article
    with urllib.request.urlopen(f"{base}/en/knowledge-centre/oncology/chemotherapy-what-should-patients-expect/index.html") as r:
        html_chemo = r.read().decode("utf-8")
        print(f"[PASS] Chemotherapy article returned HTTP {r.getcode()} ({len(html_chemo):,} bytes)")
        assert "How Chemotherapy and Radiation Therapy Work" in html_chemo, "Video title in article missing"
        assert "nuhavi-oncology-chemotherapy-radiation-therapy.mp4" in html_chemo, "Video src in article missing"
        assert "Video Guide" in html_chemo, "TOC link missing"
        print("  -> Video Explainer in Chemotherapy article verified successfully!")

    # 3. Radiation article
    with urllib.request.urlopen(f"{base}/en/knowledge-centre/oncology/radiation-therapy-explained/index.html") as r:
        html_rad = r.read().decode("utf-8")
        print(f"[PASS] Radiation article returned HTTP {r.getcode()} ({len(html_rad):,} bytes)")
        assert "How Chemotherapy and Radiation Therapy Work" in html_rad, "Video title in article missing"
        assert "nuhavi-oncology-chemotherapy-radiation-therapy.mp4" in html_rad, "Video src in article missing"
        assert "Video Guide" in html_rad, "TOC link missing"
        print("  -> Video Explainer in Radiation article verified successfully!")

    # 4. Media headers and byte check
    with urllib.request.urlopen(f"{base}/videos/nuhavi-oncology-chemotherapy-radiation-therapy.mp4") as r:
        content_len = int(r.headers.get("Content-Length", 0))
        print(f"[PASS] Video MP4 served with HTTP {r.getcode()}, Content-Length: {content_len:,} bytes")
        assert content_len == 9873638, f"Wrong MP4 size: {content_len}"

    with urllib.request.urlopen(f"{base}/videos/poster-nuhavi-oncology-chemotherapy-radiation-therapy.jpg") as r:
        content_len = int(r.headers.get("Content-Length", 0))
        print(f"[PASS] Poster JPG served with HTTP {r.getcode()}, Content-Length: {content_len:,} bytes")
        assert content_len > 50000, f"Wrong poster size: {content_len}"

    with urllib.request.urlopen(f"{base}/videos/nuhavi-oncology-chemotherapy-radiation-therapy.vtt") as r:
        vtt_text = r.read().decode("utf-8")
        print(f"[PASS] Subtitles VTT served with HTTP {r.getcode()} ({len(vtt_text)} bytes)")
        assert "WEBVTT" in vtt_text, "Invalid VTT"

    print("\nALL PREVIEW SERVER INTEGRATION TESTS PASSED 100%!")

finally:
    server.shutdown()
    server.server_close()
    print("Static test server stopped.")
