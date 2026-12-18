import { useState } from 'react'
import { Bell, CheckCheck, CheckCircle2, History, Lock, Save, Shield } from 'lucide-react'
import { useAdminStore } from '@/store/useAdminStore'

export function CmsModule() {
  const { cmsHero, cmsTestimonials, cmsFaqs, updateCmsHero } = useAdminStore()
  const [heroForm, setHeroForm] = useState(cmsHero)
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    updateCmsHero(heroForm)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSave}
        className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#8E6D3F]">
              No-Code Storefront Editor
            </p>
            <h3 className="font-serif text-2xl font-medium">Homepage Hero Banner</h3>
          </div>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#1F5C42]">
              <CheckCircle2 className="w-4 h-4" /> Published to CMS
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#8E6D3F] mb-1">
              Eyebrow Tagline
            </label>
            <input
              type="text"
              value={heroForm.eyebrow}
              onChange={(e) => setHeroForm({ ...heroForm, eyebrow: e.target.value })}
              className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2.5"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#8E6D3F] mb-1">
              Primary CTA Label
            </label>
            <input
              type="text"
              value={heroForm.ctaLabel}
              onChange={(e) => setHeroForm({ ...heroForm, ctaLabel: e.target.value })}
              className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2.5"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#8E6D3F] mb-1">
              Hero Headline
            </label>
            <input
              type="text"
              value={heroForm.title}
              onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
              className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2.5"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#8E6D3F] mb-1">
              Hero Subcopy
            </label>
            <textarea
              rows={2}
              value={heroForm.subtitle}
              onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
              className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2.5"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.18em] cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" /> Save Banner Content
        </button>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-3">
          <h3 className="font-serif text-2xl font-medium">
            Published Testimonials ({cmsTestimonials.length})
          </h3>
          {cmsTestimonials.map((t) => (
            <div key={t.author} className="p-3.5 bg-[#F9F5EF] border border-[#C59B5F]/20 text-xs">
              <p className="font-semibold text-[#4A0E1B]">
                {t.author} · {t.store}
              </p>
              <p className="mt-1 text-[#6E635E]">“{t.quote}”</p>
            </div>
          ))}
        </div>

        <div className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-3">
          <h3 className="font-serif text-2xl font-medium">
            Wholesale FAQs ({cmsFaqs.length})
          </h3>
          {cmsFaqs.slice(0, 4).map((f) => (
            <div key={f.q} className="p-3.5 bg-[#F9F5EF] border border-[#C59B5F]/20 text-xs">
              <p className="font-semibold text-[#1A1615]">{f.q}</p>
              <p className="mt-1 text-[#6E635E] line-clamp-2">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SettingsModule() {
  const { settings, staffAccounts, updateSettings } = useAdminStore()
  const [form, setForm] = useState(settings)
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    updateSettings(form)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSave}
        className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-5 text-xs"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl font-medium">
            Company, GST, Gateways & WhatsApp Templates
          </h3>
          {saved && <span className="text-[#1F5C42] font-medium">Settings Saved</span>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#8E6D3F] mb-1">
              Legal Company Name
            </label>
            <input
              type="text"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2.5"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#8E6D3F] mb-1">
              Supplier GSTIN
            </label>
            <input
              type="text"
              value={form.gstin}
              onChange={(e) => setForm({ ...form, gstin: e.target.value })}
              className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2.5 font-mono"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#8E6D3F] mb-1">
              Trade WhatsApp Number
            </label>
            <input
              type="text"
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2.5"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-[#8E6D3F] mb-1">
              Free Transport Above (₹)
            </label>
            <input
              type="number"
              value={form.freeTransportThreshold}
              onChange={(e) =>
                setForm({ ...form, freeTransportThreshold: Number(e.target.value) })
              }
              className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2.5"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-5 pt-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.razorpayEnabled}
              onChange={(e) => setForm({ ...form, razorpayEnabled: e.target.checked })}
              className="accent-[#4A0E1B]"
            />
            <span>Razorpay Online B2B Checkout</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.bankTransferEnabled}
              onChange={(e) => setForm({ ...form, bankTransferEnabled: e.target.checked })}
              className="accent-[#4A0E1B]"
            />
            <span>NEFT / RTGS Bank Transfer</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.codEnabled}
              onChange={(e) => setForm({ ...form, codEnabled: e.target.checked })}
              className="accent-[#4A0E1B]"
            />
            <span>Cash on Delivery (Credit Buyers)</span>
          </label>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-[0.18em] text-[#8E6D3F] mb-1">
            WhatsApp Dispatch Alert Template
          </label>
          <textarea
            rows={2}
            value={form.whatsappTemplateOrder}
            onChange={(e) =>
              setForm({ ...form, whatsappTemplateOrder: e.target.value })
            }
            className="w-full bg-[#F9F5EF] border border-[#C59B5F]/40 px-3 py-2"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4A0E1B] text-[#F9F5EF] uppercase tracking-[0.18em] cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" /> Save Settings
        </button>
      </form>

      {/* Staff Accounts */}
      <div className="p-6 bg-[#FCF9F4] border border-[#C59B5F]/35 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl font-medium">Staff Accounts & RBAC Roles</h3>
          <Shield className="w-4 h-4 text-[#4A0E1B]" />
        </div>
        <div className="divide-y divide-[#C59B5F]/20 text-xs">
          {staffAccounts.map((st) => (
            <div key={st.id} className="py-3 flex items-center justify-between gap-3">
              <div>
                <p className="font-medium text-[#1A1615]">{st.name}</p>
                <p className="text-[#6E635E]">{st.email}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A0B0E] text-[#DFC191] text-[10px] uppercase tracking-[0.16em]">
                <Lock className="w-3 h-3" /> {st.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function NotificationsModule() {
  const { notifications, markAllNotificationsRead } = useAdminStore()

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-2xl font-medium">
          Email & WhatsApp Alert Center
        </h3>
        <button
          type="button"
          onClick={markAllNotificationsRead}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#C59B5F]/45 bg-[#FCF9F4] text-xs cursor-pointer"
        >
          <CheckCheck className="w-3.5 h-3.5 text-[#1F5C42]" /> Mark All Read
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`p-5 border flex items-start justify-between gap-4 ${
              n.read
                ? 'bg-[#FCF9F4] border-[#C59B5F]/25 opacity-75'
                : 'bg-[#FCF9F4] border-[#4A0E1B]'
            }`}
          >
            <div className="flex items-start gap-3">
              <Bell className="w-4 h-4 text-[#4A0E1B] shrink-0 mt-1" />
              <div>
                <p className="text-sm font-medium text-[#1A1615]">{n.title}</p>
                <p className="text-xs text-[#6E635E] mt-0.5">{n.detail}</p>
              </div>
            </div>
            <span className="text-[11px] text-[#8E6D3F] shrink-0">{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ActivityLogModule() {
  const { activityLogs } = useAdminStore()

  return (
    <div className="bg-[#FCF9F4] border border-[#C59B5F]/35 overflow-x-auto">
      <div className="p-5 border-b border-[#C59B5F]/25 flex items-center gap-2">
        <History className="w-4 h-4 text-[#4A0E1B]" />
        <h3 className="font-serif text-2xl font-medium">Admin Audit Trail</h3>
      </div>
      <table className="w-full text-xs text-left">
        <thead className="bg-[#1A1615] text-[#F9F5EF] uppercase tracking-[0.14em] text-[10px]">
          <tr>
            <th className="p-3.5">Timestamp</th>
            <th className="p-3.5">Staff Actor</th>
            <th className="p-3.5">Role</th>
            <th className="p-3.5">Action Performed</th>
            <th className="p-3.5">Entity / Target</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#C59B5F]/20">
          {activityLogs.map((log) => (
            <tr key={log.id}>
              <td className="p-3.5 text-[#6E635E]">{log.timestamp}</td>
              <td className="p-3.5 font-medium">{log.actor}</td>
              <td className="p-3.5">
                <span className="px-2 py-0.5 bg-[#EFE7DB] text-[10px] uppercase">
                  {log.role}
                </span>
              </td>
              <td className="p-3.5">{log.action}</td>
              <td className="p-3.5 font-mono text-[#4A0E1B]">{log.target}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
