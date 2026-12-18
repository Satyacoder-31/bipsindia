import { lazy, Suspense } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { RootLayout } from '@/components/layout/RootLayout'
import { HomePage } from '@/pages/HomePage'

const ShopPage = lazy(() => import('@/pages/ShopPage').then((m) => ({ default: m.ShopPage })))
const ProductDetailPage = lazy(() =>
  import('@/pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })),
)
const CollectionsPage = lazy(() =>
  import('@/pages/CollectionsPage').then((m) => ({ default: m.CollectionsPage })),
)
const LookbookPage = lazy(() =>
  import('@/pages/LookbookPage').then((m) => ({ default: m.LookbookPage })),
)
const BulkEnquiryPage = lazy(() =>
  import('@/pages/BulkEnquiryPage').then((m) => ({ default: m.BulkEnquiryPage })),
)
const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
)
const FaqPage = lazy(() => import('@/pages/FaqPage').then((m) => ({ default: m.FaqPage })))
const PolicyPage = lazy(() => import('@/pages/PolicyPage').then((m) => ({ default: m.PolicyPage })))
const WholesaleRegisterPage = lazy(() =>
  import('@/pages/WholesaleRegisterPage').then((m) => ({ default: m.WholesaleRegisterPage })),
)
const AccountPage = lazy(() =>
  import('@/pages/AccountPage').then((m) => ({ default: m.AccountPage })),
)
const CheckoutPage = lazy(() =>
  import('@/pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })),
)
const AdminPage = lazy(() =>
  import('@/pages/admin/AdminPage').then((m) => ({ default: m.AdminPage })),
)

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
})

function PageLoaderFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center pt-28">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-[#C59B5F]/30 border-t-[#4A0E1B] rounded-full animate-spin" />
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#8E6D3F]">
          Loading VIPS Atelier
        </p>
      </div>
    </div>
  )
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Suspense fallback={<PageLoaderFallback />}>
          <Routes>
            <Route element={<RootLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/lookbook" element={<LookbookPage />} />
              <Route path="/bulk-enquiry" element={<BulkEnquiryPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/shipping-returns" element={<PolicyPage kind="shipping" />} />
              <Route path="/privacy" element={<PolicyPage kind="privacy" />} />
              <Route path="/terms" element={<PolicyPage kind="terms" />} />
              <Route path="/wholesale-register" element={<WholesaleRegisterPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
            </Route>
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
