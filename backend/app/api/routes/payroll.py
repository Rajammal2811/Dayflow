from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user, require_admin
from app.models import Payroll, User
from app.schemas.payroll import PayrollCreate, PayrollResponse
router=APIRouter(prefix="/payroll",tags=["Payroll"])
@router.get("/me",response_model=list[PayrollResponse])
def mine(user=Depends(get_current_user),db:Session=Depends(get_db)):
    if not user.employee: raise HTTPException(404,"Employee profile not found")
    return db.scalars(select(Payroll).where(Payroll.employee_id==user.employee.id)).all()
@router.get("",response_model=list[PayrollResponse])
def all_payroll(_:User=Depends(require_admin),db:Session=Depends(get_db)): return db.scalars(select(Payroll)).all()
@router.get("/{employee_id}",response_model=list[PayrollResponse])
def employee_payroll(employee_id:int,_:User=Depends(require_admin),db:Session=Depends(get_db)): return db.scalars(select(Payroll).where(Payroll.employee_id==employee_id)).all()
def values(payload):
    data=payload.model_dump();data["gross_salary"]=data["basic_salary"]+data["allowances"];data["net_salary"]=data["gross_salary"]-data["deductions"];return data
@router.post("",response_model=PayrollResponse,status_code=201)
def create(payload:PayrollCreate,_:User=Depends(require_admin),db:Session=Depends(get_db)):
    item=Payroll(**values(payload));db.add(item);db.commit();db.refresh(item);return item
@router.put("/{payroll_id}",response_model=PayrollResponse)
def update(payroll_id:int,payload:PayrollCreate,_:User=Depends(require_admin),db:Session=Depends(get_db)):
    item=db.get(Payroll,payroll_id)
    if not item: raise HTTPException(404,"Payroll not found")
    for k,v in values(payload).items(): setattr(item,k,v)
    db.commit();db.refresh(item);return item
