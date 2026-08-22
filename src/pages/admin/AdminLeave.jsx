import React, { useState } from 'react';
import { Calendar, CheckCircle, XCircle, Clock, MessageSquare } from 'lucide-react';
import Card from '../../components/common/Card';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Table from '../../components/common/Table';
import Button from '../../components/Button';
import Modal from '../../components/common/Modal';
import FormField from '../../components/FormField';
import { mockAdminLeaveRequests } from '../../data/leaveData';

const AdminLeave = () => {
  const [leaveRequests, setLeaveRequests] = useState(mockAdminLeaveRequests);
  const [selectedTab, setSelectedTab] = useState('All'); // 'All', 'Pending', 'Approved', 'Rejected'
  const [reviewingReq, setReviewingReq] = useState(null);
  const [adminComment, setAdminComment] = useState('');

  const pendingCount = leaveRequests.filter((r) => r.status === 'Pending').length;
  const approvedCount = leaveRequests.filter((r) => r.status === 'Approved').length;
  const rejectedCount = leaveRequests.filter((r) => r.status === 'Rejected').length;

  const filteredRequests = leaveRequests.filter((req) => {
    if (selectedTab === 'All') return true;
    return req.status === selectedTab;
  });

  const handleOpenReview = (req) => {
    setReviewingReq(req);
    setAdminComment(req.comments || '');
  };

  const handleUpdateStatus = (newStatus) => {
    setLeaveRequests((prev) =>
      prev.map((item) =>
        item.id === reviewingReq.id
          ? { ...item, status: newStatus, comments: adminComment }
          : item
      )
    );
    setReviewingReq(null);
    setAdminComment('');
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
    {
      title: 'Employee',
      key: 'employee',
      render: (val, row) => (
        <div>
          <strong style={{ color: 'var(--color-text-dark)' }}>{val}</strong>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{row.empId} · {row.department}</div>
        </div>
      ),
    },
    { title: 'Leave Type', key: 'type' },
    { title: 'Start Date', key: 'startDate' },
    { title: 'End Date', key: 'endDate' },
    { title: 'Days', key: 'days', render: (val) => `${val} day(s)` },
    { title: 'Reason', key: 'reason' },
    {
      title: 'Status',
      key: 'status',
      render: (status) => <Badge variant={statusVariant(status)}>{status}</Badge>,
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, row) => (
        <Button variant="secondary" className="btn-sm" onClick={() => handleOpenReview(row)}>
          {row.status === 'Pending' ? 'Review Request' : 'View Details'}
        </Button>
      ),
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-header-title">Leave Approval Management</h1>
          <p className="page-header-sub">Approve, reject, and review employee time-off requests</p>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid-stats-3">
        <StatCard
          icon={Clock}
          label="Pending Requests"
          value={pendingCount}
          subtext="Requires admin decision"
          color="orange"
        />
        <StatCard
          icon={CheckCircle}
          label="Approved Requests"
          value={approvedCount}
          subtext="Granted time off"
          color="green"
        />
        <StatCard
          icon={XCircle}
          label="Rejected Requests"
          value={rejectedCount}
          subtext="Declined requests"
          color="red"
        />
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {['All', 'Pending', 'Approved', 'Rejected'].map((tab) => (
          <Button
            key={tab}
            variant={selectedTab === tab ? 'primary' : 'secondary'}
            onClick={() => setSelectedTab(tab)}
          >
            {tab} Requests
          </Button>
        ))}
      </div>

      {/* Leave Requests Table */}
      <Card title={`Leave Requests (${filteredRequests.length})`} noPadding>
        <Table columns={columns} data={filteredRequests} keyField="id" />
      </Card>

      {/* Review Modal */}
      {reviewingReq && (
        <Modal
          isOpen={!!reviewingReq}
          onClose={() => setReviewingReq(null)}
          title={`Review Leave Request – ${reviewingReq.id}`}
        >
          <div style={{ backgroundColor: 'var(--color-bg-page)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Employee:</span>
              <strong style={{ fontSize: '13px' }}>{reviewingReq.employee} ({reviewingReq.empId})</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Department:</span>
              <strong style={{ fontSize: '13px' }}>{reviewingReq.department}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Leave Type & Duration:</span>
              <strong style={{ fontSize: '13px' }}>{reviewingReq.type} ({reviewingReq.days} days)</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>Dates:</span>
              <strong style={{ fontSize: '13px' }}>{reviewingReq.startDate} to {reviewingReq.endDate}</strong>
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-dark)', display: 'block', marginBottom: '4px' }}>
              Reason Provided by Employee:
            </label>
            <div style={{ padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', fontSize: '14px', fontStyle: 'italic' }}>
              "{reviewingReq.reason}"
            </div>
          </div>

          <FormField label="Admin Decision Comments">
            <textarea
              className="form-textarea"
              placeholder="Add feedback or approval notes..."
              value={adminComment}
              onChange={(e) => setAdminComment(e.target.value)}
            />
          </FormField>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
            <Button variant="secondary" onClick={() => setReviewingReq(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => handleUpdateStatus('Rejected')}>
              <XCircle size={16} /> Reject
            </Button>
            <Button variant="success" onClick={() => handleUpdateStatus('Approved')}>
              <CheckCircle size={16} /> Approve
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AdminLeave;
