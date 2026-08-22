from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select, update
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models import Notification
from app.schemas.notification import NotificationResponse
router=APIRouter(prefix="/notifications",tags=["Notifications"])
@router.get("",response_model=list[NotificationResponse])
def list_notifications(user=Depends(get_current_user),db:Session=Depends(get_db)): return db.scalars(select(Notification).where(Notification.user_id==user.id).order_by(Notification.created_at.desc())).all()
@router.put("/{notification_id}/read",response_model=NotificationResponse)
def mark_read(notification_id:int,user=Depends(get_current_user),db:Session=Depends(get_db)):
    item=db.scalar(select(Notification).where(Notification.id==notification_id,Notification.user_id==user.id))
    if not item: raise HTTPException(404,"Notification not found")
    item.is_read=True;db.commit();db.refresh(item);return item
@router.post("/read-all")
def read_all(user=Depends(get_current_user),db:Session=Depends(get_db)):
    db.execute(update(Notification).where(Notification.user_id==user.id).values(is_read=True));db.commit();return {"success":True,"message":"Notifications marked as read","data":{}}
