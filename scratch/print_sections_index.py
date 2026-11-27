with open(r'scratch\index_clean.html', 'r', encoding='utf-8') as f:
    c = f.read()

import re
parts = re.split(r'(<section[^>]*>)', c)
print(f"Parts length: {len(parts)}")
for i in range(1, len(parts), 2):
    tag = parts[i]
    body = parts[i+1] if i+1 < len(parts) else ""
    # print up to next section or end
    print("=" * 60)
    print(f"SECTION TAG: {tag}")
    print("=" * 60)
    print(body[:600])
