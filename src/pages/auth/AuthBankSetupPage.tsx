import { Building2, CheckCircle, Search, ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import AuthLayout from '../../components/layout/AuthLayout'
import OnboardingGuard from '../../components/onboarding/OnboardingGuard'
import Button from '../../components/ui/Button'
import { useOnboarding } from '../../hooks/useOnboarding'
import { useTheme } from '../../hooks/useTheme'
import {
  searchBanks,
  saveBankAccount,
  verifyBankAccount,
  type Bank,
  type VerifyAccountResponse,
} from '../../services/app/bank'
import { colors, darkColors } from '../../styles/tokens'
import { OnboardingStage } from '../../types/onboarding'
import { validateAccountNumber } from '../../utils/validation'

function AuthBankSetupForm() {
  const navigate = useNavigate()
  const { isDark } = useTheme()
  const themeColors = isDark ? darkColors : colors
  const { applyStageFromResponse } = useOnboarding()

  const [bankSearch, setBankSearch] = useState('')
  const [banks, setBanks] = useState<Bank[]>([])
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null)
  const [accountNumber, setAccountNumber] = useState('')
  const [verifiedAccount, setVerifiedAccount] =
    useState<VerifyAccountResponse | null>(null)
  const [consent, setConsent] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const query = bankSearch.trim()
    if (query.length < 2 || selectedBank) {
      setBanks([])
      setIsSearching(false)
      return
    }

    let active = true
    const timer = window.setTimeout(async () => {
      setIsSearching(true)
      const response = await searchBanks(query)
      if (!active) return

      if (response.is_success && response.data) {
        setBanks(response.data.banks ?? [])
      } else {
        setBanks([])
        setError(response.message || 'Unable to search banks. Please try again.')
      }
      setIsSearching(false)
    }, 350)

    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [bankSearch, selectedBank])

  async function handleVerifyAccount() {
    if (!selectedBank) {
      setError('Please select your bank.')
      return
    }

    const accountNumberError = validateAccountNumber(accountNumber)
    if (accountNumberError) {
      setError(accountNumberError)
      return
    }

    setError(null)
    setIsVerifying(true)
    try {
      const response = await verifyBankAccount({
        accountNumber,
        bankCode: selectedBank.code,
      })

      if (!response.is_success || !response.data) {
        setError(response.message || 'Account verification failed.')
        return
      }

      if (!response.data.accountName?.trim()) {
        setError(
          'We could not verify this account. Check the details and try again.',
        )
        return
      }

      setVerifiedAccount(response.data)
    } catch (verificationError) {
      setError(
        verificationError instanceof Error
          ? verificationError.message
          : 'Account verification failed. Please try again.',
      )
    } finally {
      setIsVerifying(false)
    }
  }

  async function handleAddAccount() {
    if (!selectedBank || !verifiedAccount) {
      setError('Verify your bank account before continuing.')
      return
    }

    if (!consent) {
      setError('Please give consent to add this bank account.')
      return
    }

    setError(null)
    setIsAdding(true)
    try {
      const response = await saveBankAccount({
        accountNumber: verifiedAccount.accountNumber,
        bankCode: verifiedAccount.bankCode,
        consent: true,
      })

      if (!response.is_success || !response.data) {
        setError(response.message || 'Failed to add your bank account.')
        return
      }

      if (response.data.isOnboarding) {
        applyStageFromResponse(response.data)
      } else {
        navigate('/dashboard', { replace: true })
      }
    } catch (addError) {
      setError(
        addError instanceof Error
          ? addError.message
          : 'Failed to add your bank account. Please try again.',
      )
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <section
      className="min-h-[calc(100vh-150px)] px-5 py-10"
      style={{ color: themeColors.charcoal }}
    >
      <div
        className="mb-5 flex h-14 w-14 items-center justify-center rounded-[16px]"
        style={{ backgroundColor: themeColors.greenLight }}
      >
        <Building2
          size={26}
          strokeWidth={2}
          style={{ color: themeColors.green }}
        />
      </div>

      <p className="mb-1 text-[13px]" style={{ color: themeColors.mid }}>
        Step 2 of 6
      </p>
      <h1 className="mb-2 text-[26px] font-extrabold tracking-[-0.03em]">
        Add your bank account
      </h1>
      <p
        className="mb-8 text-[14px] leading-[1.5]"
        style={{ color: themeColors.mid }}
      >
        Add the bank account where you want your money to be released. You can
        still add more bank accounts later. We will verify the account before
        adding it.
      </p>

      <div className="mb-5">
        <label
          htmlFor="onboarding-bank-search"
          className="mb-2 block text-[13px] font-semibold"
        >
          Bank
        </label>
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2"
            style={{ color: themeColors.mid }}
          />
          <input
            id="onboarding-bank-search"
            type="text"
            value={bankSearch}
            onChange={(event) => {
              setBankSearch(event.target.value)
              setSelectedBank(null)
              setVerifiedAccount(null)
              setError(null)
            }}
            placeholder="Search for your bank"
            autoComplete="off"
            className="w-full rounded-[14px] border-[1.5px] bg-transparent py-[14px] pl-11 pr-4 text-[14px] outline-none"
            style={{
              backgroundColor: themeColors.background,
              borderColor: themeColors.border,
              color: themeColors.charcoal,
            }}
          />
        </div>
        {(banks.length > 0 || isSearching) && (
          <div
            className="mt-2 overflow-hidden rounded-[14px] border"
            style={{
              backgroundColor: themeColors.card,
              borderColor: themeColors.border,
            }}
          >
            {isSearching && (
              <p
                className="px-4 py-3 text-[13px]"
                style={{ color: themeColors.mid }}
              >
                Searching banks...
              </p>
            )}
            {banks.map((bank) => (
              <button
                key={bank.code}
                type="button"
                onClick={() => {
                  setSelectedBank(bank)
                  setBankSearch(bank.name)
                  setBanks([])
                  setVerifiedAccount(null)
                  setError(null)
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-left text-[14px] hover:opacity-75"
                style={{ color: themeColors.charcoal }}
              >
                {bank.logo ? (
                  <img
                    src={bank.logo}
                    alt=""
                    className="h-7 w-7 rounded-full object-contain"
                  />
                ) : (
                  <Building2 size={20} style={{ color: themeColors.green }} />
                )}
                {bank.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mb-5">
        <label
          htmlFor="onboarding-account-number"
          className="mb-2 block text-[13px] font-semibold"
        >
          Account number
        </label>
        <input
          id="onboarding-account-number"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={10}
          value={accountNumber}
          onChange={(event) => {
            setAccountNumber(event.target.value.replace(/\D/g, '').slice(0, 10))
            setVerifiedAccount(null)
            setError(null)
          }}
          placeholder="Enter your 10-digit account number"
          className="w-full rounded-[14px] border-[1.5px] bg-transparent px-4 py-[14px] text-[14px] outline-none"
          style={{
            backgroundColor: themeColors.background,
            borderColor: themeColors.border,
            color: themeColors.charcoal,
          }}
        />
      </div>

      {verifiedAccount && (
        <div
          className="mb-5 flex items-start gap-3 rounded-[14px] px-4 py-3"
          style={{ backgroundColor: themeColors.greenLight }}
        >
          <CheckCircle
            size={20}
            className="mt-0.5 shrink-0"
            style={{ color: themeColors.green }}
          />
          <div>
            <p
              className="text-[13px] font-semibold"
              style={{ color: themeColors.charcoal }}
            >
              {verifiedAccount.accountName}
            </p>
            <p className="mt-1 text-[12px]" style={{ color: themeColors.mid }}>
              {verifiedAccount.bankInstitution} ·{' '}
              {verifiedAccount.accountNumber}
            </p>
          </div>
        </div>
      )}

      {!verifiedAccount && (
        <Button
          type="button"
          onClick={handleVerifyAccount}
          loading={isVerifying}
          loadingText="Verifying account..."
          disabled={!selectedBank || accountNumber.length !== 10}
        >
          Verify account
        </Button>
      )}

      {verifiedAccount && (
        <>
          <label className="mb-5 mt-5 flex cursor-pointer items-start gap-3 text-[13px] leading-[1.5]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => {
                setConsent(event.target.checked)
                setError(null)
              }}
              className="mt-0.5 h-4 w-4 accent-[#16845b]"
            />
            <span style={{ color: themeColors.mid }}>
              I confirm this is my account and consent to PENNIEWAIT using it
              for payouts. I understand I can add more bank accounts later.
            </span>
          </label>
          <Button
            type="button"
            onClick={handleAddAccount}
            loading={isAdding}
            loadingText="Adding bank account..."
            disabled={!consent}
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={17} />
              Add bank account
            </span>
          </Button>
        </>
      )}

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-[12px] px-4 py-3 text-[13px]"
          style={{
            color: themeColors.red,
            backgroundColor: themeColors.redBackground,
          }}
        >
          {error}
        </p>
      )}
    </section>
  )
}

export default function AuthBankSetupPage() {
  return (
    <AuthLayout>
      <OnboardingGuard stage={OnboardingStage.Bank}>
        <AuthBankSetupForm />
      </OnboardingGuard>
    </AuthLayout>
  )
}