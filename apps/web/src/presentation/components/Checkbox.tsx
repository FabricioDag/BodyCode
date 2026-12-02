import type { InputHTMLAttributes, ReactNode } from 'react';

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  children: ReactNode;
}

export function Checkbox({ children, ...rest }: Props) {
  return (
    <label className="checkbox">
      <input type="checkbox" className="checkbox__input" {...rest} />
      <span className="checkbox__label">{children}</span>
    </label>
  );
}
