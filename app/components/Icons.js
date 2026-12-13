export function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56z" />
    </svg>
  );
}

export function BehanceIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M7.4 6.2c2.6 0 4.5.9 4.5 3.3 0 1.4-.7 2.3-2 2.9 1.7.5 2.6 1.8 2.6 3.6 0 2.9-2.4 4.1-5.1 4.1H.5V6.2zm-.4 5.3c1.1 0 1.9-.5 1.9-1.7 0-1.3-1-1.6-2.1-1.6H3.5v3.3zm.2 5.6c1.2 0 2.3-.4 2.3-1.9s-.9-2.1-2.3-2.1H3.5v4zm10-.1c.4.4 1 .6 1.8.6.6 0 1.1-.1 1.5-.4.4-.3.6-.6.7-.9h2.5c-.4 1.2-1 2.1-1.8 2.7-.8.5-1.8.8-3 .8-2.9 0-5-1.9-5-5.1 0-3 2.1-5.3 5-5.3 3.3 0 4.9 2.8 4.6 5.8h-7.4c0 .8.3 1.5.8 1.8zm3.3-5.4c-.3-.4-.9-.6-1.6-.6-1.3 0-2 .8-2.2 1.9h4.6c-.1-.6-.4-1-.8-1.3zM14.5 6.9h5.8v1.4h-5.8z" />
    </svg>
  );
}

export const socialIcons = { LinkedIn: LinkedInIcon, Behance: BehanceIcon };

// Small diagonal arrow used on the nav resume link and the case titles
export function ArrowUpRight({ strokeWidth = 1.3, ...props }) {
  return (
    <svg viewBox="0 0 10 10" fill="none" strokeWidth={strokeWidth} strokeLinecap="square" aria-hidden="true" {...props}>
      <path d="M2 8 8 2M3 2h5v5" />
    </svg>
  );
}

export function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
