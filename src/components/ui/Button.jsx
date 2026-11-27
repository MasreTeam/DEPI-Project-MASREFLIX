import { forwardRef } from 'react';

const VARIANTS = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  secondary: 'border border-line bg-transparent text-ink hover:border-primary/70 hover:text-primary',
  outline: 'border border-primary/80 bg-transparent text-primary hover:bg-primary hover:text-on-primary',
  ghost: 'text-muted hover:bg-raised hover:text-ink',
};

const SIZES = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-sm',
};

/** variant: primary | secondary | outline | ghost. Pass `as={Link}` to render a router link with button styling. */
const Button = forwardRef(function Button({ variant = 'primary', size = 'md', as: Tag = 'button', className = '', ...props }, ref) {
  const buttonProps = Tag === 'button' ? { type: props.type ?? 'button' } : {};
  return (
    <Tag
      ref={ref}
      className={`inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${SIZES[size]} ${VARIANTS[variant]} ${className}`}
      {...buttonProps}
      {...props}
    />
  );
});

export default Button;
