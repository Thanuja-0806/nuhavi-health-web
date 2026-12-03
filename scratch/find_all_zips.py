import os
import zipfile

user_upload_dir = r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.user_uploaded"
workspace_dir = r"c:\Users\91818\OneDrive\Desktop\nuhavi-health-web"
desktop_dir = r"c:\Users\91818\OneDrive\Desktop"

print("=== CHECKING USER UPLOAD DIR ===")
if os.path.exists(user_upload_dir):
    for f in os.listdir(user_upload_dir):
        fp = os.path.join(user_upload_dir, f)
        print(f, os.path.getsize(fp))

print("\n=== CHECKING DESKTOP & WORKSPACE FOR ZIP FILES ===")
for root in [desktop_dir, workspace_dir]:
    if os.path.exists(root):
        for f in os.listdir(root):
            if f.endswith('.zip'):
                print(os.path.join(root, f), os.path.getsize(os.path.join(root, f)))
