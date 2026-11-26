import urllib.request
import ssl

ctx = ssl._create_unverified_context()

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        print(f"Redirecting ({code}) to: {newurl}")
        return super().redirect_request(req, fp, code, msg, headers, newurl)

opener = urllib.request.build_opener(NoRedirect)
opener.addheaders = [("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")]

for url in [
    "https://claude.site/artifacts/UyvnvXKWUjSJJvPv4aqRPD",
    "https://claude.site/artifacts/e2998b98-9baf-4a9f-a433-e8be918fa518"
]:
    print("Testing:", url)
    try:
        resp = opener.open(urllib.request.Request(url), timeout=10)
        print("Final URL:", resp.geturl())
        content = resp.read()
        print("Length:", len(content), "Content-Type:", resp.headers.get("Content-Type"))
        with open("scratch/claude_site_response.txt", "wb") as f:
            f.write(content)
    except Exception as e:
        print("Error:", e)
