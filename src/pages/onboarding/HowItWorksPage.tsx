import { Link } from 'react-router-dom'
import MarketingLayout from '../../components/layout/MarketingLayout'
import { useTheme } from '../../hooks/useTheme'
import { colors, darkColors } from '../../styles/tokens'

const overviewSteps = [
  {
    title: 'Choose a starting point',
    content:
      'Select the kind of money-management option that fits what you have in mind.',
  },
  {
    title: 'Set up what works for you',
    content:
      'Follow the prompts to provide the information needed for your chosen option.',
  },
  {
    title: 'Keep track',
    content:
      'Return to PENNIEWAIT to review your account and see relevant updates.',
  },
]

export default function HowItWorksPage() {
  const { isDark } = useTheme()
  const themeColors = isDark ? darkColors : colors

  return (
    <MarketingLayout>
      <article className="mx-auto max-w-3xl py-10">
        <p
          className="text-xs font-semibold uppercase tracking-[0.18em]"
          style={{ color: themeColors.green }}
        >
          PENNIEWAIT
        </p>
        <h1
          className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl"
          style={{ color: themeColors.charcoal }}
        >
          How it works
        </h1>
        <p
          className="mt-6 max-w-2xl text-base leading-relaxed"
          style={{ color: themeColors.mid }}
        >
          PENNIEWAIT offers a simple way to get started, choose an option, and
          stay informed. The exact experience depends on the service you use.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {overviewSteps.map((step, index) => (
            <section
              key={step.title}
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: themeColors.card,
                borderColor: themeColors.border,
              }}
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold"
                style={{
                  backgroundColor: themeColors.greenLight,
                  color: themeColors.green,
                }}
              >
                {index + 1}
              </span>
              <h2
                className="mt-5 text-base font-semibold"
                style={{ color: themeColors.charcoal }}
              >
                {step.title}
              </h2>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: themeColors.mid }}
              >
                {step.content}
              </p>
            </section>
          ))}
        </div>

        <Link
          to="/wallet"
          className="mt-7 inline-flex text-sm font-semibold underline"
          style={{ color: themeColors.green }}
        >
          Explore wallet options
        </Link>
      </article>
    </MarketingLayout>
  )
}
