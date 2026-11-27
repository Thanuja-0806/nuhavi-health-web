import subprocess

chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
cmd = [
    chrome,
    "--headless=new",
    "--disable-gpu",
    "--dump-dom",
    "--virtual-time-budget=8000",
    "https://claude.ai/public/artifacts/UyvnvXKWUjSJJvPv4aqRPD"
]

res = subprocess.run(cmd, capture_output=True)
print("Return code:", res.returncode)
print("Stdout bytes:", len(res.stdout))
print("Stderr:", res.stderr.decode('utf-8', errors='ignore')[:300])

with open("scratch/chrome_rendered.html", "wb") as f:
    f.write(res.stdout)
