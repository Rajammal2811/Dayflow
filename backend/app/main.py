from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import Base, engine
from app import models
from app.api.routes import auth, employees, attendance, leaves, payroll, documents, notifications, dashboard, reports, admin

app = FastAPI(title="Dayflow HRMS API", version="1.0.0", description="Production-ready Human Resource Management REST API")
app.add_middleware(CORSMiddleware, allow_origins=[settings.frontend_url], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
for module in (auth, employees, attendance, leaves, payroll, documents, notifications, dashboard, reports, admin): app.include_router(module.router, prefix="/api/v1")

@app.on_event("startup")
def startup():
    Base.metadata.create_all(bind=engine)

@app.get("/health", tags=["Admin"])
def health(): return {"success": True, "message": "Dayflow API is healthy", "data": {}}
