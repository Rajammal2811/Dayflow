from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import or_, select
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.core.security import create_token, decode_token, hash_password, verify_password
from app.models import Employee, User
from app.schemas.auth import LoginRequest, LoginResponse, RegisterRequest, UserResponse, VerifyEmailRequest
from app.utils.validators import validate_password
router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=UserResponse, status_code=201)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    if payload.role not in {"employee", "hr"} or not validate_password(payload.password):
        raise HTTPException(422, "Password must be 8+ characters with upper, lower, and digit; role must be employee or hr")
    if db.scalar(select(User).where(or_(User.email == payload.email, User.employee_id == payload.employee_id))):
        raise HTTPException(409, "Email or employee ID already exists")
    user = User(employee_id=payload.employee_id, email=payload.email, password_hash=hash_password(payload.password), role=payload.role, is_verified=False)
    db.add(user); db.flush()
    profile = Employee(user_id=user.id, first_name=payload.employee_id, last_name="Employee")
    db.add(profile); db.commit(); db.refresh(user)
    return user

@router.post("/verify-email", response_model=UserResponse)
def verify_email(payload: VerifyEmailRequest, db: Session = Depends(get_db)):
    try: user = db.get(User, int(decode_token(payload.token)))
    except (ValueError, TypeError): user = None
    if not user: raise HTTPException(400, "Invalid verification token")
    user.is_verified = True; db.commit(); db.refresh(user); return user

@router.post("/login", response_model=LoginResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == payload.email))
    if not user or not verify_password(payload.password, user.password_hash): raise HTTPException(401, "Invalid email or password")
    if not user.is_verified or not user.is_active: raise HTTPException(403, "Account must be active and email verified")
    return {"access_token": create_token(str(user.id)), "user": user}

@router.get("/me", response_model=UserResponse)
def me(user: User = Depends(get_current_user)): return user
