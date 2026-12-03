import glob, os

files = glob.glob('src/**/*.ts', recursive=True) + glob.glob('src/**/*.astro', recursive=True)
for f in files:
    with open(f, 'r', encoding='utf-8') as fp:
        c = fp.read()
        if 'MedicalVideoExplainer' in c:
            print('MedicalVideoExplainer in:', f)
        if 'videoExplainer' in c:
            print('videoExplainer in:', f)
