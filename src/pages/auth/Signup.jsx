import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Info } from 'lucide-react';
import Input from '../../components/Input';
import PasswordInput from '../../components/PasswordInput';
import FormField from '../../components/FormField';
import Button from '../../components/Button';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Employee', // Default role selection
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [generalError, setGeneralError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error as typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setGeneralError('');
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirm Password is required';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.role) {
      newErrors.role = 'Role selection is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setGeneralError('');

    if (!validateForm()) return;

    setLoading(true);

    // Simulate API registration (Frontend placeholder)
    setTimeout(() => {
      setLoading(false);
      
      if (formData.email.toLowerCase() === 'exists@dayflow.com') {
        setGeneralError('An account with this email address already exists.');
      } else {
        setSuccessMsg('Account registered successfully! Redirecting to sign in...');
        console.log('Registered user data:', formData);
        
        // Auto-redirect to login screen after 2.5 seconds
        setTimeout(() => {
          navigate('/login');
        }, 2500);
      }
    }, 1500);
  };

  return (
    <div className="auth-card">
      <div className="auth-header">
        <h2 className="auth-title">Create an account</h2>
        <p className="auth-subtitle">Get started by setting up your work credentials</p>
      </div>

      {successMsg && (
        <div className="alert alert-success" role="alert">
          <Info size={16} />
          <span>{successMsg}</span>
        </div>
      )}

      {generalError && (
        <div className="alert alert-error" role="alert">
          <Info size={16} />
          <span>{generalError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <FormField label="Full Name" htmlFor="fullName" required error={errors.fullName}>
          <Input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            disabled={loading}
            error={!!errors.fullName}
          />
        </FormField>

        <FormField label="Work Email Address" htmlFor="email" required error={errors.email}>
          <Input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john.doe@company.com"
            disabled={loading}
            error={!!errors.email}
          />
        </FormField>

        <FormField label="System Access Role" htmlFor="role" required error={errors.role}>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            disabled={loading}
            className={`form-input form-select ${errors.role ? 'input-error' : ''}`.trim()}
          >
            <option value="Employee">Employee (Standard View)</option>
            <option value="Admin">Admin (Management View)</option>
          </select>
        </FormField>

        <FormField label="Password" htmlFor="password" required error={errors.password}>
          <PasswordInput
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Minimum 6 characters"
            disabled={loading}
            error={!!errors.password}
          />
        </FormField>

        <FormField label="Confirm Password" htmlFor="confirmPassword" required error={errors.confirmPassword}>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter password"
            disabled={loading}
            error={!!errors.confirmPassword}
          />
        </FormField>

        <Button type="submit" variant="primary" fullWidth loading={loading}>
          <UserPlus size={16} style={{ marginRight: '8px' }} />
          Register Account
        </Button>
      </form>

      <div className="auth-form-footer">
        Already have an account?{' '}
        <Link to="/login" className="auth-redirect-link">
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default Signup;
