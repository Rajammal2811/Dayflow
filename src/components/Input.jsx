import React from 'react';

/**
 * Reusable Input component
 * @param {Object} props
 * @param {string} props.type
 * @param {string} props.name
 * @param {string} props.value
 * @param {(e: React.ChangeEvent<HTMLInputElement>) => void} props.onChange
 * @param {string} [props.placeholder]
 * @param {boolean} [props.disabled=false]
 * @param {boolean} [props.error=false]
 * @param {string} [props.className='']
 */
const Input = ({
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  disabled = false,
  error = false,
  className = '',
  ...rest
}) => {
  const errorClass = error ? 'input-error' : '';
  const combinedClassName = `form-input ${errorClass} ${className}`.trim();

  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className={combinedClassName}
      {...rest}
    />
  );
};

export default Input;
