from datetime import date
from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user, require_admin
from app.models import Attendance, Employee, Leave, Payroll, User
router=APIRouter(prefix="/dashboard",tags=["Dashboard"])
@router.get("/employee")
def employee(user=Depends(get_current_user),db:Session=Depends(get_db)):
    e=user.employee; today=db.scalar(select(Attendance).where(Attendance.employee_id==e.id,Attendance.date==date.today()))
    leaves=db.scalars(select(Leave).where(Leave.employee_id==e.id).order_by(Leave.created_at.desc()).limit(5)).all(); salary=db.scalar(select(Payroll).where(Payroll.employee_id==e.id).order_by(Payroll.created_at.desc()))
    return {"success":True,"data":{"employee_name":f"{e.first_name} {e.last_name}","today_attendance":today,"recent_leave_requests":leaves,"salary_summary":salary}}
@router.get("/admin")
def admin(_:User=Depends(require_admin),db:Session=Depends(get_db)):
    today=date.today(); return {"success":True,"data":{"total_employees":db.scalar(select(func.count(Employee.id))),"present_today":db.scalar(select(func.count(Attendance.id)).where(Attendance.date==today,Attendance.status=="PRESENT")),"absent_today":db.scalar(select(func.count(Attendance.id)).where(Attendance.date==today,Attendance.status=="ABSENT")),"employees_on_leave":db.scalar(select(func.count(Attendance.id)).where(Attendance.date==today,Attendance.status=="LEAVE")),"pending_leave_requests":db.scalar(select(func.count(Leave.id)).where(Leave.status=="PENDING"))}}
