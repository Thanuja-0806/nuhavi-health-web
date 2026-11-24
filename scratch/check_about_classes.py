with open('src/components/about/AboutUsNew.astro', 'r', encoding='utf-8') as f:
    text = f.read()

print('Uses nh-pg?', 'nh-pg' in text)
import re
classes = set(re.findall(r'class="([^"]*)"', text))
first_10 = list(classes)[:10]
print('Sample classes in AboutUsNew:', first_10)
