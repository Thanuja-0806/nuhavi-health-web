import urllib.request
import ssl
import json

ctx = ssl._create_unverified_context()
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "application/json, text/plain, */*"
}

endpoints = [
    "https://claude.ai/api/artifacts/e2998b98-9baf-4a9f-a433-e8be918fa518",
    "https://claude.ai/api/artifacts/UyvnvXKWUjSJJvPv4aqRPD",
    "https://claude.ai/code/artifact/e2998b98-9baf-4a9f-a433-e8be918fa518",
    "https://claude.site/artifacts/e2998b98-9baf-4a9f-a433-e8be918fa518",
    "https://claude.site/artifacts/UyvnvXKWUjSJJvPv4aqRPD",
    "https://claude.ai/api/organizations/artifacts/e2998b98-9baf-4a9f-a433-e8be918fa518"
]

for ep in endpoints:
    try:
        req = urllib.request.Request(ep, headers=headers)
        with urllib.request.urlopen(req, context=ctx, timeout=8) as resp:
            data = resp.read()
            print(f"[SUCCESS] {ep}: {len(data)} bytes, Content-Type: {resp.headers.get('Content-Type')}")
            with open(f"scratch/endpoint_{ep.split('/')[-2]}_{ep.split('/')[-1][:8]}.txt", "wb") as f:
                f.write(data)
    except urllib.error.HTTPError as e:
        print(f"[HTTP {e.code}] {ep}")
    except Exception as e:
        print(f"[ERR] {ep}: {e}")
