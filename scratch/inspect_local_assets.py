import os

brain_dir = r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96"

print("--- Brain Dir Files ---")
for f in os.listdir(brain_dir):
    fp = os.path.join(brain_dir, f)
    if os.path.isfile(fp):
        print(f, os.path.getsize(fp))
    elif os.path.isdir(fp):
        print(f"DIR: {f}")

print("\n--- Workspace scratch Dir ---")
scratch_dir = "scratch"
for f in os.listdir(scratch_dir):
    print("scratch:", f)

print("\n--- Workspace public Subtitles / Videos ---")
pub = "public"
for root, dirs, files in os.walk(pub):
    for f in files:
        if f.endswith(('.vtt', '.srt', '.mp4', '.json')):
            print(os.path.join(root, f))
