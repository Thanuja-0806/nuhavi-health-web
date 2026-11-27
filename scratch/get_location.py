import urllib.request
import ssl

ctx = ssl._create_unverified_context()
req = urllib.request.Request(
    "https://claude.site/artifacts/UyvnvXKWUjSJJvPv4aqRPD",
    headers={"User-Agent": "Mozilla/5.0"}
)

try:
    urllib.request.urlopen(req, context=ctx)
except urllib.error.HTTPError as e:
    print("Code:", e.code)
    print("Location header:", e.headers.get("Location"))
    print("All headers:", dict(e.headers))
