import shutil
import os
import subprocess

os.makedirs("scratch/angio40_scenes", exist_ok=True)

# Scene 1: Coronary artery blockage
shutil.copyfile("scratch/angioplasty_scenes/scene1.jpg", "scratch/angio40_scenes/scene1.jpg")

# Scene 2: Catheter and blockage detection (newly generated, no humans)
shutil.copyfile(
    r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\angioplasty_catheter_blockage_1795512512748.jpg",
    "scratch/angio40_scenes/scene2.jpg"
)

# Scene 3: Balloon angioplasty
shutil.copyfile("scratch/angioplasty_scenes/scene4.jpg", "scratch/angio40_scenes/scene3.jpg")

# Scene 4: Stent placement
shutil.copyfile("scratch/angioplasty_scenes/scene5.jpg", "scratch/angio40_scenes/scene4.jpg")

# Scene 5: Final medical explanation (newly generated, no humans)
shutil.copyfile(
    r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\angioplasty_before_after_heart_stent_1795512520584.jpg",
    "scratch/angio40_scenes/scene5.jpg"
)

ffmpeg = r"node_modules\ffmpeg-static\ffmpeg.exe"
for i in range(1, 6):
    img = f"scratch/angio40_scenes/scene{i}.jpg"
    res = subprocess.run([ffmpeg, "-i", img], capture_output=True, text=True)
    for line in res.stderr.splitlines():
        if "Stream #0:0" in line:
            print(f"Scene {i} Image ({os.path.getsize(img)} bytes): {line.strip()}")
