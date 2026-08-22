from datetime import date, datetime, timedelta
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user, require_admin
from app.models import Attendance, Employee, User
from app.schemas.attendance import AttendanceResponse, AttendanceUpdate
from app.utils.helpers import working_hours
router=APIRouter(prefix="/attendance",tags=["Attendance"])
def employee_for(user,db):
    if not user.employee: raise HTTPException(404,"Employee profile not found")
    return user.employee
@router.post("/check-in",response_model=AttendanceResponse)
def check_in(user=Depends(get_current_user),db:Session=Depends(get_db)):
    e=employee_for(user,db); today=date.today(); record=db.scalar(select(Attendance).where(Attendance.employee_id==e.id,Attendance.date==today))
    if record and record.check_in: raise HTTPException(409,"Already checked in today")
    if not record: record=Attendance(employee_id=e.id,date=today,status="PRESENT"); db.add(record)
    record.check_in=datetime.utcnow(); db.commit(); db.refresh(record); return record
@router.post("/check-out",response_model=AttendanceResponse)
def check_out(user=Depends(get_current_user),db:Session=Depends(get_db)):
    e=employee_for(user,db); record=db.scalar(select(Attendance).where(Attendance.employee_id==e.id,Attendance.date==date.today()))
    if not record or not record.check_in: raise HTTPException(400,"Check in before checking out")
    if record.check_out: raise HTTPException(409,"Already checked out today")
    record.check_out=datetime.utcnow(); record.working_hours=working_hours(record.check_in,record.check_out); db.commit(); db.refresh(record); return record
@router.get("/me",response_model=list[AttendanceResponse])
def my_attendance(user=Depends(get_current_user),db:Session=Depends(get_db)): return db.scalars(select(Attendance).where(Attendance.employee_id==employee_for(user,db).id).order_by(Attendance.date.desc())).all()
@router.get("/me/daily",response_model=list[AttendanceResponse])
def daily(user=Depends(get_current_user),db:Session=Depends(get_db)): return db.scalars(select(Attendance).where(Attendance.employee_id==employee_for(user,db).id,Attendance.date==date.today())).all()
@router.get("/me/weekly",response_model=list[AttendanceResponse])
def weekly(user=Depends(get_current_user),db:Session=Depends(get_db)): return db.scalars(select(Attendance).where(Attendance.employee_id==employee_for(user,db).id,Attendance.date>=date.today()-timedelta(days=6))).all()
@router.get("",response_model=list[AttendanceResponse])
def all_attendance(_:User=Depends(require_admin),db:Session=Depends(get_db)): return db.scalars(select(Attendance).order_by(Attendance.date.desc())).all()
@router.get("/{employee_id}",response_model=list[AttendanceResponse])
def employee_attendance(employee_id:int,_:User=Depends(require_admin),db:Session=Depends(get_db)): return db.scalars(select(Attendance).where(Attendance.employee_id==employee_id)).all()
@router.put("/{attendance_id}",response_model=AttendanceResponse)
def update_attendance(attendance_id:int,payload:AttendanceUpdate,_:User=Depends(require_admin),db:Session=Depends(get_db)):
    record=db.get(Attendance,attendance_id)
    if not record: raise HTTPException(404,"Attendance not found")
    for k,v in payload.model_dump(exclude_unset=True).items(): setattr(record,k,v)
    if record.check_in and record.check_out: record.working_hours=working_hours(record.check_in,record.check_out)
    db.commit();db.refresh(record);return record
