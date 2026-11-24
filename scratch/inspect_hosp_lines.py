with open('src/pages/en/hospitals/index.astro', 'r', encoding='utf-8') as f:
    lines = f.readlines()

print("Lines 85-105:")
for i in range(84, 105):
    print(f"{i+1}: {lines[i]}", end="")

print("\nLines 200-248:")
for i in range(200, 248):
    print(f"{i+1}: {lines[i]}", end="")
