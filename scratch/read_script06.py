with open('src/data/explainerScripts.ts', 'r', encoding='utf-8') as f:
    text = f.read()

start = text.find('script-06')
end = text.find('script-07')
if start != -1 and end != -1:
    print(text[start-20:end])
