import React from 'react';

interface BaseInputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const mergeClassNames = (...classes: Array<string | undefined>): string =>
  classes.filter(Boolean).join(' ');

const BaseInput = React.forwardRef<HTMLInputElement, BaseInputProps>(
  ({ className, ...rest }, ref) => (
    <input
      ref={ref}
      className={mergeClassNames('rounded border px-3 py-2', className)}
      {...rest}
    />
  )
);
BaseInput.displayName = 'BaseInput';

interface LabeledInputProps
  extends React.ComponentPropsWithoutRef<typeof BaseInput> {
  label: string;
}

const LabeledInput = React.forwardRef<HTMLInputElement, LabeledInputProps>(
  ({ label, id, ...rest }, ref) => {
    const uniqueId = React.useId();
    const labelId = `field-${label.toLowerCase().replace(/\s+/g, '-')}`;
    const inputId = id ?? `${labelId}-${uniqueId}`;

    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={inputId}>{label}</label>
        <BaseInput id={inputId} ref={ref} {...rest} />
      </div>
    );
  }
);
LabeledInput.displayName = 'LabeledInput';

export const Demo = (): React.JSX.Element => {
  const ref = React.useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-2">
      <LabeledInput ref={ref} label="Email" placeholder="name@example.com" />
      <button onClick={() => ref.current?.focus()} type="button">
        Focus input
      </button>
    </div>
  );
};
