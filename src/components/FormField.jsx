import React from 'react';

/**
 * Reusable FormField component
 * @param {Object} props
 * @param {string} [props.label]
 * @param {string} [props.htmlFor]
 * @param {boolean} [props.required=false]
 * @param {string} [props.error]
 * @param {React.ReactNode} props.children
 * @param {string} [props.className='']
 */
const FormField = ({
  label,
  htmlFor,
  required = false,
  error,
  children,
  className = '',
}) => {
  return (
    <div className={`form-field ${className}`.trim()}>
      {label && (
        <label
          htmlFor={htmlFor}
          className={`form-label ${required ? 'form-label-required' : ''}`.trim()}
        >
          {label}
        </label>
      )}
      {children}
      {error && (
        <span className="form-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
};

export default FormField;
