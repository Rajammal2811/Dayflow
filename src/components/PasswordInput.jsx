import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

/**
 * Reusable PasswordInput component with visibility toggle
 * @param {Object} props
 * @param {string} props.name
 * @param {string} props.value
 * @param {(e: React.ChangeEvent<HTMLInputElement>) => void} props.onChange
 * @param {string} [props.placeholder]
 * @param {boolean} [props.disabled=false]
 * @param {boolean} [props.error=false]
 * @param {string} [props.className='']
 */
const PasswordInput = ({
  name,
  value,
  onChange,
  placeholder = '••••••••',
  disabled = false,
  error = false,
  className = '',
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleVisibility = (e) => {
    e.preventDefault();
    setShowPassword((prev) => !prev);
  };

  const errorClass = error ? 'input-error' : '';
  const combinedClassName = `form-input ${errorClass} ${className}`.trim();

  return (
    <div className="input-wrapper">
      <input
        type={showPassword ? 'text' : 'password'}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={combinedClassName}
        {...rest}
      />
      <button
        type="button"
        onClick={toggleVisibility}
        disabled={disabled}
        className="password-toggle-btn"
        aria-label={showPassword ? 'Hide password' : 'Show password'}
      >
        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
};

export default PasswordInput;
