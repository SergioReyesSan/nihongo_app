import yaml
import glob
import os

files = glob.glob('src/data/lessons/n4/*.yaml')
for f in files:
    with open(f, 'r', encoding='utf-8') as stream:
        try:
            data = yaml.safe_load(stream)
            if not data:
                continue
            activities = data.get('activities', [])
            for i, act in enumerate(activities):
                if 'prompt' not in act or act['prompt'] is None:
                    print(f"File: {f}, Activity Index: {i}, ID: {act.get('id', 'unknown')}")
        except Exception as e:
            print(f"Error reading {f}: {e}")
