"""Source checkout shortcut for the installed toy command."""
import argparse
from pathlib import Path
import subprocess
import sys


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, help="New folder for the local Git repo and evidence")
    directory = parser.parse_args().directory.absolute()
    raise SystemExit(subprocess.run(
        [sys.executable, "-m", "bugbix", "toy", str(directory)],
        cwd=Path(__file__).resolve().parents[1],
    ).returncode)
