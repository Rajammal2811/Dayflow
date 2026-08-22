from pydantic import BaseModel, EmailStr, Field
class RegisterRequest(BaseModel):
    employee_id: str = Field(min_length=2, max_length=50)
    email: EmailStr
    password: str = Field(min_length=8)
    role: str = "employee"
class LoginRequest(BaseModel):
    email: EmailStr
    password: str
class VerifyEmailRequest(BaseModel):
    token: str
class UserResponse(BaseModel):
    id: int; employee_id: str; email: EmailStr; role: str; is_active: bool; is_verified: bool
    model_config = {"from_attributes": True}
class LoginResponse(BaseModel):
    access_token: str; token_type: str = "bearer"; user: UserResponse
