#!/usr/bin/env python3
"""
Lightweight validator for local skills (no external dependencies).
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ALLOWED_KEYS = {"name", "description", "license", "allowed-tools", "metadata"}
MAX_NAME_LEN = 64
MAX_DESC_LEN = 1024


def parse_frontmatter(path: Path):
    text = path.read_text(encoding="utf-8")
    if not text.startswith("---\n"):
        return None, "SKILL.md must start with YAML frontmatter: '---'"

    end = text.find("\n---", 4)
    if end == -1:
        return None, "Closing frontmatter marker missing"

    body = text[4:end].strip()
    if not body:
        return None, "Frontmatter is empty"

    fields = {}
    for raw_line in body.splitlines():
        line = raw_line.strip()
        if not line:
            continue
        if line.startswith("#"):
            continue
        match = re.match(r"^([A-Za-z0-9_-]+)\s*:\s*(.*)$", line)
        if not match:
            return None, f"Unsupported frontmatter line: {line!r}"
        key, value = match.groups()
        if key not in ALLOWED_KEYS:
            return (
                None,
                f"Unexpected key '{key}'. Allowed keys: "
                + ", ".join(sorted(ALLOWED_KEYS)),
            )
        fields[key] = value.strip().strip('"').strip("'")

    return fields, None


def validate_skill(skill_dir: Path) -> bool:
    skill_md = skill_dir / "SKILL.md"
    if not skill_md.exists():
        print(f"[ERROR] {skill_dir}: SKILL.md not found")
        return False

    fields, error = parse_frontmatter(skill_md)
    if error:
        print(f"[ERROR] {skill_dir}: {error}")
        return False

    name = fields.get("name", "")
    desc = fields.get("description", "")

    if not name:
        print(f"[ERROR] {skill_dir}: 'name' is missing")
        return False
    if not re.match(r"^[a-z0-9-]+$", name):
        print(f"[ERROR] {skill_dir}: name '{name}' must be lowercase hyphen-case")
        return False
    if name.startswith("-") or name.endswith("-") or "--" in name:
        print(f"[ERROR] {skill_dir}: name '{name}' cannot start/end with '-' or contain '--'")
        return False
    if len(name) > MAX_NAME_LEN:
        print(f"[ERROR] {skill_dir}: name too long ({len(name)}), max {MAX_NAME_LEN}")
        return False

    if not desc:
        print(f"[ERROR] {skill_dir}: 'description' is missing")
        return False
    if "<" in desc or ">" in desc:
        print(f"[ERROR] {skill_dir}: description contains forbidden angle brackets")
        return False
    if len(desc) > MAX_DESC_LEN:
        print(f"[ERROR] {skill_dir}: description too long ({len(desc)}), max {MAX_DESC_LEN}")
        return False

    return True


def main(path: str) -> int:
    root = Path(path)
    if not root.exists() or not root.is_dir():
        print(f"[ERROR] path invalid: {path}")
        return 1

    all_ok = True
    for child in sorted(root.iterdir()):
        if child.is_dir() and not child.name.startswith("."):
            if not validate_skill(child):
                all_ok = False
    if all_ok:
        print("All skills passed local validation.")
        return 0
    return 1


if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else "skills"
    raise SystemExit(main(arg))
