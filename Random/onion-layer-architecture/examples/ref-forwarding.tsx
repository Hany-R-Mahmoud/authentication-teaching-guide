import React from 'react';

interface BaseInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

const BaseInput = React.forwardRef<HTMLInputElement, BaseInputProps>(
  ({ className, ...rest }, ref) => (
    <input
      ref={ref}
      className={['rounded border px-3 py-2', className].filter(Boolean).join(' ')}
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
    const inputId = id ?? `field-${label.toLowerCase().replace(/\s+/g, '-')}`;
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
