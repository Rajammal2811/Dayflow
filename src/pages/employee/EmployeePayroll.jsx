import React, { useState } from 'react';
import { DollarSign, FileText, Download, Eye, CheckCircle, Info } from 'lucide-react';
import Card from '../../components/common/Card';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Table from '../../components/common/Table';
import Button from '../../components/Button';
import Modal from '../../components/common/Modal';
import { mockSalarySummary, mockEmployeePayslips } from '../../data/payrollData';
import { mockCurrentEmployee } from '../../data/employeesData';

const EmployeePayroll = () => {
  const [selectedPayslip, setSelectedPayslip] = useState(null);

  const handleDownload = (payslip) => {
    alert(`Downloading Payslip PDF for ${payslip.month} (${payslip.id})... [UI Mock Action]`);
  };

  const columns = [
    { title: 'Pay Period', key: 'month', render: (val) => <strong>{val}</strong> },
    { title: 'Pay Date', key: 'payDate' },
    { title: 'Basic Salary', key: 'basic', render: (val) => `₹${val.toLocaleString()}` },
    { title: 'Allowances', key: 'allowances', render: (val) => `₹${val.toLocaleString()}` },
    { title: 'Deductions', key: 'deductions', render: (val) => `₹${val.toLocaleString()}` },
    { title: 'Net Salary', key: 'netSalary', render: (val) => <strong style={{ color: 'var(--color-primary-dark)' }}>₹{val.toLocaleString()}</strong> },
    { title: 'Status', key: 'status', render: (status) => <Badge variant="success">{status}</Badge> },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, row) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button variant="ghost" className="btn-sm" onClick={() => setSelectedPayslip(row)}>
            <Eye size={14} /> Details
          </Button>
          <Button variant="secondary" className="btn-sm" onClick={() => handleDownload(row)}>
            <Download size={14} /> Slip
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-header-title">My Payroll & Payslips</h1>
          <p className="page-header-sub">Review monthly compensation breakdown and download payslip receipts</p>
        </div>
        <Button variant="primary" onClick={() => handleDownload(mockEmployeePayslips[0])}>
          <Download size={16} /> Download Latest Payslip
        </Button>
      </div>

      {/* Salary Summary Cards */}
      <div className="grid-stats-4">
        <StatCard
          icon={DollarSign}
          label="Basic Salary"
          value={`₹${mockSalarySummary.basic.toLocaleString()}`}
          subtext="Monthly base pay"
          color="blue"
        />
        <StatCard
          icon={DollarSign}
          label="Allowances"
          value={`+₹${mockSalarySummary.allowances.toLocaleString()}`}
          subtext="HRA + Special allowances"
          color="green"
        />
        <StatCard
          icon={DollarSign}
          label="Deductions"
          value={`-₹${mockSalarySummary.deductions.toLocaleString()}`}
          subtext="PF + Tax withholding"
          color="red"
        />
        <StatCard
          icon={CheckCircle}
          label="Net Take-Home"
          value={`₹${mockSalarySummary.netSalary.toLocaleString()}`}
          subtext={`${mockSalarySummary.payPeriod} · Credited`}
          color="purple"
        />
      </div>

      {/* Payslips History Table */}
      <Card
        title="Payroll History & Payslips"
        subtitle="Monthly salary statements processed by finance"
        noPadding
      >
        <Table columns={columns} data={mockEmployeePayslips} keyField="id" />
      </Card>

      {/* Payslip View Modal */}
      {selectedPayslip && (
        <Modal
          isOpen={!!selectedPayslip}
          onClose={() => setSelectedPayslip(null)}
          title={`Salary Slip Detail – ${selectedPayslip.month}`}
        >
          <div style={{ backgroundColor: 'var(--color-bg-page)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Employee Name:</span>
              <strong style={{ fontSize: '13px' }}>{mockCurrentEmployee.fullName}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Employee ID:</span>
              <strong style={{ fontSize: '13px' }}>{mockCurrentEmployee.id}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Pay Period:</span>
              <strong style={{ fontSize: '13px' }}>{selectedPayslip.month}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--color-border)' }}>
              <span>Basic Salary</span>
              <strong>₹{selectedPayslip.basic.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ color: 'var(--color-success)' }}>Allowances (HRA/TA/Special)</span>
              <strong style={{ color: 'var(--color-success)' }}>+₹{selectedPayslip.allowances.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ color: 'var(--color-error)' }}>Deductions (PF/Tax)</span>
              <strong style={{ color: 'var(--color-error)' }}>-₹{selectedPayslip.deductions.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', fontSize: '16px', fontWeight: 700 }}>
              <span>Net Pay</span>
              <span style={{ color: 'var(--color-primary-dark)' }}>₹{selectedPayslip.netSalary.toLocaleString()}</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
            <Button variant="secondary" onClick={() => setSelectedPayslip(null)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => handleDownload(selectedPayslip)}>
              <Download size={16} /> Download PDF Slip
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default EmployeePayroll;
