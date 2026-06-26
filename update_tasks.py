import re

with open('TASKS.md', 'r') as f:
    lines = f.readlines()

new_lines = []
for line in lines:
    # Match [ ] **Lesson N4-XX
    match = re.search(r'\[ \]\s+\*\*Lesson N4-(\d{2})', line)
    if match:
        num = int(match.group(1))
        if 1 <= num <= 37:
            line = line.replace('[ ]', '[x]')
    new_lines.append(line)

with open('TASKS.md', 'w') as f:
    f.writelines(new_lines)
