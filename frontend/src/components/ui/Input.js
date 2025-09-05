import React from 'react';
import { motion } from 'framer-motion';

const Input = React.forwardRef(({ 
  className = '', 
  type = 'text',
  variant = 'default',
  size = 'md',
  error = false,
  disabled = false,
  ...props 
}, ref) => {
  const baseClasses = 'flex w-full rounded-lg border bg-white px-3 py-2 text-sm ring-offset-white transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50';
  
  const variants = {
    default: 'border-gray-300 hover:border-gray-400',
    error: 'border-red-500 focus-visible:ring-red-500',
    success: 'border-green-500 focus-visible:ring-green-500'
  };
  
  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base'
  };
  
  const variantClass = error ? variants.error : variants.default;
  const classes = `${baseClasses} ${variantClass} ${sizes[size]} ${className}`;
  
  return (
    <motion.input
      type={type}
      className={classes}
      ref={ref}
      disabled={disabled}
      initial={{ scale: 1 }}
      whileFocus={{ scale: 1.02 }}
      transition={{ duration: 0.1 }}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export default Input;

