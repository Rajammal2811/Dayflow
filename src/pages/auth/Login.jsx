import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Info } from 'lucide-react';
import Input from '../../components/Input';
import PasswordInput from '../../components/PasswordInput';
import FormField from '../../components/FormField';
import Button from '../../components/Button';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [generalError, setGeneralError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear field-specific error as they type
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setGeneralError('');
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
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

    // Simulate API Validation (Frontend placeholder)
    setTimeout(() => {
      setLoading(false);
      // Hardcoded check for visual presentation or general success
      if (formData.email.toLowerCase() === 'error@dayflow.com') {
        setGeneralError('Invalid email or password. Please try again.');
      } else {
        setSuccessMsg('Authentication successful! Ready for backend REST API integration.');
        console.log('Login credentials:', formData);
      }
    }, 1200);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    alert('Forgot Password feature is currently a placeholder and will be connected to Jeni\'s email/SMS service later.');
  };

  return (
    <div className="auth-card">
      <div className="auth-header">
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-subtitle">Enter your details to access your dashboard</p>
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
        <FormField label="Work Email Address" htmlFor="email" required error={errors.email}>
          <Input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@company.com"
            disabled={loading}
            error={!!errors.email}
          />
        </FormField>

        <FormField label="Password" htmlFor="password" required error={errors.password}>
          <PasswordInput
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            disabled={loading}
            error={!!errors.password}
          />
        </FormField>

        <div className="auth-options">
          <label className="auth-remember">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              disabled={loading}
            />
            Keep me logged in
          </label>
          <a href="#forgot" onClick={handleForgotPassword} className="forgot-password-link">
            Forgot password?
          </a>
        </div>

        <Button type="submit" variant="primary" fullWidth loading={loading}>
          <LogIn size={16} style={{ marginRight: '8px' }} />
          Sign In
        </Button>
      </form>

      <div className="auth-form-footer">
        Don't have an account?{' '}
        <Link to="/signup" className="auth-redirect-link">
          Create an account
        </Link>
      </div>
    </div>
  );
};

export default Login;
