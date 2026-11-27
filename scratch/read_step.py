with open(r'C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.system_generated\logs\transcript.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        if '"step_index": 16600' in line:
            import json
            data = json.loads(line)
            print(data.get('content'))
