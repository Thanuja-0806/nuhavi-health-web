import subprocess, time, urllib.request, sys

print("Starting preview server...")
proc = subprocess.Popen("npx astro preview --port 4321", shell=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
time.sleep(3)

urls = [
    "http://localhost:4321/en/videos/",
    "http://localhost:4321/en/knowledge-centre/ivf/what-is-ivf-and-how-does-it-work/",
    "http://localhost:4321/videos/nuhavi-ivf-treatment.mp4",
    "http://localhost:4321/videos/poster-nuhavi-ivf-treatment.jpg",
    "http://localhost:4321/videos/nuhavi-ivf-treatment.vtt"
]

all_ok = True
for u in urls:
    try:
        req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=5) as resp:
            code = resp.getcode()
            clen = resp.headers.get('Content-Length', 'chunked')
            ctype = resp.headers.get('Content-Type', 'unknown')
            print(f"HTTP {code} | {clen} bytes | {ctype} | {u}")
    except Exception as e:
        print(f"FAILED {u}: {e}")
        all_ok = False

proc.terminate()
try:
    proc.wait(timeout=2)
except:
    proc.kill()

if not all_ok:
    sys.exit(1)
print("ALL URLS RETURNED 200 OK!")
