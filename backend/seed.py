import os
from app.core.database import SessionLocal, Base, engine
from app.core.security import hash_password
from app.models import Employee, User

def main():
    Base.metadata.create_all(bind=engine)
    admin_password=os.getenv("SEED_ADMIN_PASSWORD") or os.getenv("SEED_ADMIN_PASSWORD", "")
    employee_password=os.getenv("SEED_EMPLOYEE_PASSWORD") or os.getenv("SEED_EMPLOYEE_PASSWORD", "")
    if not admin_password or not employee_password: raise RuntimeError("Set SEED_ADMIN_PASSWORD and SEED_EMPLOYEE_PASSWORD")
    db=SessionLocal()
    try:
        if db.query(User).filter_by(email="admin@dayflow.com").first(): return
        admin=User(employee_id="ADMIN-001",email="admin@dayflow.com",password_hash=hash_password(admin_password),role="hr",is_verified=True)
        db.add(admin)
        for number in range(1,4):
            user=User(employee_id=f"EMP-{number:03}",email=f"employee{number}@dayflow.com",password_hash=hash_password(employee_password),role="employee",is_verified=True)
            db.add(user);db.flush();db.add(Employee(user_id=user.id,first_name=f"Employee{number}",last_name="Dayflow",department="Operations",designation="Associate"))
        db.commit()
    finally: db.close()
if __name__ == "__main__": main()
