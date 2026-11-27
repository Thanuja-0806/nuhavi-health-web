import os, shutil

os.makedirs("scratch/ivf_scenes", exist_ok=True)

files = [
    (r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\scene1_1795606796039.jpg", "scratch/ivf_scenes/scene1.jpg"),
    (r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\scene2_1795606810172.jpg", "scratch/ivf_scenes/scene2.jpg"),
    (r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\scene3_1795606821347.jpg", "scratch/ivf_scenes/scene3.jpg"),
    (r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\scene4_1795606833226.jpg", "scratch/ivf_scenes/scene4.jpg"),
]

for src, dst in files:
    shutil.copyfile(src, dst)
    print(f"Copied {src} -> {dst} ({os.path.getsize(dst)} bytes)")
