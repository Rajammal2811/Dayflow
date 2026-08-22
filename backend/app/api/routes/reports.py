from datetime import date
from fastapi import APIRouter, Depends
from sqlalchemy import func, select
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import require_admin
from app.models import Attendance, Employee, Leave, Payroll, User
router=APIRouter(prefix="/reports",tags=["Reports"])
def rows(items):
    return [{column.name: getattr(item, column.name) for column in item.__table__.columns} for item in items]
@router.get("/attendance")
def attendance(_:User=Depends(require_admin),db:Session=Depends(get_db),start_date:date|None=None,end_date:date|None=None,employee_id:int|None=None,status:str|None=None):
    query=select(Attendance)
    if start_date: query=query.where(Attendance.date>=start_date)
    if end_date: query=query.where(Attendance.date<=end_date)
    if employee_id: query=query.where(Attendance.employee_id==employee_id)
    if status: query=query.where(Attendance.status==status)
    return {"success":True,"data":rows(db.scalars(query).all())}
@router.get("/leave")
def leave(_:User=Depends(require_admin),db:Session=Depends(get_db),status:str|None=None,leave_type:str|None=None):
    query=select(Leave)
    if status: query=query.where(Leave.status==status)
    if leave_type: query=query.where(Leave.leave_type==leave_type)
    return {"success":True,"data":rows(db.scalars(query).all())}
@router.get("/payroll")
def payroll(_:User=Depends(require_admin),db:Session=Depends(get_db)): return {"success":True,"data":rows(db.scalars(select(Payroll)).all())}
@router.get("/employees")
def employees(_:User=Depends(require_admin),db:Session=Depends(get_db),department:str|None=None):
    query=select(Employee)
    if department: query=query.where(Employee.department==department)
    return {"success":True,"data":rows(db.scalars(query).all())}
@router.get("/attendance/monthly")
def monthly(_:User=Depends(require_admin),db:Session=Depends(get_db),year:int|None=None):
    query=select(Attendance.status,func.count(Attendance.id)).group_by(Attendance.status)
    return {"success":True,"data":[{"status":status,"count":count} for status,count in db.execute(query)]}
