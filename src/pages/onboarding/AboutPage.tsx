import MarketingLayout from '../../components/layout/MarketingLayout'
import { useTheme } from '../../hooks/useTheme'
import { colors, darkColors } from '../../styles/tokens'
import { ABOUT_SECTIONS } from '../../content/about'

export default function AboutPage() {
  const { isDark } = useTheme()
  const themeColors = isDark ? darkColors : colors

  return (
    <MarketingLayout>
      <article className="mx-auto max-w-3xl py-10">
        <p
          className="text-xs font-semibold uppercase tracking-[0.18em]"
          style={{ color: themeColors.green }}
        >
          About us
        </p>
        <h1
          className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl"
          style={{ color: themeColors.charcoal }}
        >
          About PENNIEWAIT
        </h1>
        <p
          className="mt-4 max-w-2xl text-base leading-relaxed"
          style={{ color: themeColors.mid }}
        >
          We create practical digital tools for everyday money management, with
          a focus on clarity, care, and real-life needs.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {ABOUT_SECTIONS.map((section, index) => (
            <section
              key={section.title}
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: themeColors.card,
                borderColor: themeColors.border,
              }}
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold"
                style={{
                  backgroundColor: themeColors.greenLight,
                  color: themeColors.green,
                }}
              >
                {index + 1}
              </span>
              <h2
                className="mt-4 text-base font-semibold"
                style={{ color: themeColors.charcoal }}
              >
                {section.title}
              </h2>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: themeColors.mid }}
              >
                {section.content}
              </p>
            </section>
          ))}
        </div>

        <p className="mt-8 text-sm" style={{ color: themeColors.mid }}>
          For general enquiries, contact{' '}
          <a
            href="mailto:hello@penniewait.app"
            className="font-medium underline"
            style={{ color: themeColors.green }}
          >
            hello@penniewait.app
          </a>
          .
        </p>
      </article>
    </MarketingLayout>
  )
}
