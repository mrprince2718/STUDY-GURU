
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input: React.FC<InputProps> = ({ className = '', ...props }) => {
  const baseClasses = 'w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent';
  
  return (
    <input
      className={`${baseClasses} ${className}`}
      {...props}
    />
  );
};

export default Input;
