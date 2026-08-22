from datetime import date
from pydantic import BaseModel, Field
class PayrollCreate(BaseModel):
    employee_id: int; basic_salary: float = Field(ge=0); allowances: float = Field(default=0, ge=0); deductions: float = Field(default=0, ge=0); pay_period: str; payment_date: date | None = None; salary_slip_url: str | None = None
class PayrollResponse(BaseModel):
    id: int; employee_id: int; basic_salary: float; allowances: float; deductions: float; gross_salary: float; net_salary: float; pay_period: str; payment_date: date | None; salary_slip_url: str | None
    model_config = {"from_attributes": True}
