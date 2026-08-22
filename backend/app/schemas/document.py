from datetime import datetime
from pydantic import BaseModel
class DocumentCreate(BaseModel):
    employee_id: int; document_name: str; document_type: str; file_url: str
class DocumentResponse(DocumentCreate):
    id: int; uploaded_at: datetime
    model_config = {"from_attributes": True}
