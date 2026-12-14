"""Synthetic pricing regression shared by the CLI and tests."""
from .core import git


TEST = '''import unittest
from pricing import total

class PricingTests(unittest.TestCase):
    def test_discount_applies_before_tax(self):
        self.assertEqual(total(100, 20, 10), 88)
'''
OLD = "def total(price, discount, tax):\n    return price * (100 + tax) // 100 - discount\n"
FIX = "def total(price, discount, tax):\n    return (price - discount) * (100 + tax) // 100\n"


def fixture(path):
    path.mkdir()
    git(path, "init", "--quiet")
    (path / ".gitignore").write_text("__pycache__/\n", encoding="utf-8")
    (path / "pricing.py").write_text(OLD, encoding="utf-8")
    git(path, "add", ".")
    git(path, "-c", "user.name=Bugbix test", "-c", "user.email=test@example.invalid",
        "commit", "--quiet", "-m", "Baseline fixture")
    (path / "pricing.py").write_text(FIX, encoding="utf-8")
    (path / "test_pricing.py").write_text(TEST, encoding="utf-8")
    return path
