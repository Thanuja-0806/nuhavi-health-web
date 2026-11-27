with open('scratch/treatments_main.html', 'r', encoding='utf-8') as f:
    t = f.read()

# remove <main>, </main>, and <style>...</style>
style_end = t.find('</style>') + 8
content_t = t[style_end:t.rfind('</main>')].strip()

print("TREATMENTS CONTENT:")
print(content_t)
