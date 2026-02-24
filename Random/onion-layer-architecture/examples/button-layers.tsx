import React from 'react';

interface BaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const mergeClassNames = (...classes: Array<string | undefined>): string =>
  classes.filter(Boolean).join(' ');

export const BaseButton = React.forwardRef<HTMLButtonElement, BaseButtonProps>(
  ({ className, ...rest }, ref) => (
    <button
      ref={ref}
      className={mergeClassNames('focus:outline-none focus:ring-2', className)}
      {...rest}
    />
  )
);
BaseButton.displayName = 'BaseButton';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends React.ComponentPropsWithoutRef<typeof BaseButton> {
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
      className={mergeClassNames(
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

export interface IconButtonProps
  extends React.ComponentPropsWithoutRef<typeof Button> {
  icon: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, iconPosition = 'left', children, className, ...rest }, ref) => (
    <Button
      ref={ref}
      className={mergeClassNames('inline-flex items-center gap-2', className)}
      {...rest}
    >
      {iconPosition === 'left' && icon}
      {children}
      {iconPosition === 'right' && icon}
    </Button>
  )
);
IconButton.displayName = 'IconButton';

export interface SubmitButtonProps
  extends Omit<React.ComponentPropsWithoutRef<typeof IconButton>, 'icon'> {
  loading?: boolean;
  icon?: React.ReactNode;
}

const Spinner = (): React.JSX.Element => <span className="animate-spin">⏳</span>;
const SaveIcon = (): React.JSX.Element => <span>💾</span>;

export const SubmitButton = React.forwardRef<
  HTMLButtonElement,
  SubmitButtonProps
>(
  ({ loading, children = 'Save', disabled, icon, ...rest }, ref) => (
    <IconButton
      ref={ref}
      {...rest}
      icon={loading ? <Spinner /> : (icon ?? <SaveIcon />)}
      disabled={Boolean(loading) || Boolean(disabled)}
      aria-busy={loading}
    >
      {loading ? 'Saving...' : children}
    </IconButton>
  )
);
SubmitButton.displayName = 'SubmitButton';
