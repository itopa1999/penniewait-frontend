import MarketingLayout from '../../components/layout/MarketingLayout'
import { useTheme } from '../../hooks/useTheme'
import { colors, darkColors } from '../../styles/tokens'

const walletTypes = [
  {
    title: 'Scheduled Wallet',
    description:
      'A personal option for setting money aside toward a planned expense or goal.',
  },
  {
    title: 'Trustee Wallet',
    description:
      'An arrangement for supporting a beneficiary, with a trusted person involved.',
  },
  {
    title: 'Circle (AJo)',
    description:
      'A group option for people working together toward a shared savings goal.',
  },
]

export default function WalletPage() {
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
          Wallet
        </h1>
        <p
          className="mt-5 max-w-2xl text-base leading-relaxed"
          style={{ color: themeColors.mid }}
        >
          PENNIEWAIT offers a few wallet options to support different everyday
          money goals.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {walletTypes.map((wallet, index) => (
            <section
              key={wallet.title}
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
                className="mt-5 text-lg font-bold"
                style={{ color: themeColors.charcoal }}
              >
                {wallet.title}
              </h2>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: themeColors.mid }}
              >
                {wallet.description}
              </p>
            </section>
          ))}
        </div>
      </article>
    </MarketingLayout>
  )
}
