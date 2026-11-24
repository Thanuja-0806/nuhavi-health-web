with open('scratch/how_it_works_main.html', 'r', encoding='utf-8') as f:
    h = f.read()

# remove <main>, </main>, and <style>...</style>
style_end = h.find('</style>') + 8
content_h = h[style_end:h.rfind('</main>')].strip()

print("HOW IT WORKS CONTENT:")
print(content_h)
