from datetime import date, datetime
from pydantic import BaseModel
class AttendanceUpdate(BaseModel):
    status: str | None = None; remarks: str | None = None; check_in: datetime | None = None; check_out: datetime | None = None
class AttendanceResponse(BaseModel):
    id: int; employee_id: int; date: date; check_in: datetime | None; check_out: datetime | None; status: str; working_hours: float | None; remarks: str | None
    model_config = {"from_attributes": True}
