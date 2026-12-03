import subprocess
import os
import time
import urllib.request

env = os.environ.copy()
env['ASTRO_TELEMETRY_DISABLED'] = '1'

print("Starting astro preview server...")
proc = subprocess.Popen(
    ['npx.cmd', 'astro', 'preview', '--port', '4321'],
    env=env,
    stdout=subprocess.PIPE,
    stderr=subprocess.PIPE,
    text=True
)

time.sleep(3)

try:
    # 1. Probe Homepage
    home_url = 'http://localhost:4321/en/'
    req = urllib.request.urlopen(home_url, timeout=5)
    html = req.read().decode('utf-8')
    print(f"GET {home_url} -> Status: {req.status}")

    # Check for cropped logo in HTML
    has_desktop_logo = '/images/brand/nuhavi-health-logo-cropped.png' in html
    has_mobile_logo = 'mobile-brand-logo-img' in html
    print(f"Has cropped logo in HTML: {has_desktop_logo}")
    print(f"Has mobile brand logo img: {has_mobile_logo}")

    # 2. Probe Cropped Logo image directly
    logo_url = 'http://localhost:4321/images/brand/nuhavi-health-logo-cropped.png'
    logo_req = urllib.request.urlopen(logo_url, timeout=5)
    logo_data = logo_req.read()
    print(f"GET {logo_url} -> Status: {logo_req.status}, Length: {len(logo_data)} bytes, Content-Type: {logo_req.headers.get('Content-Type')}")

    # 3. Probe Favicon
    fav_url = 'http://localhost:4321/favicon-32x32.png'
    fav_req = urllib.request.urlopen(fav_url, timeout=5)
    fav_data = fav_req.read()
    print(f"GET {fav_url} -> Status: {fav_req.status}, Length: {len(fav_data)} bytes")

    # 4. Probe Videos page
    videos_url = 'http://localhost:4321/en/videos/'
    v_req = urllib.request.urlopen(videos_url, timeout=5)
    v_html = v_req.read().decode('utf-8')
    print(f"GET {videos_url} -> Status: {v_req.status}, Has logo: {'/images/brand/nuhavi-health-logo-cropped.png' in v_html}")

    # 5. Probe Knowledge Centre article
    kc_url = 'http://localhost:4321/en/knowledge-centre/cardiology/heart-bypass-surgery-cabg-how-does-it-work/'
    kc_req = urllib.request.urlopen(kc_url, timeout=5)
    kc_html = kc_req.read().decode('utf-8')
    print(f"GET {kc_url} -> Status: {kc_req.status}, Has logo: {'/images/brand/nuhavi-health-logo-cropped.png' in kc_html}")

    print("\nALL URL PROBES PASSED SUCCESSFULLY!")
finally:
    proc.terminate()
    proc.wait(timeout=5)
    print("Preview server stopped.")
