import yaml
import glob
from collections import defaultdict

files = glob.glob('src/data/lessons/n4/*.yaml')
id_map = defaultdict(list)

for f in files:
    with open(f, 'r', encoding='utf-8') as stream:
        try:
            data = yaml.safe_load(stream)
            if not data:
                continue
            activities = data.get('activities', [])
            for act in activities:
                act_id = act.get('id')
                if act_id:
                    id_map[act_id].append(f)
        except Exception as e:
            print(f"Error reading {f}: {e}")

for act_id, file_list in id_map.items():
    if len(file_list) > 1:
        print(f"Duplicate ID: {act_id} in {file_list}")
