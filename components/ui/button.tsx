import * as React from 'react';

const buttonVariants = {
  default:
    'inline-flex cursor-pointer items-center justify-center rounded-full bg-[var(--button-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--button-text)] transition-colors hover:bg-[var(--button-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--button-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--button-ring-offset)]',
  outline:
    'inline-flex cursor-pointer items-center justify-center rounded-full border border-[var(--button-border)] bg-[var(--button-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--button-text)] transition-colors hover:bg-[var(--button-hover-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--button-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--button-ring-offset)]',
};

type ButtonVariant = keyof typeof buttonVariants;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`${buttonVariants[variant]} ${className || ''}`.trim()}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';

export { Button };
