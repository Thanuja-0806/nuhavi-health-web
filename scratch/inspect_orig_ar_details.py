with open('scratch/preview_zip_v4/index.ar.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
print("Hero actions in index.ar.html:")
hero_actions = re.search(r'<div class="nh-actions">([\s\S]*?)</div>', c)
if hero_actions:
    print(hero_actions.group(1))

print("\nAudience cards in index.ar.html:")
cards = re.findall(r'<a class="nh-card"[^>]*>[\s\S]*?</a>', c)
for card in cards[:3]:
    print(card[:150])

print("\nChips in index.ar.html:")
chips = re.search(r'<ul class="nh-chips">([\s\S]*?)</ul>', c)
if chips:
    print(chips.group(1)[:300])
