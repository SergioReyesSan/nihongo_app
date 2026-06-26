import os

directory = 'src/data/lessons/n5/'
zwsp = '\u200b'

for filename in os.listdir(directory):
    if filename.endswith('.yaml'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            lines = f.readlines()
        
        new_lines = []
        for line in lines:
            # Replace "" with "\u200b"
            if '""' in line:
                line = line.replace('""', f'"{zwsp}"')
            # Replace " " with "\u200b"
            if '" "' in line:
                line = line.replace('" "', f'"{zwsp}"')
            # Replace particle: "" with particle: "\u200b"
            if 'particle: ""' in line:
                line = line.replace('particle: ""', f'particle: "{zwsp}"')
            if 'particle: " "' in line:
                line = line.replace('particle: " "', f'particle: "{zwsp}"')
            new_lines.append(line)

        with open(filepath, 'w', encoding='utf-8') as f:
            f.writelines(new_lines)
