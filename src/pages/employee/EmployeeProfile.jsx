import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Briefcase, DollarSign, Edit3, Save, X, CheckCircle, Shield } from 'lucide-react';
import Card from '../../components/common/Card';
import FormField from '../../components/FormField';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Badge from '../../components/common/Badge';
import { mockCurrentEmployee } from '../../data/employeesData';

const EmployeeProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({ ...mockCurrentEmployee });
  const [formData, setFormData] = useState({ ...mockCurrentEmployee });
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfileData({ ...formData });
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleCancel = () => {
    setFormData({ ...profileData });
    setIsEditing(false);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-header-title">My Profile</h1>
          <p className="page-header-sub">View and update your personal and employment details</p>
        </div>
        <div>
          {!isEditing ? (
            <Button variant="primary" onClick={() => setIsEditing(true)}>
              <Edit3 size={16} /> Edit Profile
            </Button>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button variant="secondary" onClick={handleCancel}>
                <X size={16} /> Cancel
              </Button>
              <Button variant="success" onClick={handleSave}>
                <Save size={16} /> Save Changes
              </Button>
            </div>
          )}
        </div>
      </div>

      {saveSuccess && (
        <div className="alert alert-success">
          <CheckCircle size={16} /> Profile changes saved successfully (Frontend state updated).
        </div>
      )}

      {/* Main Profile Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '24px' }}>
        
        {/* Left Column: Avatar & Quick Overview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div
                style={{
                  width: '96px',
                  height: '96px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--color-primary-light), var(--color-primary))',
                  color: '#ffffff',
                  fontSize: '32px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px',
                  boxShadow: 'var(--shadow-md)'
                }}
              >
                {profileData.avatar}
              </div>
              <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-text-dark)', marginBottom: '4px' }}>
                {profileData.fullName}
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '12px' }}>
                {profileData.designation}
              </p>
              <Badge variant="success" icon={CheckCircle}>
                {profileData.status}
              </Badge>

              <div style={{ width: '100%', borderTop: '1px solid var(--color-border)', marginTop: '20px', paddingTop: '16px', textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--color-text-main)', marginBottom: '10px' }}>
                  <Mail size={16} style={{ color: 'var(--color-primary-light)' }} />
                  <span>{profileData.email}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--color-text-main)', marginBottom: '10px' }}>
                  <Phone size={16} style={{ color: 'var(--color-primary-light)' }} />
                  <span>{profileData.phone}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--color-text-main)' }}>
                  <MapPin size={16} style={{ color: 'var(--color-primary-light)' }} />
                  <span>{profileData.workLocation}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Detailed Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Personal Information */}
          <Card title="Personal Information" subtitle="Your core personal details">
            {isEditing ? (
              <form onSubmit={handleSave}>
                <div className="form-grid-2">
                  <FormField label="First Name" required>
                    <Input name="firstName" value={formData.firstName} onChange={handleInputChange} />
                  </FormField>
                  <FormField label="Last Name" required>
                    <Input name="lastName" value={formData.lastName} onChange={handleInputChange} />
                  </FormField>
                  <FormField label="Email Address" required>
                    <Input type="email" name="email" value={formData.email} onChange={handleInputChange} />
                  </FormField>
                  <FormField label="Phone Number" required>
                    <Input name="phone" value={formData.phone} onChange={handleInputChange} />
                  </FormField>
                  <FormField label="Date of Birth" required>
                    <Input type="date" name="dob" value={formData.dob} onChange={handleInputChange} />
                  </FormField>
                  <FormField label="Full Residential Address">
                    <Input name="address" value={formData.address} onChange={handleInputChange} />
                  </FormField>
                </div>
              </form>
            ) : (
              <div className="form-grid-2" style={{ rowGap: '20px' }}>
                <div>
                  <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Full Name</label>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)' }}>{profileData.fullName}</div>
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Email Address</label>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)' }}>{profileData.email}</div>
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Phone Number</label>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)' }}>{profileData.phone}</div>
                </div>
                <div>
                  <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Date of Birth</label>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)' }}>{profileData.dob}</div>
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Residential Address</label>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)' }}>{profileData.address}</div>
                </div>
              </div>
            )}
          </Card>

          {/* Job Information */}
          <Card title="Job Information" subtitle="Workplace role and employment details">
            <div className="form-grid-2" style={{ rowGap: '20px' }}>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Employee ID</label>
                <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)' }}>{profileData.id}</div>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Department</label>
                <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)' }}>{profileData.department}</div>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Designation</label>
                <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)' }}>{profileData.designation}</div>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Joining Date</label>
                <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)' }}>{profileData.joiningDate}</div>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Employment Type</label>
                <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)' }}>{profileData.employmentType}</div>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Reporting Manager</label>
                <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text-dark)' }}>{profileData.manager}</div>
              </div>
            </div>
          </Card>

          {/* Salary Information */}
          <Card title="Salary Information" subtitle="Current compensation structure">
            <div className="grid-stats-4" style={{ marginBottom: 0 }}>
              <div style={{ backgroundColor: 'var(--color-bg-page)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Basic Salary</span>
                <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text-dark)', marginTop: '4px' }}>
                  ₹{profileData.salary.basic.toLocaleString()}
                </div>
              </div>
              <div style={{ backgroundColor: 'var(--color-bg-page)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Allowances</span>
                <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-success)', marginTop: '4px' }}>
                  +₹{profileData.salary.allowances.toLocaleString()}
                </div>
              </div>
              <div style={{ backgroundColor: 'var(--color-bg-page)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Deductions</span>
                <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-error)', marginTop: '4px' }}>
                  -₹{profileData.salary.deductions.toLocaleString()}
                </div>
              </div>
              <div style={{ backgroundColor: 'var(--color-primary-soft)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid #bfdbfe' }}>
                <span style={{ fontSize: '12px', color: 'var(--color-primary-dark)', fontWeight: 600 }}>Net Salary</span>
                <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-primary-dark)', marginTop: '4px' }}>
                  ₹{profileData.salary.netSalary.toLocaleString()}
                </div>
              </div>
            </div>
          </Card>

        </div>

      </div>
    </div>
  );
};

export default EmployeeProfile;
