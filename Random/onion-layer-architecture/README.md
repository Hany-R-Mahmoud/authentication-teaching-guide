# Onion Layer Architecture

Building Reusable UI Components with Layered Prop and Style Passthrough.

## Overview

The Onion Layer Pattern is a component composition strategy where each reusable component wraps an inner component (or HTML element) and passes through its props and styles. Each outer layer can extend, override, or merge configuration from inner layers while staying transparent to callers.

This solves a common UI problem: building specialized components (for example `SubmitButton`) on top of reusable primitives (for example `Button` and `BaseButton`) without losing flexibility.

## Table of Contents

1. [Core Idea](#core-idea)
2. [Layer Mental Model](#layer-mental-model)
3. [Key Building Blocks](#key-building-blocks)
4. [Worked Example](#worked-example)
5. [TypeScript Layering](#typescript-layering)
6. [Ref Forwarding](#ref-forwarding)
7. [Common Pitfalls](#common-pitfalls)
8. [When to Use](#when-to-use)
9. [Resources](#resources)

## Core Idea

Each layer:
- Accepts incoming props and styles.
- Applies local defaults.
- Merges style/class configuration.
- Passes all remaining props to the next inner layer.

No configuration should be silently dropped.

## Layer Mental Model

```text
[ SubmitButton ]       - most specific (domain behavior)
[ IconButton ]         - compositional behavior
[ Button ]             - design-system variant/size defaults
[ BaseButton ]         - primitive + accessibility base
[ <button> ]           - raw HTML element
```

Each layer focuses only on what it adds. Everything else flows through.

## Key Building Blocks

### 1) Props Passthrough

```tsx
function Button({ className, style, children, ...rest }) {
  return (
    <button className={className} style={style} {...rest}>
      {children}
    </button>
  );
}
```

`...rest` ensures caller props like `onClick`, `disabled`, `aria-*`, `data-*`, and future attributes are preserved.

### 2) Style Merging

```tsx
function PrimaryButton({ className, style, ...rest }) {
  return (
    <Button
      className={['btn-primary', className].filter(Boolean).join(' ')}
      style={{ fontWeight: 600, ...style }}
      {...rest}
    />
  );
}
```

Caller style/class should be placed last so overrides remain possible.

### 3) Defaults With Override

```tsx
function IconButton({ size = 'md', variant = 'ghost', ...rest }) {
  return <Button size={size} variant={variant} {...rest} />;
}
```

Defaults exist, but caller overrides always win.

## Worked Example

See full implementation in:
- [`examples/button-layers.tsx`](./examples/button-layers.tsx)
- [`examples/ref-forwarding.tsx`](./examples/ref-forwarding.tsx)

Highlights from the implementation:
- `BaseButton`: primitive button with focus/a11y baseline.
- `Button`: variant + size styling defaults.
- `IconButton`: icon composition behavior.
- `SubmitButton`: domain-specific loading and save behavior.

## TypeScript Layering

Use `React.ComponentPropsWithoutRef<typeof InnerComponent>` instead of manually retyping props.

```tsx
type ButtonProps = React.ComponentPropsWithoutRef<typeof BaseButton> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
};
```

Benefits:
- Strong type inheritance across layers.
- Automatic break detection if inner APIs change.
- Better IntelliSense and consistency.

## Ref Forwarding

If any consumer needs DOM access (focus, measurement, animation), every wrapping layer should preserve refs with `React.forwardRef`.

```tsx
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, ...rest }, ref) => (
    <BaseButton ref={ref} className={className} {...rest} />
  )
);
```

## Common Pitfalls

1. Dropping props by destructuring and forgetting to pass `...rest`.
2. Overwriting class/style instead of merging.
3. Ignoring ref forwarding in intermediate layers.
4. Over-wrapping (creating too many thin components when variants are enough).
5. Mixing styling systems inconsistently (for example heavy inline styles + utility classes) without a clear precedence model.

## When to Use

Use when:
- Building reusable design-system primitives.
- You need variant layers while retaining caller override power.
- Multiple teams/products share base components.

Avoid when:
- Components are fundamentally unrelated.
- You intentionally need strict internal styling/behavior that callers must not override.

## Resources

- [`examples/button-layers.tsx`](./examples/button-layers.tsx) - End-to-end four-layer button family
- [`examples/ref-forwarding.tsx`](./examples/ref-forwarding.tsx) - Ref forwarding pattern across layers
- [`resources/design-tokens.css`](./resources/design-tokens.css) - CSS variable token layer example

## Practical Call-Site Examples

```tsx
<SubmitButton />
<SubmitButton size="lg" />
<SubmitButton className="w-full" />
<SubmitButton style={{ letterSpacing: '0.05em' }} />
<SubmitButton onClick={handleSave} form="checkout-form" />
```

