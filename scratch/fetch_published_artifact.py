import urllib.request
import ssl
import json

ctx = ssl._create_unverified_context()
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "application/json, text/plain, */*"
}

urls = [
    "https://claude.ai/api/published_artifacts/UyvnvXKWUjSJJvPv4aqRPD",
    "https://claude.ai/api/published_artifacts/e2998b98-9baf-4a9f-a433-e8be918fa518"
]

for url in urls:
    print(f"Fetching: {url}")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, context=ctx, timeout=10) as resp:
            data = resp.read().decode('utf-8')
            print(f"Success! Status: {resp.status}, Length: {len(data)}")
            with open("scratch/published_artifact_data.json", "w", encoding="utf-8") as f:
                f.write(data)
            parsed = json.loads(data)
            print("Keys:", list(parsed.keys()))
            break
    except Exception as e:
        print("Error:", e)
