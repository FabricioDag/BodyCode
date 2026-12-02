export function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div className="progress">
      <div className="progress__text">{label}</div>
      <div className="progress__track" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={label}>
        <div className="progress__bar" style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  );
}
