from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user, require_admin
from app.models import Document, User
from app.schemas.document import DocumentCreate, DocumentResponse
router=APIRouter(prefix="/documents",tags=["Documents"])
@router.get("/me",response_model=list[DocumentResponse])
def mine(user=Depends(get_current_user),db:Session=Depends(get_db)):
    if not user.employee: raise HTTPException(404,"Employee profile not found")
    return db.scalars(select(Document).where(Document.employee_id==user.employee.id)).all()
@router.get("/{employee_id}",response_model=list[DocumentResponse])
def employee_docs(employee_id:int,_:User=Depends(require_admin),db:Session=Depends(get_db)): return db.scalars(select(Document).where(Document.employee_id==employee_id)).all()
@router.post("",response_model=DocumentResponse,status_code=201)
def add(payload:DocumentCreate,_:User=Depends(require_admin),db:Session=Depends(get_db)):
    item=Document(**payload.model_dump());db.add(item);db.commit();db.refresh(item);return item
@router.delete("/{document_id}",status_code=204)
def delete(document_id:int,_:User=Depends(require_admin),db:Session=Depends(get_db)):
    item=db.get(Document,document_id)
    if not item: raise HTTPException(404,"Document not found")
    db.delete(item);db.commit()
