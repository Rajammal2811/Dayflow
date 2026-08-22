def calculate_salary(basic_salary: float, allowances: float = 0, deductions: float = 0):
    gross = basic_salary + allowances
    return {"gross_salary": gross, "net_salary": gross - deductions}
