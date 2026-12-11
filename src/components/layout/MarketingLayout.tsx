import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { colors, darkColors } from '../../styles/tokens'

interface MarketingLayoutProps {
  children: ReactNode
}

const LOGO_URL =
  'https://res.cloudinary.com/et0r3out/image/upload/v1789426234/9.png'

const navigationLinks = [
  { label: 'About', to: '/about' },
  { label: 'Wallet', to: '/wallet' },
  { label: 'How it works', to: '/how-it-works' },
  { label: 'Terms & Privacy', to: '/legal' },
  { label: 'Cookies', to: '/legal/cookies' },
]

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  const { isDark, toggleTheme } = useTheme()
  const themeColors = isDark ? darkColors : colors

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: themeColors.card,
        color: themeColors.charcoal,
      }}
    >
      <header
        className="border-b"
        style={{
          backgroundColor: themeColors.card,
          borderColor: themeColors.border,
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 sm:px-8 lg:px-10">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="PENNIEWAIT home"
          >
            <img
              src={LOGO_URL}
              alt=""
              className="h-10 w-10 rounded-xl object-contain"
              draggable={false}
            />
            <span
              className="font-mono text-xl font-bold tracking-[-0.08em]"
              style={{ color: themeColors.green }}
            >
              PENNIEWAIT
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {navigationLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm transition-opacity hover:opacity-70"
                style={{ color: themeColors.mid }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
            style={{
              backgroundColor: themeColors.background,
              color: themeColors.charcoal,
            }}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-5 pb-4 md:hidden"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="shrink-0 text-sm transition-opacity hover:opacity-70"
              style={{ color: themeColors.mid }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-10">
        {children}
      </main>

      <footer
        className="border-t"
        style={{
          backgroundColor: themeColors.card,
          borderColor: themeColors.border,
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p style={{ color: themeColors.light }}>
            © {new Date().getFullYear()} PENNIEWAIT. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {navigationLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="transition-opacity hover:opacity-70"
                style={{ color: themeColors.mid }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
