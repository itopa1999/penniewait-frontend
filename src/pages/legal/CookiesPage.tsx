import { Link } from 'react-router-dom'
import MarketingLayout from '../../components/layout/MarketingLayout'
import { COOKIES_SECTIONS, COOKIES_VERSION } from '../../content/legal/cookies'
import { useTheme } from '../../hooks/useTheme'
import { colors, darkColors } from '../../styles/tokens'

export default function CookiesPage() {
  const { isDark } = useTheme()
  const themeColors = isDark ? darkColors : colors

  return (
    <MarketingLayout>
      <article className="mx-auto max-w-4xl">
        <header className="mb-8">
          <p
            className="text-xs font-semibold uppercase tracking-[0.18em]"
            style={{ color: themeColors.green }}
          >
            Legal
          </p>
          <h1
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: themeColors.charcoal }}
          >
            Cookie Policy
          </h1>
          <p className="mt-3 text-sm" style={{ color: themeColors.mid }}>
            Version {COOKIES_VERSION}
          </p>
        </header>

        <div className="space-y-6">
          {COOKIES_SECTIONS.map((section, index) => (
            <section key={section.title} className="flex items-start gap-4">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                style={{
                  backgroundColor: themeColors.greenLight,
                  color: themeColors.green,
                }}
              >
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h2
                  className="mb-2 text-base font-semibold"
                  style={{ color: themeColors.charcoal }}
                >
                  {section.title}
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: themeColors.mid }}>
                  {section.content}
                </p>
              </div>
            </section>
          ))}
        </div>

        <p className="mt-8 text-sm" style={{ color: themeColors.mid }}>
          For details about other personal information, read the{' '}
          <Link
            to="/legal"
            className="font-medium underline"
            style={{ color: themeColors.green }}
          >
            Privacy Policy
          </Link>
          .
        </p>
      </article>
    </MarketingLayout>
  )
}
