from datetime import date
from pydantic import BaseModel, Field
class EmployeeBase(BaseModel):
    first_name: str = Field(min_length=1, max_length=100); last_name: str = Field(min_length=1, max_length=100)
    phone: str | None = None; address: str | None = None; date_of_birth: date | None = None; gender: str | None = None; profile_picture: str | None = None
    department: str | None = None; designation: str | None = None; joining_date: date | None = None; employee_type: str | None = None; emergency_contact: str | None = None
class EmployeeCreate(EmployeeBase):
    employee_id: str; email: str; password: str = Field(min_length=8); role: str = "employee"
class EmployeeUpdate(BaseModel):
    first_name: str | None = None; last_name: str | None = None; phone: str | None = None; address: str | None = None; date_of_birth: date | None = None; gender: str | None = None; profile_picture: str | None = None; department: str | None = None; designation: str | None = None; joining_date: date | None = None; employee_type: str | None = None; emergency_contact: str | None = None
class EmployeeResponse(EmployeeBase):
    id: int; user_id: int; employee_id: str; email: str; role: str
    model_config = {"from_attributes": True}
