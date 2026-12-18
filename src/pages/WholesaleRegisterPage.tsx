import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Building2,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Sparkles,
  UploadCloud,
} from 'lucide-react'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { isSupabaseConfigured } from '@/lib/supabase'
import { useAuthStore } from '@/store/useAuthStore'

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/

export function WholesaleRegisterPage() {
  const navigate = useNavigate()
  const { buyer, loginWithEmail, registerWholesaleBuyer, signInDemoBuyer, setApprovalStatus } =
    useAuthStore()

  const [mode, setMode] = useState<'register' | 'login'>('register')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Login fields
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // Registration fields
  const [businessName, setBusinessName] = useState('')
  const [contactName, setContactName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [gstin, setGstin] = useState('')
  const [isUnregistered, setIsUnregistered] = useState(false)
  const [city, setCity] = useState('')
  const [stateName, setStateName] = useState('Gujarat')
  const [businessAddress, setBusinessAddress] = useState('')
  const [shopPhotoName, setShopPhotoName] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const res = await loginWithEmail(loginEmail, loginPassword)
    setLoading(false)
    if (!res.ok) {
      setError(res.error ?? 'Unable to sign in.')
      return
    }
    navigate('/account')
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!isUnregistered && gstin.trim() && !GSTIN_REGEX.test(gstin.trim().toUpperCase())) {
      setError('Please enter a valid 15-character Indian GSTIN (e.g., 24AAHCV4921M1Z4).')
      return
    }

    setLoading(true)
    const res = await registerWholesaleBuyer({
      businessName,
      contactName,
      email,
      password,
      phone,
      gstin: gstin.trim().toUpperCase(),
      isUnregisteredBoutique: isUnregistered,
      city,
      state: stateName,
      businessAddress,
      shopPhotoName,
    })
    setLoading(false)
    if (!res.ok) {
      setError(res.error ?? 'Registration failed.')
      return
    }
  }

  return (
    <div className="pt-24 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 mx-auto max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Trade Benefits & Current Status */}
        <div className="lg:col-span-5 space-y-6">
          <SectionHeading
            eyebrow="B2B Trade Onboarding"
            title="Unlock Direct Factory Wholesale Pricing"
            subtitle="VIPS India supplies verified boutiques, retailers, and distributors. Applications are reviewed by our Ahmedabad trade desk within 2 hours."
          />

          <div className="p-6 bg-[#1A0B0E] text-[#F9F5EF] border border-[#C59B5F]/35 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#DFC191]">
                {isSupabaseConfigured ? 'Supabase Live Auth' : 'Interactive B2B Mode'}
              </span>
              <ShieldCheck className="w-4 h-4 text-[#C59B5F]" />
            </div>

            {buyer ? (
              <div className="space-y-3 text-xs">
                <p className="text-[#F9F5EF]/80">
                  Signed in as <strong className="text-[#DFC191]">{buyer.businessName}</strong>
                </p>
                <div className="flex items-center justify-between p-3 bg-[#281116] border border-[#C59B5F]/25">
                  <span>Account Status</span>
                  <span
                    className={`px-2 py-0.5 uppercase tracking-[0.16em] text-[10px] font-semibold ${
                      buyer.approvalStatus === 'approved'
                        ? 'bg-[#1F5C42] text-[#F9F5EF]'
                        : 'bg-[#C59B5F] text-[#1A1615]'
                    }`}
                  >
                    {buyer.approvalStatus}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    to="/account"
                    className="px-4 py-2 bg-[#C59B5F] text-[#1A1615] uppercase tracking-[0.18em] text-[10px] font-semibold"
                  >
                    Open Buyer Dashboard
                  </Link>
                  {buyer.approvalStatus !== 'approved' && (
                    <button
                      type="button"
                      onClick={() => setApprovalStatus('approved')}
                      className="px-4 py-2 border border-[#DFC191]/50 text-[#DFC191] uppercase tracking-[0.16em] text-[10px] cursor-pointer"
                    >
                      Simulate Admin Approval
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <p className="text-[#F9F5EF]/75">
                  Want to explore the verified buyer dashboard and trade pricing immediately?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    signInDemoBuyer()
                    navigate('/account')
                  }}
                  className="w-full py-2.5 bg-[#C59B5F] text-[#1A1615] uppercase tracking-[0.18em] text-[11px] font-semibold cursor-pointer hover:bg-[#DFC191]"
                >
                  Sign In as Verified Demo Buyer
                </button>
              </div>
            )}
          </div>

          <div className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/30 space-y-3 text-xs text-[#6E635E]">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F] font-semibold">
              Required for Verification
            </p>
            <p className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#4A0E1B] shrink-0" />
              <span>15-digit GSTIN (or shop photo / visiting card for boutique resellers)</span>
            </p>
            <p className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#4A0E1B] shrink-0" />
              <span>Active WhatsApp number for LR & dispatch alerts</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Lock className="w-4 h-4 text-[#4A0E1B] shrink-0" />
              <span>Wholesale prices stay hidden until approved (admin-controlled gate)</span>
            </p>
          </div>
        </div>

        {/* Right: Tabbed Form */}
        <div className="lg:col-span-7 bg-[#FCF9F4] border border-[#C59B5F]/35 p-6 sm:p-10">
          <div className="flex border-b border-[#C59B5F]/25 mb-7">
            {(
              [
                { id: 'register', label: 'Wholesale Application' },
                { id: 'login', label: 'Existing Buyer Login' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMode(tab.id)
                  setError('')
                }}
                className={`pb-3.5 px-5 text-xs uppercase tracking-[0.2em] border-b-2 transition-colors cursor-pointer ${
                  mode === tab.id
                    ? 'border-[#4A0E1B] text-[#4A0E1B] font-semibold'
                    : 'border-transparent text-[#6E635E]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {error && (
            <div className="mb-5 p-3.5 bg-[#4A0E1B]/10 border border-[#4A0E1B]/40 text-xs text-[#4A0E1B]">
              {error}
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                  Business Email *
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="meera@vastracouture.in"
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-3 text-sm focus:outline-none focus:border-[#4A0E1B]"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                  Password *
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-3 text-sm focus:outline-none focus:border-[#4A0E1B]"
                />
              </div>
              <MagneticButton
                type="submit"
                variant="maroon"
                size="lg"
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Signing In...' : 'Access Buyer Portal'}
              </MagneticButton>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                    Business / Boutique Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Shreeji Ethnic Studio"
                    className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                    Proprietor / Buyer Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name"
                    className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="orders@boutique.in"
                    className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                    WhatsApp / Mobile *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                    Account Password *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                    GSTIN {!isUnregistered && '*'}
                  </label>
                  <input
                    type="text"
                    required={!isUnregistered}
                    disabled={isUnregistered}
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    placeholder="24AAHCV4921M1Z4"
                    className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm uppercase disabled:opacity-45 focus:outline-none focus:border-[#4A0E1B]"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs text-[#6E635E] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isUnregistered}
                  onChange={(e) => setIsUnregistered(e.target.checked)}
                  className="accent-[#4A0E1B]"
                />
                <span>Small boutique / composition reseller without GSTIN (verify via shop photo)</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ahmedabad"
                    className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                  Shop / Godown Delivery Address *
                </label>
                <textarea
                  rows={2}
                  required
                  value={businessAddress}
                  onChange={(e) => setBusinessAddress(e.target.value)}
                  placeholder="Full street address, market floor, and pincode"
                  className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#4A0E1B]"
                />
              </div>

              {/* Shop Photo Upload */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#8E6D3F] mb-1.5">
                  Shop Front or Visiting Card Photo
                </label>
                <label className="flex items-center justify-between gap-3 p-4 border border-dashed border-[#C59B5F]/60 bg-[#F9F5EF] cursor-pointer hover:border-[#4A0E1B] transition-colors">
                  <div className="flex items-center gap-3 text-xs text-[#6E635E]">
                    <UploadCloud className="w-5 h-5 text-[#4A0E1B] shrink-0" />
                    <span>
                      {shopPhotoName
                        ? `Selected: ${shopPhotoName}`
                        : 'Upload JPG/PNG of your storefront or visiting card'}
                    </span>
                  </div>
                  <Building2 className="w-4 h-4 text-[#C59B5F]" />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      setShopPhotoName(e.target.files?.[0]?.name ?? '')
                    }
                  />
                </label>
              </div>

              <MagneticButton
                type="submit"
                variant="maroon"
                size="lg"
                className="w-full"
                disabled={loading}
              >
                <Sparkles className="w-4 h-4" />
                {loading ? 'Submitting Application...' : 'Submit Wholesale Application'}
              </MagneticButton>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
