import React from 'react';
import clsx from 'clsx';

interface BaseButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
}

export const BaseButton = React.forwardRef<HTMLButtonElement, BaseButtonProps>(
  ({ className, ...rest }, ref) => (
    <button
      ref={ref}
      className={clsx('focus:outline-none focus:ring-2', className)}
      {...rest}
    />
  )
);
BaseButton.displayName = 'BaseButton';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ComponentPropsWithoutRef<typeof BaseButton> {
  variant?: Variant;
  size?: Size;
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
  ghost: 'bg-transparent text-gray-700 hover:bg-gray-100',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, ...rest }, ref) => (
    <BaseButton
      ref={ref}
      className={clsx(
        'rounded-md font-medium transition-colors',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...rest}
    />
  )
);
Button.displayName = 'Button';

interface IconButtonProps extends React.ComponentPropsWithoutRef<typeof Button> {
  icon: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const IconButton = ({
  icon,
  iconPosition = 'left',
  children,
  className,
  ...rest
}: IconButtonProps): React.JSX.Element => (
  <Button className={clsx('inline-flex items-center gap-2', className)} {...rest}>
    {iconPosition === 'left' && icon}
    {children}
    {iconPosition === 'right' && icon}
  </Button>
);

interface SubmitButtonProps
  extends React.ComponentPropsWithoutRef<typeof IconButton> {
  loading?: boolean;
}

const Spinner = (): React.JSX.Element => <span className="animate-spin">⏳</span>;
const SaveIcon = (): React.JSX.Element => <span>💾</span>;

export const SubmitButton = ({
  loading,
  children = 'Save',
  ...rest
}: SubmitButtonProps): React.JSX.Element => (
  <IconButton
    icon={loading ? <Spinner /> : <SaveIcon />}
    disabled={loading}
    aria-busy={loading}
    {...rest}
  >
    {loading ? 'Saving...' : children}
  </IconButton>
);
