import React from 'react';
import { componentStyles } from '../../constants/design';

interface FormFieldProps {
  label: string;
  type?: 'text' | 'email' | 'password' | 'textarea' | 'select';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  options?: string[];
  rows?: number;
  className?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  options,
  rows = 4,
  className = ''
}) => {
  const fieldClasses = [
    componentStyles.form.input,
    type === 'textarea' ? componentStyles.form.textarea : '',
    type === 'select' ? componentStyles.form.select : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={componentStyles.form.field}>
      <label className={componentStyles.form.label}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      {type === 'textarea' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          required={required}
          className={fieldClasses}
        />
      ) : type === 'select' ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className={fieldClasses}
        >
          {options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={fieldClasses}
        />
      )}
    </div>
  );
};

interface FormProps {
  children: React.ReactNode;
  onSubmit: (e: React.FormEvent) => void;
  className?: string;
}

export const Form: React.FC<FormProps> = ({ children, onSubmit, className = '' }) => {
  return (
    <form 
      onSubmit={onSubmit} 
      className={`${componentStyles.form.container} ${className}`}
    >
      {children}
    </form>
  );
};

export default Form;
