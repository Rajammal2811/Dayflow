import os
import sys
from pathlib import Path
os.environ["DATABASE_URL"] = "sqlite:///./test_dayflow.db"
sys.path.insert(0, str(Path(__file__).parents[1]))
from fastapi.testclient import TestClient
from app.main import app
from app.core.database import Base, engine
Base.metadata.drop_all(engine); Base.metadata.create_all(engine)
client=TestClient(app)

def test_auth_profile_attendance_leave_and_role_guard():
    response=client.post('/api/v1/auth/register',json={'employee_id':'E-100','email':'e100@example.com','password':'StrongPass1','role':'employee'})
    assert response.status_code==201
    user_id=response.json()['id']
    token=client.post('/api/v1/auth/verify-email',json={'token': __import__('app.core.security',fromlist=['create_token']).create_token(str(user_id))}).json()
    assert token['is_verified'] is True
    login=client.post('/api/v1/auth/login',json={'email':'e100@example.com','password':'StrongPass1'})
    assert login.status_code==200
    headers={'Authorization':f"Bearer {login.json()['access_token']}"}
    assert client.get('/api/v1/employees/me',headers=headers).status_code==200
    assert client.post('/api/v1/attendance/check-in',headers=headers).status_code==200
    assert client.post('/api/v1/attendance/check-in',headers=headers).status_code==409
    assert client.get('/api/v1/payroll',headers=headers).status_code==403
    leave=client.post('/api/v1/leaves',headers=headers,json={'leave_type':'PAID','start_date':'2030-01-01','end_date':'2030-01-02','reason':'Vacation'})
    assert leave.status_code==201
