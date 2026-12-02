export function Crown({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <path d="M4 11l6 5 6-9 6 9 6-5-2.5 13h-19L4 11z" fill="currentColor" />
      <rect x="6.5" y="25.5" width="19" height="2.5" rx="1" fill="currentColor" />
      <circle cx="4" cy="10" r="2" fill="currentColor" /><circle cx="16" cy="6" r="2" fill="currentColor" /><circle cx="28" cy="10" r="2" fill="currentColor" />
    </svg>
  );
}
