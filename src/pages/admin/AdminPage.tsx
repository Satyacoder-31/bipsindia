import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowLeft,
  BarChart3,
  Bell,
  Boxes,
  FileSpreadsheet,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  MessageSquareQuote,
  Palette,
  Settings,
  ShoppingCart,
  Tag,
  Users,
  X,
} from 'lucide-react'
import {
  ActivityLogModule,
  CmsModule,
  NotificationsModule,
  SettingsModule,
} from '@/components/admin/CmsSettingsAuditModules'
import { CustomersModule } from '@/components/admin/CustomersModule'
import { DashboardModule } from '@/components/admin/DashboardModule'
import { InventoryModule } from '@/components/admin/InventoryModule'
import { OrdersModule } from '@/components/admin/OrdersModule'
import { PricingModule } from '@/components/admin/PricingModule'
import { QuotesModule } from '@/components/admin/QuotesModule'
import { ReportsModule } from '@/components/admin/ReportsModule'
import { BrandLogo } from '@/components/ui/BrandLogo'
import {
  type AdminModuleId,
  ROLE_PERMISSIONS,
  type StaffRole,
  useAdminStore,
} from '@/store/useAdminStore'

const MENU_ITEMS: { id: AdminModuleId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'inventory', label: 'Inventory & SKUs', icon: Boxes },
  { id: 'pricing', label: 'Pricing & Coupons', icon: Tag },
  { id: 'orders', label: 'Orders & LR Dispatch', icon: ShoppingCart },
  { id: 'reports', label: 'Sales & GST Reports', icon: FileSpreadsheet },
  { id: 'customers', label: 'Buyers & Approvals', icon: Users },
  { id: 'enquiries', label: 'Enquiries & Quotes', icon: MessageSquareQuote },
  { id: 'cms', label: 'Content (CMS)', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'activity', label: 'Activity Audit Log', icon: Activity },
  { id: 'settings', label: 'Settings & Staff', icon: Settings },
]

export function AdminPage() {
  const {
    isAuthenticated,
    staffName,
    staffRole,
    notifications,
    loginStaff,
    logoutStaff,
    switchRole,
  } = useAdminStore()

  const [activeModule, setActiveModule] = useState<AdminModuleId>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [loginName, setLoginName] = useState('Bhavesh Patel')
  const [loginRole, setLoginRole] = useState<StaffRole>('Super Admin')

  const allowedModules = ROLE_PERMISSIONS[staffRole]
  const effectiveModule = allowedModules.includes(activeModule) ? activeModule : 'dashboard'
  const unreadCount = notifications.filter((n) => !n.read).length

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#1A0B0E] text-[#F9F5EF] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#231216] border border-[#C59B5F]/45 p-8 space-y-6">
          <div className="text-center space-y-2">
            <BrandLogo variant="light" className="justify-center" />
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#DFC191] pt-3">
              Restricted Staff Operations Console
            </p>
            <h1 className="font-serif text-3xl">Admin Sign In</h1>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              loginStaff(loginName || 'VIPS Admin', loginRole)
            }}
            className="space-y-4 text-xs"
          >
            <div>
              <label className="block uppercase tracking-[0.18em] text-[#DFC191] mb-1.5">
                Staff Name
              </label>
              <input
                type="text"
                required
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                className="w-full bg-[#1A0B0E] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm text-[#F9F5EF]"
              />
            </div>

            <div>
              <label className="block uppercase tracking-[0.18em] text-[#DFC191] mb-1.5">
                Access Role (RBAC)
              </label>
              <select
                value={loginRole}
                onChange={(e) => setLoginRole(e.target.value as StaffRole)}
                className="w-full bg-[#1A0B0E] border border-[#C59B5F]/40 px-3.5 py-2.5 text-sm text-[#F9F5EF]"
              >
                <option value="Super Admin">Super Admin</option>
                <option value="Manager">Manager</option>
                <option value="Inventory Staff">Inventory Staff</option>
                <option value="Sales Staff">Sales Staff</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#C59B5F] text-[#1A1615] font-semibold uppercase tracking-[0.2em] cursor-pointer hover:bg-[#DFC191]"
            >
              Enter Admin Console
            </button>
          </form>

          <Link
            to="/"
            className="block text-center text-xs text-[#DFC191]/80 hover:text-[#F9F5EF]"
          >
            ← Back to Public Wholesale Storefront
          </Link>
        </div>
      </div>
    )
  }

  const renderModule = () => {
    switch (effectiveModule) {
      case 'dashboard':
        return <DashboardModule />
      case 'inventory':
        return <InventoryModule />
      case 'pricing':
        return <PricingModule />
      case 'orders':
        return <OrdersModule />
      case 'reports':
        return <ReportsModule />
      case 'customers':
        return <CustomersModule />
      case 'enquiries':
        return <QuotesModule />
      case 'cms':
        return <CmsModule />
      case 'notifications':
        return <NotificationsModule />
      case 'activity':
        return <ActivityLogModule />
      case 'settings':
        return <SettingsModule />
      default:
        return <DashboardModule />
    }
  }

  const activeMeta = MENU_ITEMS.find((m) => m.id === effectiveModule)

  return (
    <div className="min-h-screen bg-[#F9F5EF] text-[#1A1615] flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex w-68 shrink-0 bg-[#1A0B0E] text-[#F9F5EF] flex-col justify-between border-r border-[#C59B5F]/25">
        <div>
          <div className="p-6 border-b border-[#C59B5F]/20">
            <BrandLogo variant="light" />
            <p className="mt-3 text-[10px] uppercase tracking-[0.26em] text-[#DFC191]">
              Operations Console
            </p>
          </div>

          <nav className="p-3 space-y-1">
            {MENU_ITEMS.filter((m) => allowedModules.includes(m.id)).map((item) => {
              const Icon = item.icon
              const active = effectiveModule === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveModule(item.id)}
                  className={`w-full px-3.5 py-2.5 text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#4A0E1B] text-[#F9F5EF] border-l-2 border-[#C59B5F] font-medium'
                      : 'text-[#F9F5EF]/75 hover:bg-white/5 hover:text-[#F9F5EF]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-[#C59B5F]" />
                    {item.label}
                  </span>
                  {item.id === 'notifications' && unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 bg-[#C59B5F] text-[#1A1615] text-[10px] font-bold">
                      {unreadCount}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#C59B5F]/20 space-y-3 text-xs">
          <div className="p-3 bg-[#281116] border border-[#C59B5F]/25">
            <p className="font-medium text-[#F9F5EF]">{staffName}</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#DFC191] mt-0.5 flex items-center gap-1">
              <Lock className="w-3 h-3" /> {staffRole}
            </p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[11px] text-[#DFC191] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Storefront
            </Link>
            <button
              type="button"
              onClick={logoutStaff}
              className="inline-flex items-center gap-1 text-[11px] text-[#F9F5EF]/70 hover:text-white cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-[#FCF9F4] border-b border-[#C59B5F]/30 px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 border border-[#C59B5F]/40"
              aria-label="Open admin sidebar"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#8E6D3F] flex items-center gap-1.5">
                <BarChart3 className="w-3 h-3" /> VIPS India ERP · {staffRole}
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#1A1615]">
                {activeMeta?.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <label className="hidden sm:inline text-[10px] uppercase tracking-[0.16em] text-[#6E635E]">
              RBAC Preview:
            </label>
            <select
              value={staffRole}
              onChange={(e) => switchRole(e.target.value as StaffRole)}
              className="bg-[#F9F5EF] border border-[#C59B5F]/45 px-3 py-1.5 text-xs font-medium"
            >
              <option value="Super Admin">Super Admin (All 11 Modules)</option>
              <option value="Manager">Manager (Ops & CMS)</option>
              <option value="Inventory Staff">Inventory Staff (Stock Only)</option>
              <option value="Sales Staff">Sales Staff (Orders & Buyers)</option>
            </select>

            <button
              type="button"
              onClick={() => setActiveModule('notifications')}
              className="relative p-2 border border-[#C59B5F]/40 bg-[#F9F5EF] cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 text-[#4A0E1B]" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#4A0E1B] text-white text-[9px] flex items-center justify-center rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">{renderModule()}</main>
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-black/60 flex">
          <div className="w-72 bg-[#1A0B0E] text-[#F9F5EF] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#C59B5F]/20">
                <BrandLogo variant="light" />
                <button type="button" onClick={() => setSidebarOpen(false)}>
                  <X className="w-5 h-5 text-[#DFC191]" />
                </button>
              </div>
              <nav className="mt-4 space-y-1">
                {MENU_ITEMS.filter((m) => allowedModules.includes(m.id)).map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveModule(item.id)
                        setSidebarOpen(false)
                      }}
                      className="w-full px-3 py-2.5 text-left text-xs flex items-center gap-3 hover:bg-white/5"
                    >
                      <Icon className="w-4 h-4 text-[#C59B5F]" />
                      {item.label}
                    </button>
                  )
                })}
              </nav>
            </div>
            <Link to="/" className="text-xs text-[#DFC191]">
              ← Return to Storefront
            </Link>
          </div>
          <div className="flex-1" onClick={() => setSidebarOpen(false)} />
        </div>
      )}
    </div>
  )
}
