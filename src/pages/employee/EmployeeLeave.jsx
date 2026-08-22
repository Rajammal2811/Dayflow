import React, { useState } from 'react';
import { Calendar, Plus, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import Card from '../../components/common/Card';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Table from '../../components/common/Table';
import Button from '../../components/Button';
import FormField from '../../components/FormField';
import Input from '../../components/Input';
import Modal from '../../components/common/Modal';
import { mockLeaveBalances, mockEmployeeLeaveRequests } from '../../data/leaveData';

const EmployeeLeave = () => {
  const [requests, setRequests] = useState(mockEmployeeLeaveRequests);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    leaveType: 'Annual Leave',
    startDate: '',
    endDate: '',
    reason: '',
  });
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.endDate) newErrors.endDate = 'End date is required';
    if (formData.startDate && formData.endDate && new Date(formData.startDate) > new Date(formData.endDate)) {
      newErrors.endDate = 'End date cannot be earlier than start date';
    }
    if (!formData.reason.trim()) newErrors.reason = 'Please state a reason for your leave';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const newRequest = {
      id: `LV-2026-${(requests.length + 1).toString().padStart(3, '0')}`,
      type: formData.leaveType,
      startDate: formData.startDate,
      endDate: formData.endDate,
      days: diffDays,
      reason: formData.reason,
      status: 'Pending',
      appliedOn: new Date().toISOString().split('T')[0],
      comments: '',
    };

    setRequests([newRequest, ...requests]);
    setIsApplyModalOpen(false);
    setFormData({ leaveType: 'Annual Leave', startDate: '', endDate: '', reason: '' });
    setSuccessMsg('Leave application submitted successfully for manager approval.');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const statusVariant = (status) => {
    switch (status) {
      case 'Approved': return 'success';
      case 'Pending': return 'warning';
      case 'Rejected': return 'danger';
      default: return 'neutral';
    }
  };

  const columns = [
    { title: 'Leave ID', key: 'id', render: (val) => <strong>{val}</strong> },
    { title: 'Type', key: 'type' },
    { title: 'Start Date', key: 'startDate' },
    { title: 'End Date', key: 'endDate' },
    { title: 'Days', key: 'days', render: (val) => `${val} day(s)` },
    { title: 'Reason', key: 'reason' },
    {
      title: 'Status',
      key: 'status',
      render: (status) => <Badge variant={statusVariant(status)}>{status}</Badge>,
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-header-title">Leave Management</h1>
          <p className="page-header-sub">Track leave quota balances and submit time-off requests</p>
        </div>
        <Button variant="primary" onClick={() => setIsApplyModalOpen(true)}>
          <Plus size={16} /> Apply for Leave
        </Button>
      </div>

      {successMsg && (
        <div className="alert alert-success">
          <CheckCircle size={16} /> {successMsg}
        </div>
      )}

      {/* Leave Balances Grid */}
      <div className="grid-stats-4">
        {mockLeaveBalances.map((item) => (
          <StatCard
            key={item.id}
            icon={Calendar}
            label={item.type}
            value={`${item.remaining} Days`}
            subtext={`${item.used} of ${item.total} days used`}
            color={item.type.includes('Annual') ? 'blue' : item.type.includes('Sick') ? 'green' : 'orange'}
          />
        ))}
      </div>

      {/* Leave History Table */}
      <Card
        title="My Leave Requests History"
        subtitle="List of all submitted, approved, and pending requests"
        noPadding
      >
        <Table columns={columns} data={requests} keyField="id" />
      </Card>

      {/* Apply Leave Modal */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title="Apply for Leave"
      >
        <form onSubmit={handleFormSubmit}>
          <FormField label="Leave Type" required>
            <select
              className="form-select"
              name="leaveType"
              value={formData.leaveType}
              onChange={handleInputChange}
            >
              <option value="Annual Leave">Annual Leave</option>
              <option value="Sick Leave">Sick Leave</option>
              <option value="Casual Leave">Casual Leave</option>
              <option value="Maternity/Paternity">Maternity/Paternity</option>
            </select>
          </FormField>

          <div className="form-grid-2">
            <FormField label="Start Date" required error={errors.startDate}>
              <Input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                error={!!errors.startDate}
              />
            </FormField>
            <FormField label="End Date" required error={errors.endDate}>
              <Input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleInputChange}
                error={!!errors.endDate}
              />
            </FormField>
          </div>

          <FormField label="Reason for Leave" required error={errors.reason}>
            <textarea
              className={`form-textarea ${errors.reason ? 'input-error' : ''}`}
              name="reason"
              placeholder="Provide a brief explanation..."
              value={formData.reason}
              onChange={handleInputChange}
            />
            {errors.reason && <div className="form-error">{errors.reason}</div>}
          </FormField>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
            <Button type="button" variant="secondary" onClick={() => setIsApplyModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Submit Request
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default EmployeeLeave;
