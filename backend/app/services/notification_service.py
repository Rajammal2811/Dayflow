from app.models.notification import Notification

def create_notification(db, user_id, title, message, notification_type="INFO"):
    item = Notification(user_id=user_id, title=title, message=message, notification_type=notification_type)
    db.add(item); return item
