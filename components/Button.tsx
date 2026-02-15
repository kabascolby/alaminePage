import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  // Changed from rounded-full to rounded-md for corporate look
  const baseStyles = "px-6 sm:px-8 py-3 min-h-[44px] rounded-sm font-semibold text-sm uppercase tracking-wide transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-alamine-600 text-white hover:bg-alamine-800 focus:ring-alamine-500 border border-transparent",
    secondary: "bg-energy-500 text-white hover:bg-energy-600 focus:ring-energy-500 border border-transparent",
    outline: "border-2 border-alamine-600 text-alamine-600 hover:bg-alamine-50 dark:border-white dark:text-white dark:hover:bg-white/10",
    white: "bg-white text-alamine-900 hover:bg-gray-100 focus:ring-white border border-transparent"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};