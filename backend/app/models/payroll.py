from datetime import date, datetime
from sqlalchemy import Date, DateTime, ForeignKey, Integer, Numeric, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
class Payroll(Base):
    __tablename__ = "payroll"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    employee_id: Mapped[int] = mapped_column(ForeignKey("employees.id", ondelete="CASCADE"), index=True)
    basic_salary: Mapped[float] = mapped_column(Numeric(12, 2))
    allowances: Mapped[float] = mapped_column(Numeric(12, 2), default=0)
    deductions: Mapped[float] = mapped_column(Numeric(12, 2), default=0)
    gross_salary: Mapped[float] = mapped_column(Numeric(12, 2))
    net_salary: Mapped[float] = mapped_column(Numeric(12, 2))
    pay_period: Mapped[str] = mapped_column(String(30))
    payment_date: Mapped[date | None] = mapped_column(Date)
    salary_slip_url: Mapped[str | None] = mapped_column(String(500))
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    employee: Mapped["Employee"] = relationship(back_populates="payroll")
