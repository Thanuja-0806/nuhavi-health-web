import urllib.request
import json
import ssl

url = "https://claude.ai/artifact/UyvnvXKWUjSJJvPv4aqRPD"
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
}

ctx = ssl._create_unverified_context()
req = urllib.request.Request(url, headers=headers)

try:
    with urllib.request.urlopen(req, context=ctx, timeout=15) as resp:
        content = resp.read().decode('utf-8')
        print(f"Fetched {len(content)} bytes. Status: {resp.status}")
        with open("scratch/claude_artifact.html", "w", encoding="utf-8") as f:
            f.write(content)
except Exception as e:
    print(f"Error fetching URL: {e}")
