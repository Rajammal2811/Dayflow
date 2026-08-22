import React, { useState } from 'react';
import { Search, Filter, Eye, Edit, Plus, CheckCircle, Mail, Phone } from 'lucide-react';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Table from '../../components/common/Table';
import Button from '../../components/Button';
import Modal from '../../components/common/Modal';
import FormField from '../../components/FormField';
import Input from '../../components/Input';
import { mockEmployeesList } from '../../data/employeesData';

const AdminEmployees = () => {
  const [employees, setEmployees] = useState(mockEmployeesList);
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [viewingEmp, setViewingEmp] = useState(null);
  const [editingEmp, setEditingEmp] = useState(null);
  const [editForm, setEditForm] = useState(null);

  // Filtered list
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = deptFilter === 'All' || emp.department === deptFilter;
    const matchesStatus = statusFilter === 'All' || emp.status === statusFilter;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const handleEditClick = (emp) => {
    setEditingEmp(emp);
    setEditForm({ ...emp });
  };

  const handleEditSave = (e) => {
    e.preventDefault();
    setEmployees((prev) =>
      prev.map((item) => (item.id === editForm.id ? { ...editForm } : item))
    );
    setEditingEmp(null);
  };

  const statusVariant = (status) => {
    switch (status) {
      case 'Active': return 'success';
      case 'On Leave': return 'warning';
      case 'Inactive': return 'danger';
      default: return 'neutral';
    }
  };

  const columns = [
    { title: 'Employee ID', key: 'id', render: (val) => <strong>{val}</strong> },
    {
      title: 'Name',
      key: 'name',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600, color: 'var(--color-text-dark)' }}>{val}</div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{row.email}</div>
        </div>
      ),
    },
    { title: 'Department', key: 'department' },
    { title: 'Designation', key: 'designation' },
    {
      title: 'Status',
      key: 'status',
      render: (status) => <Badge variant={statusVariant(status)}>{status}</Badge>,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, row) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button variant="ghost" className="btn-sm" onClick={() => setViewingEmp(row)}>
            <Eye size={14} /> View
          </Button>
          <Button variant="secondary" className="btn-sm" onClick={() => handleEditClick(row)}>
            <Edit size={14} /> Edit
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
          <h1 className="page-header-title">Employee Directory</h1>
          <p className="page-header-sub">Manage workforce profiles, departments, and employment status</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="input-wrapper filter-input" style={{ flex: 1 }}>
          <Search size={16} className="app-header-search-icon" />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '36px' }}
            placeholder="Search by name, ID, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-dark)' }}>Department:</label>
          <select
            className="form-select"
            style={{ width: '180px' }}
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
          >
            <option value="All">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Product & Design">Product & Design</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>

        <div className="filter-group">
          <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-dark)' }}>Status:</label>
          <select
            className="form-select"
            style={{ width: '140px' }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Employee List Table */}
      <Card title={`Employees List (${filteredEmployees.length})`} noPadding>
        <Table columns={columns} data={filteredEmployees} keyField="id" />
      </Card>

      {/* View Employee Modal */}
      {viewingEmp && (
        <Modal
          isOpen={!!viewingEmp}
          onClose={() => setViewingEmp(null)}
          title={`Employee Profile – ${viewingEmp.name}`}
        >
          <div className="form-grid-2" style={{ rowGap: '16px' }}>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Employee ID</span>
              <div style={{ fontWeight: 600, fontSize: '15px' }}>{viewingEmp.id}</div>
            </div>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Status</span>
              <div><Badge variant={statusVariant(viewingEmp.status)}>{viewingEmp.status}</Badge></div>
            </div>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Email</span>
              <div style={{ fontWeight: 600, fontSize: '15px' }}>{viewingEmp.email}</div>
            </div>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Department</span>
              <div style={{ fontWeight: 600, fontSize: '15px' }}>{viewingEmp.department}</div>
            </div>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Designation</span>
              <div style={{ fontWeight: 600, fontSize: '15px' }}>{viewingEmp.designation}</div>
            </div>
            <div>
              <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Joining Date</span>
              <div style={{ fontWeight: 600, fontSize: '15px' }}>{viewingEmp.joiningDate}</div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
            <Button variant="secondary" onClick={() => setViewingEmp(null)}>
              Close
            </Button>
          </div>
        </Modal>
      )}

      {/* Edit Employee Modal */}
      {editingEmp && (
        <Modal
          isOpen={!!editingEmp}
          onClose={() => setEditingEmp(null)}
          title={`Edit Employee – ${editingEmp.name}`}
        >
          <form onSubmit={handleEditSave}>
            <div className="form-grid-2">
              <FormField label="Full Name" required>
                <Input
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                />
              </FormField>
              <FormField label="Email Address" required>
                <Input
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                />
              </FormField>
              <FormField label="Department" required>
                <select
                  className="form-select"
                  value={editForm.department}
                  onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Product & Design">Product & Design</option>
                  <option value="Finance">Finance</option>
                  <option value="Marketing">Marketing</option>
                </select>
              </FormField>
              <FormField label="Designation" required>
                <Input
                  value={editForm.designation}
                  onChange={(e) => setEditForm({ ...editForm, designation: e.target.value })}
                />
              </FormField>
              <FormField label="Status" required>
                <select
                  className="form-select"
                  value={editForm.status}
                  onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                >
                  <option value="Active">Active</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </FormField>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
              <Button type="button" variant="secondary" onClick={() => setEditingEmp(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save Changes
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default AdminEmployees;
