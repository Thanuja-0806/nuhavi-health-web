import glob, os

artifact_dir = r'C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96'

# Let's search transcripts for scene*_1795518*.jpg to see their prompt descriptions!
with open(r'C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.system_generated\logs\transcript.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        for num in range(1, 7):
            fname = f"scene{num}_1795518"
            if fname in line:
                import json
                try:
                    data = json.loads(line)
                    print(f"Match for {fname}:")
                    print(str(data.get('content'))[:300])
                except:
                    pass
