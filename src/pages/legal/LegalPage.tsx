import { Link } from 'react-router-dom'
import MarketingLayout from '../../components/layout/MarketingLayout'
import { useTheme } from '../../hooks/useTheme'
import { colors, darkColors } from '../../styles/tokens'
import { TERMS_SECTIONS, TERMS_VERSION } from '../../content/legal/terms'
import { PRIVACY_SECTIONS, PRIVACY_VERSION } from '../../content/legal/privacy'

const legalGroups = [
  {
    id: 'terms',
    title: 'Terms & Conditions',
    version: TERMS_VERSION,
    sections: TERMS_SECTIONS,
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    version: PRIVACY_VERSION,
    sections: PRIVACY_SECTIONS,
  },
]

export default function LegalPage() {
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
            Terms & Privacy
          </h1>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: themeColors.mid }}>
            Read the terms for using PENNIEWAIT and how we handle personal
            information.
          </p>
        </header>

        <nav
          aria-label="Legal sections"
          className="mb-8 flex flex-wrap gap-3"
        >
          {legalGroups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="rounded-full border px-4 py-2 text-sm font-medium"
              style={{
                color: themeColors.charcoal,
                borderColor: themeColors.border,
              }}
            >
              {group.title}
            </a>
          ))}
          <Link
            to="/legal/cookies"
            className="rounded-full border px-4 py-2 text-sm font-medium"
            style={{
              color: themeColors.charcoal,
              borderColor: themeColors.border,
            }}
          >
            Cookie Policy
          </Link>
        </nav>

        <div className="space-y-12">
          {legalGroups.map((group) => (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-heading`}
              className="scroll-mt-8"
            >
              <div className="mb-6 border-b pb-4" style={{ borderColor: themeColors.border }}>
                <h2
                  id={`${group.id}-heading`}
                  className="text-2xl font-bold"
                  style={{ color: themeColors.charcoal }}
                >
                  {group.title}
                </h2>
                <p className="mt-2 text-sm" style={{ color: themeColors.mid }}>
                  Version {group.version}
                </p>
              </div>
              <div className="space-y-6">
                {group.sections.map((section, index) => (
                  <div key={section.title} className="flex items-start gap-4">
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
                      <h3
                        className="mb-2 text-base font-semibold"
                        style={{ color: themeColors.charcoal }}
                      >
                        {section.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: themeColors.mid }}
                      >
                        {section.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </MarketingLayout>
  )
}
