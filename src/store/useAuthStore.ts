import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '@/lib/supabase'
import { useCartStore } from '@/store/useCartStore'

export type BuyerApprovalStatus = 'pending' | 'approved' | 'rejected'

export interface BuyerProfile {
  id: string
  businessName: string
  contactName: string
  email: string
  phone: string
  gstin: string
  isUnregisteredBoutique: boolean
  city: string
  state: string
  businessAddress: string
  shopPhotoName?: string
  approvalStatus: BuyerApprovalStatus
  creditLimit: number
  outstandingBalance: number
  preferredTransporter: string
  createdAt: string
}

export interface BuyerAddress {
  id: string
  label: string
  recipientName: string
  phone: string
  line1: string
  city: string
  state: string
  pincode: string
  transporterPreference: string
  isDefault: boolean
}

export interface BuyerOrderItem {
  id: string
  sku: string
  name: string
  fabric: string
  image: string
  packLabel: string
  pcsPerPack: number
  packCount: number
  unitPrice: number
  moqPacks: number
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Packed'
  | 'Dispatched'
  | 'Delivered'
  | 'Cancelled'
  | 'Returned'

export interface BuyerOrder {
  id: string
  orderNumber: string
  invoiceNumber: string
  createdAt: string
  status: OrderStatus
  paymentMethod: 'Razorpay' | 'Bank Transfer / NEFT' | 'Credit Terms' | 'COD'
  paymentStatus: 'Paid' | 'Pending' | 'Partial'
  transporterName: string
  lrNumber: string
  subtotal: number
  gstAmount: number
  shippingAmount: number
  totalAmount: number
  shippingAddress: string
  buyerGstin: string
  items: BuyerOrderItem[]
}

const DEMO_BUYER: BuyerProfile = {
  id: 'buyer-vastra-01',
  businessName: 'Vastra Couture Studio',
  contactName: 'Meera Shah',
  email: 'meera@vastracouture.in',
  phone: '+91 98250 44120',
  gstin: '24AAHCV4921M1Z4',
  isUnregisteredBoutique: false,
  city: 'Surat',
  state: 'Gujarat',
  businessAddress: '18, Ghod Dod Road, Opp. Rangila Park, Surat - 395007, Gujarat',
  approvalStatus: 'approved',
  creditLimit: 250000,
  outstandingBalance: 42500,
  preferredTransporter: 'VRL Logistics',
  createdAt: '2026-04-12',
}

const INITIAL_ADDRESSES: BuyerAddress[] = [
  {
    id: 'addr-1',
    label: 'Flagship Boutique',
    recipientName: 'Meera Shah',
    phone: '+91 98250 44120',
    line1: '18, Ghod Dod Road, Opp. Rangila Park',
    city: 'Surat',
    state: 'Gujarat',
    pincode: '395007',
    transporterPreference: 'VRL Logistics',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Ring Road Godown',
    recipientName: 'Nilesh Shah',
    phone: '+91 98250 44121',
    line1: 'B-204, Millennium Textile Market, Ring Road',
    city: 'Surat',
    state: 'Gujarat',
    pincode: '395002',
    transporterPreference: 'TCI Express',
    isDefault: false,
  },
]

const INITIAL_ORDERS: BuyerOrder[] = [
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
      {
        id: 'vips-102',
        sku: 'VIPS-STR-102',
        name: 'Noor Ivory Woven Chanderi Straight Kurti',
        fabric: 'Chanderi Silk',
        image: '/images/editorial-ivory-kurti.jpg',
        packLabel: 'Set of 5 (S–XXL)',
        pcsPerPack: 5,
        packCount: 3,
        unitPrice: 640,
        moqPacks: 1,
      },
    ],
  },
  {
    id: 'ord-10011',
    orderNumber: 'VIPS-2026-0989',
    invoiceNumber: 'INV/26-27/0362',
    createdAt: '2026-11-22',
    status: 'Delivered',
    paymentMethod: 'Bank Transfer / NEFT',
    paymentStatus: 'Paid',
    transporterName: 'TCI Express',
    lrNumber: 'TCI-GJ-7741029',
    subtotal: 19300,
    gstAmount: 965,
    shippingAmount: 450,
    totalAmount: 20715,
    shippingAddress: '18, Ghod Dod Road, Surat - 395007, Gujarat',
    buyerGstin: '24AAHCV4921M1Z4',
    items: [
      {
        id: 'vips-105',
        sku: 'VIPS-CRD-105',
        name: 'Sabarmati Mustard Modal Ethnic Co-ord Set',
        fabric: 'Modal Rayon',
        image: '/images/kurti-coord-mustard.jpg',
        packLabel: 'Set of 5 (S–XXL)',
        pcsPerPack: 5,
        packCount: 4,
        unitPrice: 720,
        moqPacks: 1,
      },
      {
        id: 'vips-106',
        sku: 'VIPS-PLS-106',
        name: 'Navratna Midnight Navy Plus-Size A-Line',
        fabric: 'Silk Blend',
        image: '/images/kurti-plus-navy.jpg',
        packLabel: 'Set of 4 (3XL–6XL)',
        pcsPerPack: 4,
        packCount: 2,
        unitPrice: 790,
        moqPacks: 1,
      },
    ],
  },
]

interface AuthState {
  buyer: BuyerProfile | null
  addresses: BuyerAddress[]
  orders: BuyerOrder[]
  loginWithEmail: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  registerWholesaleBuyer: (payload: {
    businessName: string
    contactName: string
    email: string
    password: string
    phone: string
    gstin: string
    isUnregisteredBoutique: boolean
    city: string
    state: string
    businessAddress: string
    shopPhotoName?: string
  }) => Promise<{ ok: boolean; error?: string }>
  signInDemoBuyer: () => void
  logout: () => Promise<void>
  addAddress: (addr: Omit<BuyerAddress, 'id'>) => void
  setDefaultAddress: (id: string) => void
  removeAddress: (id: string) => void
  placeOrder: (order: BuyerOrder) => void
  setApprovalStatus: (status: BuyerApprovalStatus) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      buyer: DEMO_BUYER,
      addresses: INITIAL_ADDRESSES,
      orders: INITIAL_ORDERS,

      loginWithEmail: async (email, password) => {
        if (supabase) {
          const { error } = await supabase.auth.signInWithPassword({ email, password })
          if (error) return { ok: false, error: error.message }
        }
        const current = get().buyer
        const matched: BuyerProfile =
          current && current.email.toLowerCase() === email.toLowerCase()
            ? current
            : { ...DEMO_BUYER, email }
        set({ buyer: matched })
        useCartStore.setState({ isWholesaleApproved: matched.approvalStatus === 'approved' })
        return { ok: true }
      },

      registerWholesaleBuyer: async (payload) => {
        if (supabase) {
          const { data, error } = await supabase.auth.signUp({
            email: payload.email,
            password: payload.password,
            options: {
              data: {
                full_name: payload.contactName,
                business_name: payload.businessName,
              },
            },
          })
          if (error) return { ok: false, error: error.message }

          if (data.user) {
            await supabase.from('profiles').upsert({
              id: data.user.id,
              email: payload.email,
              full_name: payload.contactName,
              phone: payload.phone,
            })
            await supabase.from('buyers').upsert({
              profile_id: data.user.id,
              business_name: payload.businessName,
              gstin: payload.gstin || null,
              is_unregistered_boutique: payload.isUnregisteredBoutique,
              city: payload.city,
              state: payload.state,
              business_address: payload.businessAddress,
              approval_status: 'pending',
            })
          }
        }

        const newBuyer: BuyerProfile = {
          id: `buyer-${Date.now()}`,
          businessName: payload.businessName,
          contactName: payload.contactName,
          email: payload.email,
          phone: payload.phone,
          gstin: payload.gstin,
          isUnregisteredBoutique: payload.isUnregisteredBoutique,
          city: payload.city,
          state: payload.state,
          businessAddress: payload.businessAddress,
          shopPhotoName: payload.shopPhotoName,
          approvalStatus: 'pending',
          creditLimit: 0,
          outstandingBalance: 0,
          preferredTransporter: 'VRL Logistics',
          createdAt: new Date().toISOString().slice(0, 10),
        }

        set({
          buyer: newBuyer,
          addresses: [
            {
              id: `addr-${Date.now()}`,
              label: 'Registered Business',
              recipientName: payload.contactName,
              phone: payload.phone,
              line1: payload.businessAddress,
              city: payload.city,
              state: payload.state,
              pincode: '380002',
              transporterPreference: 'VRL Logistics',
              isDefault: true,
            },
          ],
        })
        useCartStore.setState({ isWholesaleApproved: false })
        return { ok: true }
      },

      signInDemoBuyer: () => {
        set({
          buyer: DEMO_BUYER,
          addresses: INITIAL_ADDRESSES,
          orders: INITIAL_ORDERS,
        })
        useCartStore.setState({ isWholesaleApproved: true })
      },

      logout: async () => {
        if (supabase) {
          await supabase.auth.signOut()
        }
        set({ buyer: null })
        useCartStore.setState({ isWholesaleApproved: false })
      },

      addAddress: (addr) =>
        set((state) => {
          const newAddr: BuyerAddress = { ...addr, id: `addr-${Date.now()}` }
          const existing = addr.isDefault
            ? state.addresses.map((a) => ({ ...a, isDefault: false }))
            : state.addresses
          return { addresses: [newAddr, ...existing] }
        }),

      setDefaultAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.map((a) => ({ ...a, isDefault: a.id === id })),
        })),

      removeAddress: (id) =>
        set((state) => ({
          addresses: state.addresses.filter((a) => a.id !== id),
        })),

      placeOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders],
        })),

      setApprovalStatus: (status) => {
        set((state) => ({
          buyer: state.buyer ? { ...state.buyer, approvalStatus: status } : null,
        }))
        useCartStore.setState({ isWholesaleApproved: status === 'approved' })
      },
    }),
    { name: 'vips-wholesale-auth' },
  ),
)
