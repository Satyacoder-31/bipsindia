import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  id: string
  sku: string
  name: string
  fabric: string
  image: string
  packLabel: string // e.g., "Set of 5 (S–XXL)"
  pcsPerPack: number
  packCount: number
  unitPrice: number
  moqPacks: number
}

interface CartState {
  items: CartItem[]
  isDrawerOpen: boolean
  isWholesaleApproved: boolean
  setDrawerOpen: (open: boolean) => void
  toggleWholesaleApproved: () => void
  addItem: (item: CartItem) => void
  updatePackCount: (id: string, packCount: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
  getTotalPieces: () => number
  getSubtotal: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [
        {
          id: 'vips-101-maroon',
          sku: 'VIPS-ANR-101',
          name: 'Zardozi Heritage Silk Anarkali Kurti',
          fabric: 'Chanderi Silk Blend',
          image: '/images/hero-vips.jpg',
          packLabel: 'Set of 6 (S, M, L, XL, XXL, 3XL)',
          pcsPerPack: 6,
          packCount: 2,
          unitPrice: 895,
          moqPacks: 1,
        },
        {
          id: 'vips-204-ivory',
          sku: 'VIPS-STR-204',
          name: 'Noor Ivory Woven Straight-Cut Set',
          fabric: 'Pure Mulmul & Chanderi',
          image: '/images/editorial-ivory-kurti.jpg',
          packLabel: 'Set of 5 (S–XXL)',
          pcsPerPack: 5,
          packCount: 2,
          unitPrice: 640,
          moqPacks: 1,
        },
      ],
      isDrawerOpen: false,
      isWholesaleApproved: true,
      setDrawerOpen: (open) => set({ isDrawerOpen: open }),
      toggleWholesaleApproved: () =>
        set((state) => ({ isWholesaleApproved: !state.isWholesaleApproved })),
      addItem: (newItem) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === newItem.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === newItem.id
                  ? { ...i, packCount: i.packCount + newItem.packCount }
                  : i,
              ),
              isDrawerOpen: true,
            }
          }
          return {
            items: [...state.items, newItem],
            isDrawerOpen: true,
          }
        }),
      updatePackCount: (id, packCount) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, packCount: Math.max(i.moqPacks, packCount) } : i,
          ),
        })),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),
      clearCart: () => set({ items: [] }),
      getTotalPieces: () =>
        get().items.reduce((sum, item) => sum + item.pcsPerPack * item.packCount, 0),
      getSubtotal: () =>
        get().items.reduce(
          (sum, item) => sum + item.unitPrice * item.pcsPerPack * item.packCount,
          0,
        ),
    }),
    {
      name: 'vips-wholesale-cart',
      partialize: (state) => ({
        items: state.items,
        isWholesaleApproved: state.isWholesaleApproved,
      }),
    },
  ),
)
