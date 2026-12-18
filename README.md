# VIPS India — B2B Wholesale Kurti Platform

Luxury editorial B2B wholesale e-commerce platform for **VIPS India** (Ahmedabad, Gujarat), built with React, Vite, TypeScript, Tailwind CSS v4, GSAP ScrollTrigger, Framer Motion, Lenis, Zustand, TanStack Query, Supabase, and Razorpay.

---

## 1. Tech Stack

- **Frontend**: React 19, Vite 6, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), React Router v7
- **Animations**: GSAP (`ScrollTrigger`), Framer Motion, Lenis Smooth Scroll
- **State & Data**: Zustand (persisted Cart, Wishlist, Auth, Admin ERP), TanStack Query
- **Backend / Database**: Supabase (PostgreSQL, Auth, Storage, Row Level Security)
- **Payments**: Razorpay B2B Checkout + NEFT/RTGS Bank Transfer + Credit Terms + COD
- **Hosting**: Vercel (configured via `vercel.json`)

---

## 2. Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your credentials:
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
   VITE_VIPS_WHATSAPP=919374442511
   VITE_SITE_URL=https://vipsindia.com
   ```
   > **Note:** If Supabase or Razorpay keys are not set, the app runs seamlessly in interactive B2B Demo Mode so you can preview buyer registration, wholesale price gating, checkout, GST invoicing, and the `/admin` console immediately.

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Type-check & build for production**
   ```bash
   npm run build
   ```

---

## 3. Supabase Database & Auth Setup

Run the SQL scripts inside the Supabase SQL Editor **in exact order**:

1. `supabase/schema.sql` — Creates all 21 tables (`roles`, `profiles`, `categories`, `collections`, `products`, `product_variants`, `inventory_logs`, `buyers`, `addresses`, `coupons`, `orders`, `order_items`, `payments`, `invoices`, `quotes`, `enquiries`, `wishlists`, `banners`, `testimonials`, `activity_logs`, `settings`) with foreign keys, triggers, and indexes.
2. `supabase/rls.sql` — Enables Row Level Security and creates RBAC helper functions (`current_user_role`, `is_staff`, `is_admin_or_manager`, `current_buyer_id`).
3. `supabase/seed.sql` — Seeds roles, categories, collections, **32 sample kurti SKUs**, 150+ size variants, coupons (`VIPS500`, `FESTIVE5`), CMS banners, testimonials, settings, and storage buckets (`product-media`, `shop-verifications`, `invoices`).

---

## 4. Razorpay Integration

For live payments, include the Razorpay checkout script in `index.html` (or load dynamically) and set `VITE_RAZORPAY_KEY_ID` in `.env` and Vercel Environment Variables:
```html
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```
Verify payment signatures via a Supabase Edge Function (`razorpay-verify`) before marking live orders as `paid` in `public.payments`.

---

## 5. Deploying to Vercel

1. Push the repository to GitHub/GitLab.
2. Import the project in **Vercel** (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_RAZORPAY_KEY_ID` under **Project Settings → Environment Variables**.
4. Deploy. `vercel.json` automatically handles React Router SPA rewrites and security headers.
