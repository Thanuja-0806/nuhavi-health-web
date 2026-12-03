import glob, os

files = glob.glob('src/**/*.ts') + glob.glob('src/**/*.astro')
for f in files:
    with open(f, 'r', encoding='utf-8') as fp:
        c = fp.read()
        if 'explainerScriptsList' in c or 'MedicalVideoExplainer' in c:
            print(f, 'has match')
