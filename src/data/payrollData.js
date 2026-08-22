export const mockSalarySummary = {
  basic: 50000,
  allowances: 35000,
  deductions: 13750,
  netSalary: 71250,
  payPeriod: 'July 2026',
  payDate: '2026-08-01',
  currency: '₹',
  status: 'Credited'
};

export const mockEmployeePayslips = [
  { id: 'PAY-2026-07', month: 'July 2026', payDate: '2026-08-01', basic: 50000, allowances: 35000, deductions: 13750, netSalary: 71250, status: 'Credited' },
  { id: 'PAY-2026-06', month: 'June 2026', payDate: '2026-07-01', basic: 50000, allowances: 35000, deductions: 13750, netSalary: 71250, status: 'Credited' },
  { id: 'PAY-2026-05', month: 'May 2026', payDate: '2026-06-01', basic: 50000, allowances: 35000, deductions: 13750, netSalary: 71250, status: 'Credited' },
  { id: 'PAY-2026-04', month: 'April 2026', payDate: '2026-05-01', basic: 50000, allowances: 35000, deductions: 13750, netSalary: 71250, status: 'Credited' },
  { id: 'PAY-2026-03', month: 'March 2026', payDate: '2026-04-01', basic: 45000, allowances: 30000, deductions: 12000, netSalary: 63000, status: 'Credited' },
];

export const mockAdminPayrollList = [
  { id: 'PAY-EMP-042', empId: 'EMP-2024-0042', name: 'Rajammal S.', department: 'Engineering', designation: 'Software Engineer', basic: 50000, allowances: 35000, deductions: 13750, netSalary: 71250, status: 'Processed' },
  { id: 'PAY-EMP-018', empId: 'EMP-2024-0018', name: 'Ananya Sharma', department: 'Human Resources', designation: 'HR Lead', basic: 60000, allowances: 40000, deductions: 16000, netSalary: 84000, status: 'Processed' },
  { id: 'PAY-EMP-029', empId: 'EMP-2024-0029', name: 'Vikramaditya Roy', department: 'Engineering', designation: 'Senior Frontend Dev', basic: 75000, allowances: 45000, deductions: 20000, netSalary: 100000, status: 'Processed' },
  { id: 'PAY-EMP-055', empId: 'EMP-2024-0055', name: 'Priya Sundaram', department: 'Product & Design', designation: 'UI/UX Designer', basic: 48000, allowances: 30000, deductions: 12000, netSalary: 66000, status: 'Processed' },
  { id: 'PAY-EMP-062', empId: 'EMP-2024-0062', name: 'Karthik Raja', department: 'Finance', designation: 'Financial Analyst', basic: 52000, allowances: 32000, deductions: 13000, netSalary: 71000, status: 'Pending' },
  { id: 'PAY-EMP-071', empId: 'EMP-2024-0071', name: 'Meera Deshmukh', department: 'Marketing', designation: 'Content Strategist', basic: 40000, allowances: 20000, deductions: 8000, netSalary: 52000, status: 'Processed' },
];
