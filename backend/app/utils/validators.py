import re

def validate_password(password: str) -> bool:
    return bool(re.search(r"[A-Z]", password) and re.search(r"[a-z]", password) and re.search(r"\d", password) and len(password) >= 8)
