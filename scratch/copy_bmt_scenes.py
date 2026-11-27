import os, shutil

os.makedirs("scratch/bmt_scenes", exist_ok=True)

artifact_dir = r"C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96"

scene_sources = {
    1: os.path.join(artifact_dir, "bmt_scene1_1795608220128.jpg"),
    2: os.path.join(artifact_dir, "scene1_1795518310253.jpg"),
    3: os.path.join(artifact_dir, "scene2_1795518344609.jpg"),
    4: os.path.join(artifact_dir, "scene6_1795518463534.jpg"),
    5: os.path.join(artifact_dir, "bmt_scene5_stem_cell_infusion_1795608218305.jpg"),
    6: os.path.join(artifact_dir, "scene4_1795518383790.jpg"),
    7: os.path.join(artifact_dir, "cabg_scene6_cardiac_recovery_rehab_1795504428626.jpg"),
}

for sc_id, src in scene_sources.items():
    dst = f"scratch/bmt_scenes/scene{sc_id}.jpg"
    shutil.copyfile(src, dst)
    print(f"Scene {sc_id}: {src} -> {dst} ({os.path.getsize(dst)} bytes)")
