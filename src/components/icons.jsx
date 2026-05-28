export function BellIcon() {
  return (
    <svg className="bell-icon" aria-hidden="true" viewBox="0 0 24 24">
      <path d="M18 9.4c0-3.15-1.7-5.55-4.5-6.2a1.55 1.55 0 0 0-3 0C7.7 3.85 6 6.25 6 9.4v3.85l-1.45 2.2A1 1 0 0 0 5.39 17h13.22a1 1 0 0 0 .84-1.55L18 13.25V9.4Z" />
      <path d="M9.75 18.4a2.45 2.45 0 0 0 4.5 0" />
    </svg>
  )
}

export function GoogleIcon() {
  return (
    <svg className="google-icon" aria-hidden="true" viewBox="0 0 24 24">
      <path fill="#4285f4" d="M22.6 12.23c0-.79-.07-1.55-.2-2.23H12v4.22h5.94a5.08 5.08 0 0 1-2.2 3.33v2.72h3.56c2.08-1.9 3.3-4.72 3.3-8.04Z" />
      <path fill="#34a853" d="M12 23c2.97 0 5.46-.97 7.28-2.63l-3.56-2.72c-.99.65-2.25 1.04-3.72 1.04-2.86 0-5.29-1.9-6.16-4.47H2.18v2.81A11 11 0 0 0 12 23Z" />
      <path fill="#fbbc05" d="M5.84 14.22A6.58 6.58 0 0 1 5.49 12c0-.77.13-1.52.35-2.22V6.97H2.18A10.83 10.83 0 0 0 1 12c0 1.78.43 3.46 1.18 5.03l3.66-2.81Z" />
      <path fill="#ea4335" d="M12 5.31c1.62 0 3.07.55 4.21 1.61l3.15-3.1A10.71 10.71 0 0 0 12 1 11 11 0 0 0 2.18 6.97l3.66 2.81C6.71 7.21 9.14 5.31 12 5.31Z" />
    </svg>
  )
}

export function AppIcon({ name }) {
  const icons = {
    dashboard: (
      <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.4" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.4" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.4" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.4" />
      </>
    ),
    users: (
      <>
        <path d="M16 20v-1.8c0-2.1-1.6-3.7-3.7-3.7H7.7c-2.1 0-3.7 1.6-3.7 3.7V20" />
        <circle cx="10" cy="7.5" r="3.5" />
        <path d="M20 20v-1.5c0-1.8-1.1-3.1-2.8-3.6" />
        <path d="M16.4 4.2a3.2 3.2 0 0 1 0 6.2" />
      </>
    ),
    list: (
      <>
        <path d="M8 6h12" />
        <path d="M8 12h12" />
        <path d="M8 18h12" />
        <path d="M4 6h.01" />
        <path d="M4 12h.01" />
        <path d="M4 18h.01" />
      </>
    ),
    calendar: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4" />
        <path d="M16 3v4" />
        <path d="M4 10h16" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19V5" />
        <path d="M4 19h16" />
        <rect x="7" y="11" width="3" height="5" rx="1" />
        <rect x="12" y="7" width="3" height="9" rx="1" />
        <rect x="17" y="9" width="3" height="7" rx="1" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 20c.9-3 3.4-5 7-5s6.1 2 7 5" />
      </>
    ),
    shuffle: (
      <>
        <path d="M4 7h3.5c2 0 3.2 1 4.3 3.2l.4.8c1.1 2.2 2.3 3.2 4.3 3.2H20" />
        <path d="m17 11 3 3-3 3" />
        <path d="M4 17h3.5c1.8 0 2.9-.8 3.9-2.5" />
        <path d="M14.2 8.5c.8-1 1.8-1.5 3.3-1.5H20" />
        <path d="m17 4 3 3-3 3" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </>
    ),
    ladder: (
      <>
        <path d="M7 4v16" />
        <path d="M17 4v16" />
        <path d="M7 8h10" />
        <path d="M7 12h10" />
        <path d="M7 16h10" />
      </>
    ),
  }

  return (
    <svg className="app-icon" viewBox="0 0 24 24" aria-hidden="true">
      {icons[name] ?? icons.dashboard}
    </svg>
  )
}
