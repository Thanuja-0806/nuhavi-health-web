import urllib.request
import ssl

ctx = ssl._create_unverified_context()
req = urllib.request.Request(
    "https://claude.ai/public/artifacts/UyvnvXKWUjSJJvPv4aqRPD",
    headers={
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
    }
)

try:
    with urllib.request.urlopen(req, context=ctx, timeout=15) as resp:
        data = resp.read().decode('utf-8')
        print(f"Status: {resp.status}, Length: {len(data)}, Content-Type: {resp.headers.get('Content-Type')}")
        with open("scratch/public_artifact.html", "w", encoding="utf-8") as f:
            f.write(data)
except urllib.error.HTTPError as e:
    print(f"HTTPError: {e.code}")
    print(e.read().decode('utf-8')[:500])
except Exception as e:
    print("Error:", e)
