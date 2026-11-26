import http.server
import socketserver
import threading
import urllib.request
import os, sys

PORT = 4329
DIRECTORY = "dist"

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)
    def log_message(self, format, *args):
        pass

httpd = socketserver.TCPServer(("", PORT), Handler)
t = threading.Thread(target=httpd.serve_forever)
t.daemon = True
t.start()

urls = [
    f"http://localhost:{PORT}/en/videos/",
    f"http://localhost:{PORT}/en/knowledge-centre/kidney-transplant/when-does-a-patient-need-a-kidney-transplant/",
    f"http://localhost:{PORT}/en/knowledge-centre/kidney-transplant/kidney-transplant-procedure-explained/",
    f"http://localhost:{PORT}/en/knowledge-centre/kidney-transplant/what-happens-during-kidney-transplant-surgery/",
    f"http://localhost:{PORT}/videos/nuhavi-kidney-transplant.mp4",
    f"http://localhost:{PORT}/videos/poster-nuhavi-kidney-transplant.jpg",
    f"http://localhost:{PORT}/videos/nuhavi-kidney-transplant.vtt"
]

all_passed = True
for url in urls:
    req = urllib.request.Request(url, method='HEAD')
    try:
        resp = urllib.request.urlopen(req, timeout=5)
        print(f"[HTTP {resp.status}] OK: {url} (Content-Type: {resp.headers.get('Content-Type')}, Content-Length: {resp.headers.get('Content-Length')})")
    except Exception as e:
        print(f"[ERROR] Failed {url}: {e}")
        all_passed = False

httpd.shutdown()
if not all_passed:
    sys.exit(1)
print("\nALL HTTP 200 CHECKS PASSED PERFECTLY!")
