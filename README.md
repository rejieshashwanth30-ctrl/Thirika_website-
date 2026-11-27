# THIRIKA AURA — Official E-Commerce & Service Web Application

A production-ready, responsive, and bilingual web application for **Thirika Aura**, an independent boutique offering authentic 1 gram gold jewellery, sacred fragrant sambirani, natural hair extensions, and made-to-measure blouse stitching.

---

## 1. Brand & Business Source of Truth

- **Brand Logo:** Features the swan and infinity-inspired gold illustration, `THIRIKA AURA` serif typography, and `EST. 2026` located at `/public/images/thirika-aura-logo.jpg`.
- **WhatsApp Contact Number:** `9363578091` (Click-to-chat formatted as `919363578091` in `https://wa.me/919363578091?text=...`).
- **Official YouTube Channel:** `https://youtube.com/@thirikaaura?si=py1T0u6R2CHd42Mo`.
- **Languages:** Complete English and Tamil (`தமிழ்`) interface with seamless language toggle.

---

## 2. Key Architecture & Features

### Public Website
- **Home Page:** Graceful hero with original brand logo, four signature category entrances, featured pieces, customer ratings showcase, official YouTube banner, and WhatsApp shopping call to actions.
- **Shop & Category Pages:** Filter by categories (`1 gram gold jewellery`, `sambirani`, `hair-extensions`, `blouse-stitching`), search keywords, price sorting, and in-stock toggles. Polished empty state when products are yet to be uploaded.
- **Product Detail Pages:** Responsive image gallery, item details, price in ₹ (INR), owner-defined options (e.g. Color/Design, Length, Fragrance), quantity selector, and dual actions:
  - **Order on WhatsApp:** Opens a pre-filled WhatsApp message with product name, selected options, quantity, price, and exact product URL.
  - **Add to Cart:** Adds to the persistent shopping cart drawer.
- **Shopping Cart:** Persistent multi-item cart (stored locally), quantity modification, subtotal calculation, and single-click **Order Cart on WhatsApp** button listing all items with links and estimated total.
- **Blouse Stitching Service Page:** Dedicated bespoke tailoring showcase with an enquiry form (Customer Name, Contact Number, Blouse Type/Neck Design, Measurements/Notes, Preferred Date). Automatically logs the enquiry to the admin dashboard and launches WhatsApp with a pre-filled consultation request and reminder to attach reference design images.
- **Customer Ratings & Moderation:** 1–5 star rating submission on product pages. Submissions enter a **pending** moderation queue by default; only approved ratings appear on public pages.
- **About, Contact, FAQ, Delivery, and Return Policy Pages:** Dynamic content sourced from site settings.

### Owner Administration Portal (`/admin`)
- **Protected by Server-Side Session:** Secure single-password login with `httpOnly`, `sameSite`, encrypted JWT cookie and brute-force protection, plus native Supabase Auth support.
- **Product Management:** Add, edit, publish/unpublish, mark in/out of stock, set featured status, custom display order, and upload real product photos with live previews.
- **Review Moderation:** View pending customer reviews, approve for public display, hide, or delete.
- **Stitching Enquiries:** Review customer bespoke tailoring requests and click to message them directly on WhatsApp.
- **Business Settings:** Update WhatsApp number, YouTube URL, contact info, brand story, delivery notes, and manage FAQs.

---

## 3. Technology Stack

- **Framework:** Next.js 14 (App Router) with TypeScript
- **Styling:** Tailwind CSS with warm ivory (`#FAF7F2`), soft cream (`#FDFBF7`), antique gold (`#A88338`), and deep charcoal text tokens
- **Typography:** Serif headlines (`Playfair Display`) & crisp sans-serif controls (`Inter`)
- **Icons:** `lucide-react`
- **Security & Auth:** `jose` (JWT) + Server-Side Session Cookies + Supabase Auth (`@supabase/ssr`)
- **Persistence & Cloud Storage:** Dual-mode architecture supporting **Supabase** (Postgres + Storage) with automatic local file-backed persistence fallback (`.data/store.json` and `public/uploads/`) for zero-configuration local runs.

---

## 4. Supabase Integration & Setup Guide

Thirika Aura is pre-configured to connect to Supabase.

### 4.1 Environment Configuration (`.env.local`)

Copy `.env.example` to `.env.local` if not already present. Configure your credentials:

```env
# Public site URL (used in WhatsApp message links and canonical metadata)
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# ------------------------------------------------------------------------------
# SUPABASE CONFIGURATION
# ------------------------------------------------------------------------------
NEXT_PUBLIC_SUPABASE_URL=https://jnzfwfsogdwnufbbedze.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_nZtKNBKqhrT4goHCrFTOwQ_ftMFjJRq

# Optional: Standard Supabase JWT Anon Key (found in Supabase Dashboard -> Settings -> API)
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Optional: Server-side Service Role Key (NEVER expose to client bundles!)
SUPABASE_SERVICE_ROLE_KEY=

# Private Admin User Email (for Supabase Auth private admin login)
SUPABASE_ADMIN_EMAIL=admin@thirikaaura.com

# ------------------------------------------------------------------------------
# OWNER ADMIN SECURITY
# ------------------------------------------------------------------------------
ADMIN_PASSWORD=Thirika@2026
ADMIN_JWT_SECRET=thirika-aura-super-secret-key-est2026-secure-session
```

> **Security Note:** `.env.local` is excluded from Git via `.gitignore`. Never commit or expose secret keys.

---

### 4.2 Applying Database Migrations

You can set up all database tables, indexes, security policies, and storage bucket configuration with a single SQL script:

1. Open your [Supabase Project Dashboard](https://supabase.com/dashboard).
2. Click on **SQL Editor** in the left sidebar.
3. Click **New Query**.
4. Open `supabase/full_setup.sql` from this repository (or copy lines from `supabase/migrations/001_initial_schema.sql` and `supabase/migrations/002_storage_and_auth.sql`).
5. Paste the SQL script into the query editor and click **Run**.

#### What this creates:
| Table / Bucket | Purpose | Row Level Security (RLS) Policy |
| :--- | :--- | :--- |
| `public.products` | Product catalog with prices, categories, options | Public reads published items; authenticated admin manages all |
| `public.product_images` | Associated product gallery images | Public reads images of published products; admin manages all |
| `public.product_reviews` | Customer ratings (1–5 stars) and feedback | Public reads approved reviews only; public inserts pending reviews; admin moderates |
| `public.site_settings` | Business details, WhatsApp number, FAQs | Public reads settings; authenticated admin updates |
| `public.stitching_enquiries` | Bespoke tailoring consultation requests | Public submits enquiries; authenticated admin views and manages |
| `storage.buckets['product-photos']` | Public image storage for uploaded product photos | Public read access; authenticated admin upload/update/delete permissions |

---

### 4.3 Creating the Private Admin User in Supabase Auth

To enable full Supabase Auth session support for the `/admin` portal:

1. In your Supabase Dashboard, navigate to **Authentication** -> **Users**.
2. Click **Add User** -> **Create User**.
3. Enter:
   - **Email:** `admin@thirikaaura.com` (or matching `SUPABASE_ADMIN_EMAIL` in `.env.local`)
   - **Password:** Your chosen admin password (e.g., `Thirika@2026`)
   - Check **Auto Confirm User?** so the user is instantly active.
4. Click **Create User**.

> **Single-Password Fallback:** Even before creating a Supabase Auth user, the admin portal at `/admin` works out-of-the-box using the secure `ADMIN_PASSWORD` server-signed session cookie.

---

### 4.4 How the Dual-Mode Resilience Architecture Works

Thirika Aura is engineered so that cloud database interruptions or incomplete migrations never take down the live website:

1. **Supabase First:** All queries (`getProducts`, `getProductBySlug`, `saveProduct`, `getProductReviews`, `getSiteSettings`, `submitStitchingEnquiry`) attempt to fetch from or write to Supabase.
2. **Seamless Fallback:** If Supabase returns an authorization error, missing table error, or network timeout, the application catches the notice, logs a server warning, and immediately serves from `.data/store.json`.
3. **Storage Fallback:** When uploading product photos in `/admin`, if the Supabase Storage bucket is not yet active, the image is automatically saved locally to `public/uploads/` and served cleanly.
4. **Zero Downtime:** Your patrons can always browse products, view ratings, submit tailoring requests, and place orders on WhatsApp without disruption.

---

### 4.5 Supabase SSR Helpers

The project includes modern Next.js 14 App Router cookie-based session helpers:

- `src/utils/supabase/client.ts`: Browser client using `@supabase/ssr` with `NEXT_PUBLIC_SUPABASE_URL` and publishable key.
- `src/utils/supabase/server.ts`: Server client using `@supabase/ssr` reading and writing cookies with `cookies()` from `next/headers`.
- `src/utils/supabase/middleware.ts`: Session refresher updating auth tokens in transit.
- `src/middleware.ts`: Next.js middleware running session refresh on non-static routes.

---

### 4.6 Verifying Connection & Diagnostics

Run the automated diagnostic tool anytime:

```bash
node scripts/verify-supabase.mjs
```

This verifies:
- `.env.local` configuration
- Connection to your Supabase project endpoint
- Status of all 5 database tables
- Storage bucket availability (`product-photos`)
- Local fallback data store status

---

## 5. Development & Production Run

### Prerequisites
- Node.js 18+ (tested with Node 20 / Node 24)
- npm or pnpm

### Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run diagnostics
node scripts/verify-supabase.mjs

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.  
Log in to the admin panel at [http://localhost:3000/admin](http://localhost:3000/admin) using password `Thirika@2026`.

### Production Build

```bash
# Build the production bundle
npm run build

# Start production server
npm run start
```

---

## 6. Project Structure

```
Thirika_aura/
├── public/
│   ├── images/
│   │   └── thirika-aura-logo.jpg     # Official brand logo
│   └── uploads/                      # Local uploaded product photos
├── scripts/
│   ├── verify.mjs                    # Visual and functional verification
│   ├── verify-motion.mjs             # Motion and animation verification
│   └── verify-supabase.mjs           # Supabase connection & diagnostics
├── src/
│   ├── app/
│   │   ├── about/                    # About brand page
│   │   ├── admin/                    # Admin portal
│   │   ├── api/                      # App Router API route handlers
│   │   ├── cart/                     # Cart page & WhatsApp checkout
│   │   ├── contact/                  # Contact & map page
│   │   ├── delivery/                 # Delivery policy page
│   │   ├── faq/                      # FAQ page
│   │   ├── return-policy/            # Return & exchange policy
│   │   ├── reviews/                  # Customer reviews & ratings
│   │   ├── shop/                     # Shop catalog & filters
│   │   ├── stitching/                # Blouse stitching service & enquiry
│   │   ├── layout.tsx                # Root layout with language & cart providers
│   │   └── page.tsx                  # Home page
│   ├── components/                   # Header, Footer, Hero, CartDrawer, etc.
│   ├── lib/
│   │   ├── auth.ts                   # Session and admin authentication
│   │   ├── db.ts                     # Dual-mode Supabase/Local store data layer
│   │   └── CartContext.tsx           # Shopping cart context
│   ├── locales/                      # Bilingual dictionaries (en.ts, ta.ts)
│   ├── types/                        # TypeScript domain interfaces
│   └── utils/
│       └── supabase/                 # SSR client, server, and middleware helpers
├── supabase/
│   ├── full_setup.sql                # Consolidated one-click setup script
│   └── migrations/
│       ├── 001_initial_schema.sql    # Tables and RLS policies
│       └── 002_storage_and_auth.sql  # Storage bucket and storage RLS
├── .env.example                      # Template for environment variables
├── .env.local                        # Local secrets (excluded from Git)
├── .gitignore                        # Git exclusion rules
├── package.json
└── README.md
```
