export function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className="logo">
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="6.5" r="4" fill="var(--blue-500)" />
        <path d="M9 14c0-1.7 1.3-3 3-3h8c1.7 0 3 1.3 3 3v5.5l-2.2 8.3a1.8 1.8 0 0 1-1.7 1.4h-6.2a1.8 1.8 0 0 1-1.7-1.4L9 19.5V14z" fill="var(--green-500)" />
      </svg>
      <span className="logo__text">
        body<strong>Code</strong>
      </span>
    </span>
  );
}
