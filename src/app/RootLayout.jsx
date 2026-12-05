import { Outlet, useLocation } from 'react-router'
import { SECTIONS } from '../features/entry/choices.js'

const theme = (t) =>
  t
    ? {
        '--primary': `var(--${t})`,
        '--ring': `var(--${t})`,
        '--primary-soft': `var(--${t}-soft)`,
        '--accent': `var(--${t}-soft)`,
        '--primary-ink': `var(--${t}-ink)`,
        '--accent-foreground': `var(--${t}-ink)`,
        '--page': `var(--${t}-page)`,
      }
    : {}

export function RootLayout() {
  const { pathname } = useLocation()
  const section = SECTIONS[pathname.split('/')[1]]
  return (
    <div className="relative isolate min-h-dvh" style={theme(section?.tone)}>
      <Outlet />
    </div>
  )
}
