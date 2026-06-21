#!/usr/bin/env python3
"""Copy the bundled clock/weather starter app into a target directory."""

from __future__ import annotations

import argparse
import shutil
import sys
from pathlib import Path


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Create a static old-device clock/weather app.")
    parser.add_argument("--dest", required=True, help="Destination directory for the generated app.")
    parser.add_argument(
        "--force",
        action="store_true",
        help="Overwrite the destination directory if it already exists.",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    script_dir = Path(__file__).resolve().parent
    skill_dir = script_dir.parent
    source = skill_dir / "assets" / "starter-clock-weather"
    dest = Path(args.dest).resolve()

    if not source.is_dir():
        print(f"Starter app not found: {source}", file=sys.stderr)
        return 1

    if dest.exists():
        if not args.force:
            print(f"Destination already exists: {dest}", file=sys.stderr)
            print("Use --force to overwrite it.", file=sys.stderr)
            return 1
        if dest.is_dir():
            shutil.rmtree(dest)
        else:
            dest.unlink()

    shutil.copytree(source, dest)
    print(f"Created clock/weather app at {dest}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
