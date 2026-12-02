interface Option<T extends string> {
  value: T;
  label: string;
  description?: string;
}

interface Props<T extends string> {
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
}

export function SegmentedControl<T extends string>({ options, value, onChange, ariaLabel }: Props<T>) {
  return (
    <div className="segmented" role="radiogroup" aria-label={ariaLabel}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          className={`segmented__item ${o.value === value ? 'segmented__item--active' : ''}`}
          onClick={() => onChange(o.value)}
        >
          <span className="segmented__label">{o.label}</span>
          {o.description && <span className="segmented__desc">{o.description}</span>}
        </button>
      ))}
    </div>
  );
}
