from datetime import date
from pydantic import BaseModel, Field
class LeaveCreate(BaseModel):
    leave_type: str; start_date: date; end_date: date; reason: str = Field(min_length=1, max_length=1000)
class LeaveDecision(BaseModel):
    comment: str | None = None
class LeaveResponse(BaseModel):
    id: int; employee_id: int; leave_type: str; start_date: date; end_date: date; reason: str; status: str; admin_comment: str | None; approved_by: int | None
    model_config = {"from_attributes": True}
