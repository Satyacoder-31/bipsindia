import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { type KurtiProduct, PRODUCTS } from '@/data/products'
import { FAQS, TESTIMONIALS } from '@/data/siteContent'
import type { BuyerOrder } from '@/store/useAuthStore'

export type StaffRole = 'Super Admin' | 'Manager' | 'Inventory Staff' | 'Sales Staff'

export type AdminModuleId =
  | 'dashboard'
  | 'inventory'
  | 'pricing'
  | 'orders'
  | 'reports'
  | 'customers'
  | 'enquiries'
  | 'cms'
  | 'settings'
  | 'notifications'
  | 'activity'

export const ROLE_PERMISSIONS: Record<StaffRole, AdminModuleId[]> = {
  'Super Admin': [
    'dashboard',
    'inventory',
    'pricing',
    'orders',
    'reports',
    'customers',
    'enquiries',
    'cms',
    'settings',
    'notifications',
    'activity',
  ],
  Manager: [
    'dashboard',
    'inventory',
    'pricing',
    'orders',
    'reports',
    'customers',
    'enquiries',
    'cms',
    'notifications',
    'activity',
  ],
  'Inventory Staff': ['dashboard', 'inventory', 'notifications'],
  'Sales Staff': ['dashboard', 'orders', 'customers', 'enquiries', 'notifications'],
}

export interface InventoryLogEntry {
  id: string
  sku: string
  productName: string
  changeQty: number
  newStockPacks: number
  reason: string
  actor: string
  timestamp: string
}

export interface AdminCoupon {
  id: string
  code: string
  description: string
  type: 'percentage' | 'fixed'
  value: number
  minOrder: number
  active: boolean
}

export interface AdminBuyerRow {
  id: string
  businessName: string
  contactName: string
  phone: string
  email: string
  gstin: string
  city: string
  state: string
  status: 'pending' | 'approved' | 'rejected'
  creditLimit: number
  outstanding: number
  totalOrders: number
  totalSpend: number
  customDiscountPct: number
  tags: string[]
}

export interface AdminQuoteRow {
  id: string
  quoteNumber: string
  businessName: string
  contactName: string
  phone: string
  city: string
  skus: string[]
  estimatedPcs: number
  privateLabel: boolean
  quotedAmount: number
  status: 'New' | 'Quoted' | 'Converted'
  notes: string
  createdAt: string
}

export interface ActivityLogEntry {
  id: string
  actor: string
  role: StaffRole
  action: string
  target: string
  timestamp: string
}

export interface NotificationItem {
  id: string
  type: 'order' | 'stock' | 'buyer'
  title: string
  detail: string
  time: string
  read: boolean
}

export interface StaffMember {
  id: string
  name: string
  email: string
  role: StaffRole
  active: boolean
}

interface AdminState {
  isAuthenticated: boolean
  staffName: string
  staffRole: StaffRole
  products: KurtiProduct[]
  inventoryLogs: InventoryLogEntry[]
  coupons: AdminCoupon[]
  seasonalSaleActive: boolean
  seasonalSalePct: number
  orders: BuyerOrder[]
  buyers: AdminBuyerRow[]
  quotes: AdminQuoteRow[]
  cmsHero: {
    eyebrow: string
    title: string
    subtitle: string
    ctaLabel: string
  }
  cmsTestimonials: typeof TESTIMONIALS
  cmsFaqs: typeof FAQS
  settings: {
    companyName: string
    gstin: string
    whatsapp: string
    freeTransportThreshold: number
    razorpayEnabled: boolean
    bankTransferEnabled: boolean
    codEnabled: boolean
    whatsappTemplateOrder: string
  }
  staffAccounts: StaffMember[]
  notifications: NotificationItem[]
  activityLogs: ActivityLogEntry[]

  loginStaff: (name: string, role: StaffRole) => void
  logoutStaff: () => void
  switchRole: (role: StaffRole) => void
  logAction: (action: string, target: string) => void

  adjustStock: (productId: string, deltaPacks: number, reason: string) => void
  upsertProduct: (product: KurtiProduct) => void
  deleteProduct: (productId: string) => void
  bulkAddProducts: (products: KurtiProduct[]) => void
  updateProductPricing: (
    productId: string,
    basePrice: number,
    moqPacks: number,
  ) => void

  toggleCoupon: (id: string) => void
  addCoupon: (coupon: Omit<AdminCoupon, 'id'>) => void
  toggleSeasonalSale: () => void

  updateOrderDetails: (
    orderId: string,
    patch: Partial<Pick<BuyerOrder, 'status' | 'lrNumber' | 'transporterName' | 'paymentStatus'>>,
  ) => void

  updateBuyerStatus: (buyerId: string, status: AdminBuyerRow['status']) => void
  updateBuyerCredit: (
    buyerId: string,
    creditLimit: number,
    customDiscountPct: number,
  ) => void

  updateQuoteStatus: (
    quoteId: string,
    status: AdminQuoteRow['status'],
    quotedAmount?: number,
  ) => void
  convertQuoteToOrder: (quoteId: string) => void

  updateCmsHero: (hero: AdminState['cmsHero']) => void
  updateSettings: (patch: Partial<AdminState['settings']>) => void
  markAllNotificationsRead: () => void
}

const INITIAL_ADMIN_ORDERS: BuyerOrder[] = [
  {
    id: 'ord-10025',
    orderNumber: 'VIPS-2026-1025',
    invoiceNumber: 'INV/26-27/0419',
    createdAt: '2026-12-17',
    status: 'Pending',
    paymentMethod: 'Bank Transfer / NEFT',
    paymentStatus: 'Pending',
    transporterName: 'VRL Logistics',
    lrNumber: '',
    subtotal: 34200,
    gstAmount: 1710,
    shippingAmount: 0,
    totalAmount: 35910,
    shippingAddress: 'MG Road, Camp, Pune - 411001, Maharashtra',
    buyerGstin: '27AADCP8120L1Z2',
    items: [
      {
        id: 'vips-107',
        sku: 'VIPS-FES-107',
        name: 'Rani Bagh Velvet-Touch Silk Festive Set',
        fabric: 'Silk Blend',
        image: '/images/hero-vips.jpg',
        packLabel: 'Set of 5 (S–XXL)',
        pcsPerPack: 5,
        packCount: 4,
        unitPrice: 1120,
        moqPacks: 1,
      },
      {
        id: 'vips-105',
        sku: 'VIPS-CRD-105',
        name: 'Sabarmati Mustard Modal Ethnic Co-ord Set',
        fabric: 'Modal Rayon',
        image: '/images/kurti-coord-mustard.jpg',
        packLabel: 'Set of 5 (S–XXL)',
        pcsPerPack: 5,
        packCount: 3,
        unitPrice: 720,
        moqPacks: 1,
      },
    ],
  },
  {
    id: 'ord-10024',
    orderNumber: 'VIPS-2026-1024',
    invoiceNumber: 'INV/26-27/0418',
    createdAt: '2026-12-10',
    status: 'Dispatched',
    paymentMethod: 'Razorpay',
    paymentStatus: 'Paid',
    transporterName: 'VRL Logistics',
    lrNumber: 'VRL-AMD-8849201',
    subtotal: 26390,
    gstAmount: 1320,
    shippingAmount: 0,
    totalAmount: 27710,
    shippingAddress: '18, Ghod Dod Road, Surat - 395007, Gujarat',
    buyerGstin: '24AAHCV4921M1Z4',
    items: [
      {
        id: 'vips-101',
        sku: 'VIPS-ANR-101',
        name: 'Zardozi Heritage Silk Anarkali Kurti',
        fabric: 'Silk Blend',
        image: '/images/hero-vips.jpg',
        packLabel: 'Set of 6 (S–3XL)',
        pcsPerPack: 6,
        packCount: 3,
        unitPrice: 895,
        moqPacks: 1,
      },
    ],
  },
  {
    id: 'ord-10021',
    orderNumber: 'VIPS-2026-1021',
    invoiceNumber: 'INV/26-27/0412',
    createdAt: '2026-12-06',
    status: 'Delivered',
    paymentMethod: 'Credit Terms',
    paymentStatus: 'Paid',
    transporterName: 'TCI Express',
    lrNumber: 'TCI-RJ-5510293',
    subtotal: 48500,
    gstAmount: 2425,
    shippingAmount: 0,
    totalAmount: 50925,
    shippingAddress: 'Johari Bazaar, Jaipur - 302003, Rajasthan',
    buyerGstin: '08AAACB4419Q1Z9',
    items: [
      {
        id: 'vips-103',
        sku: 'VIPS-COT-103',
        name: 'Bagru Emerald Mirror-Yoke Cotton Kurti',
        fabric: 'Pure Cotton',
        image: '/images/kurti-cotton-green.jpg',
        packLabel: 'Set of 5 (S–XXL)',
        pcsPerPack: 5,
        packCount: 10,
        unitPrice: 410,
        moqPacks: 2,
      },
    ],
  },
]

const INITIAL_BUYERS: AdminBuyerRow[] = [
  {
    id: 'b-1',
    businessName: 'Vastra Couture Studio',
    contactName: 'Meera Shah',
    phone: '+91 98250 44120',
    email: 'meera@vastracouture.in',
    gstin: '24AAHCV4921M1Z4',
    city: 'Surat',
    state: 'Gujarat',
    status: 'approved',
    creditLimit: 250000,
    outstanding: 42500,
    totalOrders: 14,
    totalSpend: 482000,
    customDiscountPct: 3,
    tags: ['VIP Boutique', 'Festive Buyer'],
  },
  {
    id: 'b-2',
    businessName: 'Noor Heritage Boutique',
    contactName: 'Zoya Siddiqui',
    phone: '+91 97920 11842',
    email: 'orders@noorlucknow.in',
    gstin: '09AABCN1942K1Z1',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    status: 'pending',
    creditLimit: 0,
    outstanding: 0,
    totalOrders: 0,
    totalSpend: 0,
    customDiscountPct: 0,
    tags: ['New Application'],
  },
  {
    id: 'b-3',
    businessName: 'Bansal Silk & Kurtis',
    contactName: 'Harshvardhan Bansal',
    phone: '+91 94140 88219',
    email: 'purchase@bansalsilk.co.in',
    gstin: '08AAACB4419Q1Z9',
    city: 'Jaipur',
    state: 'Rajasthan',
    status: 'approved',
    creditLimit: 500000,
    outstanding: 78000,
    totalOrders: 28,
    totalSpend: 1240000,
    customDiscountPct: 5,
    tags: ['Distributor', 'North Tier-A'],
  },
  {
    id: 'b-4',
    businessName: 'Deccan Ethnic Looms',
    contactName: 'Ananya Reddy',
    phone: '+91 98490 72310',
    email: 'ananya@deccanlooms.in',
    gstin: '36AAHCD8821P1Z5',
    city: 'Hyderabad',
    state: 'Telangana',
    status: 'pending',
    creditLimit: 0,
    outstanding: 0,
    totalOrders: 0,
    totalSpend: 0,
    customDiscountPct: 0,
    tags: ['New Application'],
  },
]

const INITIAL_QUOTES: AdminQuoteRow[] = [
  {
    id: 'q-1',
    quoteNumber: 'BQ-2026-881',
    businessName: 'Panchvati Studio',
    contactName: 'Kavita Kulkarni',
    phone: '+91 98220 34112',
    city: 'Pune, Maharashtra',
    skus: ['VIPS-ANR-101', 'VIPS-CRD-105'],
    estimatedPcs: 180,
    privateLabel: true,
    quotedAmount: 132000,
    status: 'Quoted',
    notes: 'Requires custom woven Panchvati neck tags & VRL express delivery.',
    createdAt: '2026-12-16',
  },
  {
    id: 'q-2',
    quoteNumber: 'BQ-2026-884',
    businessName: 'Kaveri Ethnic Emporium',
    contactName: 'Rajeshwari Nair',
    phone: '+91 98470 55412',
    city: 'Kochi, Kerala',
    skus: ['VIPS-PLS-106', 'VIPS-COT-103'],
    estimatedPcs: 120,
    privateLabel: false,
    quotedAmount: 64500,
    status: 'New',
    notes: 'Focus on 3XL–6XL plus size silk & daily cotton packs.',
    createdAt: '2026-12-18',
  },
]

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      isAuthenticated: true,
      staffName: 'Bhavesh Patel',
      staffRole: 'Super Admin',
      products: PRODUCTS,
      inventoryLogs: [
        {
          id: 'log-1',
          sku: 'VIPS-ANR-101',
          productName: 'Zardozi Heritage Silk Anarkali Kurti',
          changeQty: 25,
          newStockPacks: 48,
          reason: 'Narol Factory Lot #441 Received',
          actor: 'Prashant Parmar',
          timestamp: '2026-12-18 11:20',
        },
        {
          id: 'log-2',
          sku: 'VIPS-PTY-110',
          productName: 'Shabnam Wine Embroidered Georgette Gown Kurti',
          changeQty: -5,
          newStockPacks: 27,
          reason: 'Order #VIPS-2026-1020 Dispatched',
          actor: 'Bhavesh Patel',
          timestamp: '2026-12-17 16:45',
        },
      ],
      coupons: [
        {
          id: 'c-1',
          code: 'VIPS500',
          description: '₹500 off first wholesale order above ₹15,000',
          type: 'fixed',
          value: 500,
          minOrder: 15000,
          active: true,
        },
        {
          id: 'c-2',
          code: 'FESTIVE5',
          description: '5% trade rebate on cartons above ₹40,000',
          type: 'percentage',
          value: 5,
          minOrder: 40000,
          active: true,
        },
      ],
      seasonalSaleActive: false,
      seasonalSalePct: 8,
      orders: INITIAL_ADMIN_ORDERS,
      buyers: INITIAL_BUYERS,
      quotes: INITIAL_QUOTES,
      cmsHero: {
        eyebrow: 'Ahmedabad B2B Wholesale House',
        title: 'Wholesale Kurtis, Crafted in Ahmedabad.',
        subtitle:
          'Direct factory-to-boutique collections in pure cotton, modal rayon, georgette, and festive silk blends.',
        ctaLabel: 'Explore Trade Catalog',
      },
      cmsTestimonials: TESTIMONIALS,
      cmsFaqs: FAQS,
      settings: {
        companyName: 'VIPS India Apparel Pvt. Ltd.',
        gstin: '24AABCB9412K1Z8',
        whatsapp: '+91 93744 42511',
        freeTransportThreshold: 50000,
        razorpayEnabled: true,
        bankTransferEnabled: true,
        codEnabled: true,
        whatsappTemplateOrder:
          'Namaste {{buyer}}, your VIPS India order {{order_no}} has been dispatched via {{transporter}}. LR No: {{lr}}.',
      },
      staffAccounts: [
        { id: 'st-1', name: 'Bhavesh Patel', email: 'bhavesh@vipsindia.com', role: 'Super Admin', active: true },
        { id: 'st-2', name: 'Ishita Mehta', email: 'ishita@vipsindia.com', role: 'Manager', active: true },
        { id: 'st-3', name: 'Prashant Parmar', email: 'inventory@vipsindia.com', role: 'Inventory Staff', active: true },
        { id: 'st-4', name: 'Rohan Desai', email: 'sales@vipsindia.com', role: 'Sales Staff', active: true },
      ],
      notifications: [
        {
          id: 'n-1',
          type: 'order',
          title: 'New Wholesale Order #VIPS-2026-1025',
          detail: 'Panchvati Studio · ₹35,910 (NEFT Pending)',
          time: '14 mins ago',
          read: false,
        },
        {
          id: 'n-2',
          type: 'buyer',
          title: '2 Pending GST Buyer Applications',
          detail: 'Noor Heritage Boutique (Lucknow) & Deccan Ethnic Looms',
          time: '1 hr ago',
          read: false,
        },
        {
          id: 'n-3',
          type: 'stock',
          title: 'Low Stock Alert (<30 Sets)',
          detail: 'VIPS-PTY-110 (27 sets) & VIPS-PTY-129 (29 sets)',
          time: '3 hrs ago',
          read: false,
        },
      ],
      activityLogs: [
        {
          id: 'act-1',
          actor: 'Bhavesh Patel',
          role: 'Super Admin',
          action: 'Approved wholesale buyer & set ₹2,50,000 credit limit',
          target: 'Vastra Couture Studio',
          timestamp: '2026-12-18 10:15',
        },
        {
          id: 'act-2',
          actor: 'Prashant Parmar',
          role: 'Inventory Staff',
          action: 'Adjusted stock +25 sets (Narol Factory Lot #441)',
          target: 'VIPS-ANR-101',
          timestamp: '2026-12-18 11:20',
        },
      ],

      loginStaff: (name, role) =>
        set({ isAuthenticated: true, staffName: name, staffRole: role }),
      logoutStaff: () => set({ isAuthenticated: false }),
      switchRole: (role) => {
        const match = get().staffAccounts.find((s) => s.role === role)
        set({ staffRole: role, staffName: match?.name ?? get().staffName })
        get().logAction(`Switched active admin role view to ${role}`, 'RBAC Console')
      },

      logAction: (action, target) =>
        set((state) => ({
          activityLogs: [
            {
              id: `act-${Date.now()}`,
              actor: state.staffName,
              role: state.staffRole,
              action,
              target,
              timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
            },
            ...state.activityLogs,
          ],
        })),

      adjustStock: (productId, deltaPacks, reason) => {
        const target = get().products.find((p) => p.id === productId)
        if (!target) return
        const nextStock = Math.max(0, target.stockPacks + deltaPacks)
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, stockPacks: nextStock } : p,
          ),
          inventoryLogs: [
            {
              id: `log-${Date.now()}`,
              sku: target.sku,
              productName: target.name,
              changeQty: deltaPacks,
              newStockPacks: nextStock,
              reason,
              actor: state.staffName,
              timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
            },
            ...state.inventoryLogs,
          ],
        }))
        get().logAction(
          `Stock adjusted (${deltaPacks >= 0 ? `+${deltaPacks}` : deltaPacks} sets: ${reason})`,
          target.sku,
        )
      },

      upsertProduct: (product) => {
        const exists = get().products.some((p) => p.id === product.id)
        set((state) => ({
          products: exists
            ? state.products.map((p) => (p.id === product.id ? product : p))
            : [product, ...state.products],
        }))
        get().logAction(exists ? 'Updated product SKU' : 'Created new product SKU', product.sku)
      },

      deleteProduct: (productId) => {
        const target = get().products.find((p) => p.id === productId)
        set((state) => ({
          products: state.products.filter((p) => p.id !== productId),
        }))
        if (target) get().logAction('Deleted product SKU', target.sku)
      },

      bulkAddProducts: (newList) => {
        set((state) => ({ products: [...newList, ...state.products] }))
        get().logAction(`Bulk imported ${newList.length} SKUs via CSV`, 'Inventory CSV')
      },

      updateProductPricing: (productId, basePrice, moqPacks) => {
        const target = get().products.find((p) => p.id === productId)
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId
              ? {
                  ...p,
                  basePrice,
                  moqPacks,
                  moqPieces: moqPacks * p.pcsPerPack,
                  tiers: [
                    { minQty: 6, maxQty: 11, label: '6–11 pcs', price: basePrice },
                    { minQty: 12, maxQty: 49, label: '12–49 pcs', price: Math.round(basePrice * 0.93) },
                    { minQty: 50, maxQty: null, label: '50+ pcs', price: Math.round(basePrice * 0.87) },
                  ],
                }
              : p,
          ),
        }))
        if (target) {
          get().logAction(`Updated base rate to ₹${basePrice} & MOQ ${moqPacks} sets`, target.sku)
        }
      },

      toggleCoupon: (id) => {
        set((state) => ({
          coupons: state.coupons.map((c) => (c.id === id ? { ...c, active: !c.active } : c)),
        }))
        get().logAction('Toggled discount coupon status', id)
      },

      addCoupon: (coupon) => {
        set((state) => ({
          coupons: [{ ...coupon, id: `c-${Date.now()}` }, ...state.coupons],
        }))
        get().logAction(`Created coupon ${coupon.code}`, coupon.code)
      },

      toggleSeasonalSale: () => {
        set((state) => ({ seasonalSaleActive: !state.seasonalSaleActive }))
        get().logAction(
          `Toggled seasonal wholesale sale (${!get().seasonalSaleActive ? 'OFF' : 'ON'})`,
          'Pricing Engine',
        )
      },

      updateOrderDetails: (orderId, patch) => {
        const target = get().orders.find((o) => o.id === orderId)
        set((state) => ({
          orders: state.orders.map((o) => (o.id === orderId ? { ...o, ...patch } : o)),
        }))
        if (target) {
          get().logAction(
            `Updated order (${Object.entries(patch)
              .map(([k, v]) => `${k}: ${v}`)
              .join(', ')})`,
            target.orderNumber,
          )
        }
      },

      updateBuyerStatus: (buyerId, status) => {
        const target = get().buyers.find((b) => b.id === buyerId)
        set((state) => ({
          buyers: state.buyers.map((b) => (b.id === buyerId ? { ...b, status } : b)),
        }))
        if (target) {
          get().logAction(`Marked wholesale buyer as ${status}`, target.businessName)
        }
      },

      updateBuyerCredit: (buyerId, creditLimit, customDiscountPct) => {
        const target = get().buyers.find((b) => b.id === buyerId)
        set((state) => ({
          buyers: state.buyers.map((b) =>
            b.id === buyerId ? { ...b, creditLimit, customDiscountPct } : b,
          ),
        }))
        if (target) {
          get().logAction(
            `Set credit limit ₹${creditLimit.toLocaleString('en-IN')} & ${customDiscountPct}% custom discount`,
            target.businessName,
          )
        }
      },

      updateQuoteStatus: (quoteId, status, quotedAmount) => {
        set((state) => ({
          quotes: state.quotes.map((q) =>
            q.id === quoteId
              ? { ...q, status, quotedAmount: quotedAmount ?? q.quotedAmount }
              : q,
          ),
        }))
        get().logAction(`Updated bulk quote status to ${status}`, quoteId)
      },

      convertQuoteToOrder: (quoteId) => {
        const quote = get().quotes.find((q) => q.id === quoteId)
        if (!quote) return
        const orderNum = `VIPS-2026-${Math.floor(1030 + Math.random() * 899)}`
        const newOrder: BuyerOrder = {
          id: `ord-${Date.now()}`,
          orderNumber: orderNum,
          invoiceNumber: `INV/26-27/${Math.floor(420 + Math.random() * 500)}`,
          createdAt: new Date().toISOString().slice(0, 10),
          status: 'Confirmed',
          paymentMethod: 'Bank Transfer / NEFT',
          paymentStatus: 'Pending',
          transporterName: 'VRL Logistics',
          lrNumber: '',
          subtotal: quote.quotedAmount,
          gstAmount: Math.round(quote.quotedAmount * 0.05),
          shippingAmount: 0,
          totalAmount: Math.round(quote.quotedAmount * 1.05),
          shippingAddress: quote.city,
          buyerGstin: 'Pending Verification',
          items: [
            {
              id: `item-${Date.now()}`,
              sku: quote.skus[0] ?? 'VIPS-CUSTOM',
              name: `Bulk Quote Bundle (${quote.estimatedPcs} Pcs)`,
              fabric: 'Assorted',
              image: '/images/hero-vips.jpg',
              packLabel: `Custom Lot (${quote.estimatedPcs} Pcs)`,
              pcsPerPack: quote.estimatedPcs,
              packCount: 1,
              unitPrice: Math.round(quote.quotedAmount / Math.max(1, quote.estimatedPcs)),
              moqPacks: 1,
            },
          ],
        }

        set((state) => ({
          orders: [newOrder, ...state.orders],
          quotes: state.quotes.map((q) =>
            q.id === quoteId ? { ...q, status: 'Converted' } : q,
          ),
        }))
        get().logAction(`Converted quote ${quote.quoteNumber} to order ${orderNum}`, orderNum)
      },

      updateCmsHero: (cmsHero) => {
        set({ cmsHero })
        get().logAction('Updated Homepage Hero Banner CMS', 'CMS Banners')
      },

      updateSettings: (patch) => {
        set((state) => ({ settings: { ...state.settings, ...patch } }))
        get().logAction('Updated platform configuration settings', 'Settings')
      },

      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),
    }),
    { name: 'vips-admin-console' },
  ),
)
