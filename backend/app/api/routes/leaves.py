from datetime import timedelta
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user, require_admin
from app.models import Attendance, Employee, Leave, User
from app.schemas.leave import LeaveCreate, LeaveDecision, LeaveResponse
router=APIRouter(prefix="/leaves",tags=["Leave Management"])
def own(user,db):
    if not user.employee: raise HTTPException(404,"Employee profile not found")
    return user.employee
@router.post("",response_model=LeaveResponse,status_code=201)
def apply(payload:LeaveCreate,user=Depends(get_current_user),db:Session=Depends(get_db)):
    if payload.leave_type not in {"PAID","SICK","UNPAID"} or payload.end_date<payload.start_date: raise HTTPException(422,"Invalid leave type or date range")
    leave=Leave(employee_id=own(user,db).id,**payload.model_dump());db.add(leave);db.commit();db.refresh(leave);return leave
@router.get("/me",response_model=list[LeaveResponse])
def mine(user=Depends(get_current_user),db:Session=Depends(get_db)): return db.scalars(select(Leave).where(Leave.employee_id==own(user,db).id).order_by(Leave.created_at.desc())).all()
@router.get("/me/{leave_id}",response_model=LeaveResponse)
def mine_one(leave_id:int,user=Depends(get_current_user),db:Session=Depends(get_db)):
    leave=db.scalar(select(Leave).where(Leave.id==leave_id,Leave.employee_id==own(user,db).id))
    if not leave: raise HTTPException(404,"Leave not found")
    return leave
@router.get("",response_model=list[LeaveResponse])
def all_leaves(_:User=Depends(require_admin),db:Session=Depends(get_db)): return db.scalars(select(Leave).order_by(Leave.created_at.desc())).all()
@router.get("/pending",response_model=list[LeaveResponse])
def pending(_:User=Depends(require_admin),db:Session=Depends(get_db)): return db.scalars(select(Leave).where(Leave.status=="PENDING")).all()
def decide(leave_id,payload,user,db,status):
    leave=db.get(Leave,leave_id)
    if not leave: raise HTTPException(404,"Leave not found")
    leave.status=status;leave.admin_comment=payload.comment;leave.approved_by=user.id
    if status=="APPROVED":
        current=leave.start_date
        while current<=leave.end_date:
            record=db.scalar(select(Attendance).where(Attendance.employee_id==leave.employee_id,Attendance.date==current))
            if not record: db.add(Attendance(employee_id=leave.employee_id,date=current,status="LEAVE"))
            else: record.status="LEAVE"
            current+=timedelta(days=1)
    db.commit();db.refresh(leave);return leave
@router.put("/{leave_id}/approve",response_model=LeaveResponse)
def approve(leave_id:int,payload:LeaveDecision,user=Depends(require_admin),db:Session=Depends(get_db)): return decide(leave_id,payload,user,db,"APPROVED")
@router.put("/{leave_id}/reject",response_model=LeaveResponse)
def reject(leave_id:int,payload:LeaveDecision,user=Depends(require_admin),db:Session=Depends(get_db)): return decide(leave_id,payload,user,db,"REJECTED")
