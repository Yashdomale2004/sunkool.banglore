type IconProps = { className?: string };

export function IconInstagram({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function IconFacebook({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        fill="currentColor"
        d="M14.5 21v-7.5h2.5l.4-3h-2.9V8.5c0-.87.24-1.46 1.5-1.46h1.6V4.36C17.3 4.25 16.36 4.15 15.27 4.15c-2.27 0-3.82 1.39-3.82 3.93v2.42H8.9v3h2.55V21h3.05z"
      />
    </svg>
  );
}

export function IconYoutube({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="2.5" y="6" width="19" height="12" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10.3 9.5v5l4.4-2.5-4.4-2.5z" fill="currentColor" />
    </svg>
  );
}

export function IconLinkedIn({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="8" cy="8.2" r="1.2" fill="currentColor" />
      <line x1="8" y1="11" x2="8" y2="16.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M11.3 16.5V11m0 0c0-1.2.9-2 2.1-2s2.1.8 2.1 2.3v5.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
