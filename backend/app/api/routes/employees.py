from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user, require_admin
from app.core.security import hash_password
from app.models import Employee, User
from app.schemas.employee import EmployeeCreate, EmployeeResponse, EmployeeUpdate
router = APIRouter(prefix="/employees", tags=["Employees"])

def output(employee):
    return {**{k: getattr(employee, k) for k in Employee.__table__.columns.keys() if k not in {"created_at", "updated_at"}}, "employee_id": employee.user.employee_id, "email": employee.user.email, "role": employee.user.role}
@router.get("/me", response_model=EmployeeResponse)
def my_profile(user=Depends(get_current_user), db: Session=Depends(get_db)):
    if not user.employee: raise HTTPException(404, "Employee profile not found")
    return output(user.employee)
@router.put("/me", response_model=EmployeeResponse)
def update_my_profile(payload: EmployeeUpdate, user=Depends(get_current_user), db: Session=Depends(get_db)):
    for key in {"phone", "address", "profile_picture"}: setattr(user.employee, key, getattr(payload, key))
    db.commit(); db.refresh(user.employee); return output(user.employee)
@router.get("", response_model=list[EmployeeResponse])
def list_employees(_: User=Depends(require_admin), db: Session=Depends(get_db)):
    return [output(x) for x in db.scalars(select(Employee)).all()]
@router.get("/{employee_id}", response_model=EmployeeResponse)
def get_employee(employee_id: int, _: User=Depends(require_admin), db: Session=Depends(get_db)):
    e=db.get(Employee, employee_id)
    if not e: raise HTTPException(404, "Employee not found")
    return output(e)
@router.post("", response_model=EmployeeResponse, status_code=201)
def create_employee(payload: EmployeeCreate, _: User=Depends(require_admin), db: Session=Depends(get_db)):
    if db.scalar(select(User).where((User.email==payload.email)|(User.employee_id==payload.employee_id))): raise HTTPException(409, "Email or employee ID already exists")
    user=User(employee_id=payload.employee_id,email=payload.email,password_hash=hash_password(payload.password),role=payload.role,is_verified=True)
    db.add(user); db.flush(); data=payload.model_dump(exclude={"employee_id","email","password","role"}); e=Employee(user_id=user.id,**data); db.add(e); db.commit(); db.refresh(e); return output(e)
@router.put("/{employee_id}", response_model=EmployeeResponse)
def update_employee(employee_id:int,payload:EmployeeUpdate,_:User=Depends(require_admin),db:Session=Depends(get_db)):
    e=db.get(Employee,employee_id)
    if not e: raise HTTPException(404,"Employee not found")
    for key,value in payload.model_dump(exclude_unset=True).items(): setattr(e,key,value)
    db.commit(); db.refresh(e); return output(e)
@router.delete("/{employee_id}", status_code=204)
def deactivate_employee(employee_id:int,_:User=Depends(require_admin),db:Session=Depends(get_db)):
    e=db.get(Employee,employee_id)
    if not e: raise HTTPException(404,"Employee not found")
    e.user.is_active=False; db.commit()
