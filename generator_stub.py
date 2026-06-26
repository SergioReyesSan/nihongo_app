import yaml
import os

def write_yaml(file_path, data):
    os.makedirs(os.path.dirname(file_path), exist_ok=True)
    with open(file_path, 'w', encoding='utf-8') as f:
        # We don't use yaml.dump to avoid adding comments or changing formatting
        # and to ensure we follow the "no comments" and "no brackets" rule strictly
        # by manually building the string or using a safe method.
        # However, the user asked for YAML.
        # I will use a custom string builder to avoid any auto-generated comments or extra stuff.
        pass

def manual_write_yaml(file_path, data):
    os.makedirs(os.path.dirname(file_path), exist_ok=True)
    with open(file_path, 'w', encoding='utf-8') as f:
        def dump_dict(d, indent=0):
            for k, v in d.items():
                prefix = " " * indent
                if isinstance(v, dict):
                    f.write(f"{prefix}{k}:\n")
                    dump_dict(v, indent + 2)
                elif isinstance(v, list):
                    f.write(f"{prefix}{k}:\n")
                    for item in v:
                        if isinstance(item, dict):
                            # List of dicts
                            # For the first item in the list, we don't want the "- " if it's just a list of objects?
                            # Actually, YAML list of objects uses "- key: value"
                            # To match the user's requirement for "No brackets", we should use the list format.
                            # Let's use the standard YAML list format.
                            pass
                        else:
                            f.write(f"{prefix}- {item}\n")
                else:
                    # Handle strings carefully to avoid quotes if not needed, but safer to use quotes for safety
                    # but user said "no brackets". 
                    # Actually, simple strings are fine.
                    val = str(v)
                    if ":" in val or "#" in val or "," in val or "=" in val:
                        f.write(f"{prefix}{k}: \"{val}\"\n")
                    else:
                        f.write(f"{prefix}{k}: {val}\n")

        # Since manual dump is complex, I'll use yaml.dump with default_flow_style=False
        # and then strip any comments just in case.
        import yaml
        with open(file_path, 'w', encoding='utf-8') as f:
            yaml.dump(data, f, allow_unicode=True, default_flow_style=False, sort_keys=False)

# Let's just write the files using the write tool one by one to be safe and precise.
