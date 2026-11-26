import urllib.request

try:
    with urllib.request.urlopen("http://127.0.0.1:9222/json", timeout=3) as r:
        print("Port 9222 is open! Data:", r.read().decode('utf-8'))
except Exception as e:
    print("Port 9222:", e)
