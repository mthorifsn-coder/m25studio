import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      magnetic = false,
      className = '',
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses = `
      relative inline-flex items-center justify-center gap-2
      font-display font-medium uppercase tracking-wider
      border transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]
      overflow-hidden focus-visible:outline-none
      focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ink
      disabled:opacity-50 disabled:cursor-not-allowed
    `;

    const variantClasses = {
      primary: 'border-ink text-ink hover:text-white',
      secondary: 'border-ink text-ink hover:text-white',
      outline: 'border-softgray text-darkgray hover:border-ink hover:text-ink',
    };

    const sizeClasses = {
      sm: 'px-4 py-2 text-xs',
      md: 'px-6 py-3 text-sm',
      lg: 'px-8 py-4 text-base',
    };

    const magneticClasses = magnetic ? 'magnetic' : '';

    return (
      <button
        ref={ref}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${magneticClasses} ${className}`}
        disabled={disabled}
        {...props}
      >
        <span className="relative z-10">{children}</span>
        <motion.span
          className="absolute inset-0 bg-ink -translate-x-full"
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ zIndex: 0 }}
        />
      </button>
    );
  }
);

Button.displayName = 'Button';