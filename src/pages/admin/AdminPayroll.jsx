import React, { useState } from 'react';
import { DollarSign, Edit, Eye, CheckCircle, TrendingUp } from 'lucide-react';
import Card from '../../components/common/Card';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Table from '../../components/common/Table';
import Button from '../../components/Button';
import Modal from '../../components/common/Modal';
import FormField from '../../components/FormField';
import Input from '../../components/Input';
import { mockAdminPayrollList } from '../../data/payrollData';
import { mockReportsData } from '../../data/reportsData';

const AdminPayroll = () => {
  const [payrollList, setPayrollList] = useState(mockAdminPayrollList);
  const [editingItem, setEditingItem] = useState(null);
  const [salaryForm, setSalaryForm] = useState({ basic: 0, allowances: 0, deductions: 0 });

  const totalPayroll = payrollList.reduce((acc, curr) => acc + curr.netSalary, 0);

  const handleEditClick = (item) => {
    setEditingItem(item);
    setSalaryForm({
      basic: item.basic,
      allowances: item.allowances,
      deductions: item.deductions,
    });
  };

  const calculateNet = () => {
    const b = Number(salaryForm.basic) || 0;
    const a = Number(salaryForm.allowances) || 0;
    const d = Number(salaryForm.deductions) || 0;
    return b + a - d;
  };

  const handleSaveSalary = (e) => {
    e.preventDefault();
    const net = calculateNet();
    setPayrollList((prev) =>
      prev.map((p) =>
        p.id === editingItem.id
          ? {
              ...p,
              basic: Number(salaryForm.basic),
              allowances: Number(salaryForm.allowances),
              deductions: Number(salaryForm.deductions),
              netSalary: net,
            }
          : p
      )
    );
    setEditingItem(null);
  };

  const columns = [
    {
      title: 'Employee',
      key: 'name',
      render: (val, row) => (
        <div>
          <strong style={{ color: 'var(--color-text-dark)' }}>{val}</strong>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{row.empId} · {row.department}</div>
        </div>
      ),
    },
    { title: 'Basic Salary', key: 'basic', render: (val) => `₹${val.toLocaleString()}` },
    { title: 'Allowances', key: 'allowances', render: (val) => <span style={{ color: 'var(--color-success)' }}>+₹{val.toLocaleString()}</span> },
    { title: 'Deductions', key: 'deductions', render: (val) => <span style={{ color: 'var(--color-error)' }}>-₹{val.toLocaleString()}</span> },
    { title: 'Net Salary', key: 'netSalary', render: (val) => <strong style={{ color: 'var(--color-primary-dark)' }}>₹{val.toLocaleString()}</strong> },
    {
      title: 'Status',
      key: 'status',
      render: (status) => <Badge variant={status === 'Processed' ? 'success' : 'warning'}>{status}</Badge>,
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, row) => (
        <Button variant="secondary" className="btn-sm" onClick={() => handleEditClick(row)}>
          <Edit size={14} /> Edit Structure
        </Button>
      ),
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-header-title">Payroll Management</h1>
          <p className="page-header-sub">Configure salary structures, allowances, and monthly compensation</p>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid-stats-3">
        <StatCard
          icon={DollarSign}
          label="Total Monthly Payroll"
          value={`₹${totalPayroll.toLocaleString()}`}
          subtext="Net salary payout for current cycle"
          color="blue"
        />
        <StatCard
          icon={TrendingUp}
          label="Average Employee Salary"
          value={`₹${Math.round(totalPayroll / payrollList.length).toLocaleString()}`}
          subtext="Across all departments"
          color="purple"
        />
        <StatCard
          icon={CheckCircle}
          label="Processed Salaries"
          value={`${payrollList.filter((p) => p.status === 'Processed').length}/${payrollList.length}`}
          subtext="Payroll status"
          color="green"
        />
      </div>

      {/* Salary Structure Table */}
      <Card title={`Employee Payroll List (${payrollList.length})`} noPadding>
        <Table columns={columns} data={payrollList} keyField="id" />
      </Card>

      {/* Edit Salary Modal */}
      {editingItem && (
        <Modal
          isOpen={!!editingItem}
          onClose={() => setEditingItem(null)}
          title={`Edit Salary Structure – ${editingItem.name}`}
        >
          <form onSubmit={handleSaveSalary}>
            <div className="form-grid-3">
              <FormField label="Basic Salary (₹)" required>
                <Input
                  type="number"
                  value={salaryForm.basic}
                  onChange={(e) => setSalaryForm({ ...salaryForm, basic: e.target.value })}
                />
              </FormField>
              <FormField label="Allowances (HRA/TA) (₹)" required>
                <Input
                  type="number"
                  value={salaryForm.allowances}
                  onChange={(e) => setSalaryForm({ ...salaryForm, allowances: e.target.value })}
                />
              </FormField>
              <FormField label="Deductions (PF/Tax) (₹)" required>
                <Input
                  type="number"
                  value={salaryForm.deductions}
                  onChange={(e) => setSalaryForm({ ...salaryForm, deductions: e.target.value })}
                />
              </FormField>
            </div>

            <div style={{
              backgroundColor: 'var(--color-primary-soft)',
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid #bfdbfe',
              marginTop: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <span style={{ fontWeight: 600, color: 'var(--color-text-dark)' }}>Calculated Net Salary:</span>
              <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                ₹{calculateNet().toLocaleString()}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
              <Button type="button" variant="secondary" onClick={() => setEditingItem(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save Salary Structure
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default AdminPayroll;
