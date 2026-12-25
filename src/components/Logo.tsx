export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0e7490" />
      <circle cx="32" cy="32" r="18" stroke="#ecfeff" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="8" fill="#0b1f33" />
      <circle cx="32" cy="32" r="3.2" fill="#ecfeff" />
      <path d="M10 32h8M46 32h8M32 10v8M32 46v8" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
