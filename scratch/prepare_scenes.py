import os, shutil

src_dir = r'C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96'
dst_dir = r'scratch\cabg_scenes'
os.makedirs(dst_dir, exist_ok=True)

mapping = {
    'scene1.jpg': 'cabg_bypass_poster_clean_1795502912631.jpg',
    'scene2.jpg': 'cabg_scene2_artery_plaque_narrowing_1795504354466.jpg',
    'scene3.jpg': 'cabg_scene3_bypass_traffic_analogy_1795504383283.jpg',
    'scene4.jpg': 'cabg_scene4_graft_vessel_sources_1795504400898.jpg',
    'scene5.jpg': 'cabg_bypass_educational_illustration_1795502868828.jpg',
    'scene6.jpg': 'cabg_scene6_cardiac_recovery_rehab_1795504428626.jpg'
}

for out_name, in_name in mapping.items():
    src_p = os.path.join(src_dir, in_name)
    dst_p = os.path.join(dst_dir, out_name)
    shutil.copy2(src_p, dst_p)
    sz = os.path.getsize(dst_p)
    print(f"Copied {out_name}: {sz} bytes")

print("All 6 scenes ready in scratch/cabg_scenes!")
