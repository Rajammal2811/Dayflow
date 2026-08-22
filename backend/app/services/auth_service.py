from app.core.security import create_token, hash_password, verify_password

def issue_access_token(user_id: int) -> str: return create_token(str(user_id))
