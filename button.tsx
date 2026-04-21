import React from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline';
};

export function Button({ className = '', variant = 'default', ...props }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center whitespace-nowrap border text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50';
  const variants = {
    default: 'border-transparent bg-slate-900 text-white hover:bg-slate-800',
    outline: 'border-slate-200 bg-white text-slate-900 hover:bg-slate-50',
  };

  return <button className={`${base} ${variants[variant]} ${className}`.trim()} {...props} />;
}
