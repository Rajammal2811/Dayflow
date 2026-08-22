import React from 'react';

/**
 * Reusable Button component
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {'button'|'submit'|'reset'} [props.type='button']
 * @param {() => void} [props.onClick]
 * @param {boolean} [props.disabled=false]
 * @param {'primary'|'secondary'|'link'} [props.variant='primary']
 * @param {boolean} [props.fullWidth=false]
 * @param {boolean} [props.loading=false]
 * @param {string} [props.className='']
 */
const Button = ({
  children,
  type = 'button',
  onClick,
  disabled = false,
  variant = 'primary',
  fullWidth = false,
  loading = false,
  className = '',
  ...rest
}) => {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  const fullWidthClass = fullWidth ? 'btn-full' : '';
  const loadingClass = loading ? 'btn-loading' : '';

  const combinedClassName = `${baseClass} ${variantClass} ${fullWidthClass} ${loadingClass} ${className}`.trim();

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
