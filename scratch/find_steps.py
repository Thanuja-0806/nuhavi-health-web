with open(r'C:\Users\91818\.gemini\antigravity\brain\dac84c9a-66f7-4501-a1dc-e2aec6cc5d96\.system_generated\logs\transcript.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        if 'For Families in India' in line and 'PLANNER_RESPONSE' in line:
            import json
            data = json.loads(line)
            idx = data.get('step_index')
            content = data.get('content', '')
            if len(content) > 300:
                print(f"Step {idx}: {len(content)} chars")
