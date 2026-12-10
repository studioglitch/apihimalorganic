# Api Himal Organic - अपि हिमाल अर्गानिक

> **विशुद्ध प्राकृतिक । हिमाली उत्पादन । स्थानीय स्रोत ।**  
> *हिमाल र पहाडको प्राकृतिक पहिचान बोकेका खाद्यवस्तु तथा प्राकृतिक उत्पादनहरू, स्थानीय स्रोतबाट तपाईंको घरसम्म।*

A complete, mobile-first, production-ready bilingual e-commerce and wholesale web application built for **Api Himal Organic** located in Chabahil, Kathmandu, Nepal.

---

## 🏔️ Brand & Store Information

- **Brand:** Api Himal Organic | अपि हिमाल अर्गानिक
- **Main Store:** Chabahil, Kathmandu, Nepal
- **Phone / WhatsApp:** `+977 9865874683`
- **Email:** `apihimalorganicghar@gmail.com`
- **Facebook:** [https://www.facebook.com/apihimalorganic/](https://www.facebook.com/apihimalorganic/)
- **Store Hours:** 7:00 AM – 8:00 PM Everyday
- **Delivery Area:** Kathmandu, Lalitpur, and Bhaktapur
- **Delivery Policy:** **FREE delivery** on orders of Rs. 3,000 or above (Rs. 100 flat delivery for orders below Rs. 3,000).

---

## 🎨 Official Color Palette

- **Himalayan Forest Green:** `#244C38` (Primary, Buttons, Header)
- **Natural Leaf Green:** `#63845A` (Secondary & Badges)
- **Snow White:** `#F7F8F3` (Soft Background)
- **Earth Brown:** `#806044` (Natural Accents & Origins)
- **Himalayan Gold:** `#C9A45C` (Premium Highlights & Badges)
- **Charcoal:** `#303630` (Clean readable text)
- **WhatsApp Green:** `#25D366`

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser at http://localhost:3000
```

To build and start production mode locally:
```bash
npm run build
npm run start
```

---

## ⚙️ How to Use the Admin Panel (Change Prices & Stock)

1. Open your browser and navigate to **`/admin`** (e.g. `http://localhost:3000/admin`).
2. Log in using the administrator account created in Supabase Auth, then verify the TOTP code from your authenticator app.
3. In the Admin Dashboard you can:
   - **Edit any Product:** Click the **Edit (pencil)** button next to any product. You can modify:
     - Demo Price (in Rs.)
     - Product Name (Nepali & English)
     - Unit/Weight (e.g. `1 kg`, `500g`, `1 Dozen`)
     - Stock Availability (`In Stock`, `Seasonal`, `Pre-order`)
     - Category
     - Origin (e.g. `मार्फा, मुस्ताङ`, `जुम्ला`)
     - Description
     - Image URL
     - Featured flag (toggle on/off on homepage 8-item grid)
   - **Add New Products:** Click **"नयाँ उत्पादन थप्नुहोस् (Add Product)"** button at the top.
   - **Delete Products:** Click the red **Trash** icon.
   - **Reset to Defaults:** Click **"डेमो रिसेट (Reset Defaults)"** to restore initial demo data anytime.

Products are stored in Supabase. The browser keeps a local cache and uses it only if the product API/database is unavailable. Admin product writes and order/wholesale reads require the server-side service role key.

### Configure administrator authentication

Admin login uses Supabase Auth email/password and requires a verified TOTP factor (AAL2). The first login for the provisioned admin account prompts for TOTP enrollment; scan the QR code with an authenticator app and enter its six-digit code. Keep the setup key private. After MFA succeeds, the app issues an opaque, server-stored admin session with a two-hour idle timeout. Logout revokes that server record; Supabase Auth credentials are not retained in the admin session.

1. In Supabase Auth, create or invite the single administrator account with a strong, unique password. Disable public sign-ups and require email confirmation.
2. Enable TOTP MFA in the Supabase Auth settings and require the `aal2` assurance level for the project.
3. Add the user to `public.user_roles` as an admin from the Supabase SQL editor, replacing the email with the exact Auth account email:
   ```sql
   insert into public.user_roles (user_id, role)
   select id, 'admin'::public.app_role
   from auth.users
   where email = 'admin@example.com'
   on conflict (user_id) do update set role = excluded.role;
   ```
4. Sign in at `/admin` and complete TOTP enrollment. Establish and test an operator-controlled recovery procedure before launch; a lost authenticator may require the project operator to recover the account and re-enroll MFA.

Admin access is enforced by checking the authenticated Supabase user and `admin` row in `user_roles` before issuing a session, then validating the live session and role on every protected API request. Password storage and recovery are handled by Supabase Auth, not app environment variables.

### Supabase setup

The database migrations are in `supabase/migrations/`. They create products, orders, wholesale leads, server-side admin sessions, API rate-limit state, audit logs, and role scaffolding. RLS is enabled. The first products API request seeds the table with the 33 products in `src/data/products.ts` if it is empty.

Create a local `.env.local` using `.env.example` as a template. Set:

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase publishable/anon key
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase secret/service-role key; server-only, never use a `NEXT_PUBLIC_` prefix
- `NEXT_PUBLIC_SITE_URL` — optional canonical HTTPS site URL for validating own-host image URLs

Do not commit `.env.local` or real keys.

---

## 📸 How to Replace Product Photos

### Option A: Approved HTTPS Image URL (Fastest via Admin)
1. Go to `/admin`, click **Edit** on any product.
2. Paste an HTTPS JPG, PNG, or WebP URL into the **"फोटोको URL (Image URL)"** field. Supported hosts are Unsplash, Cloudinary, this deployment's own host, and the configured Supabase project host. Extensionless Unsplash photo URLs are allowed only on the recognized Unsplash image CDN path.
3. The preview thumbnail will update instantly. Click **"सुरक्षित गर्नुहोस् (Save Product)"**.

### Option B: Local Images in `public/` folder
1. Place your new image file inside the `public/` directory (e.g. `public/products/apple.jpg`).
2. Host the image on an approved HTTPS host and use its HTTPS URL in the Admin Panel or `src/data/products.ts`.

---

## 📱 Where to Change the WhatsApp Number

The official WhatsApp number is currently configured as **`+977 9865874683`** (numeric format: `9779865874683`).

If you ever need to change it, it is located in:
1. **Cart & WhatsApp Checkout Logic:**
   - File: `src/context/CartContext.tsx`
   - Line 44:
     ```ts
     const WHATSAPP_NUMBER = '9779865874683'; // Edit phone number here
     ```
2. **Product Quick Order & Direct Links:**
   - Search for `9779865874683` across `src/components/FloatingWhatsApp.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, and `src/app/contact/page.tsx`.

---

## 🌐 How to Deploy to Vercel

Deploying this Next.js project to [Vercel](https://vercel.com) takes less than 2 minutes:

1. **Push your repository to GitHub:**
   ```bash
   git add -A -- .gitignore .env.example README.md package.json package-lock.json next.config.ts tsconfig.json postcss.config.mjs tailwind.config.js .github public src supabase scripts
   git commit -m "Connect Api Himal Organic store backend"
   git branch -M main
   git remote add origin https://github.com/studioglitch/apihimalorganic.git
   git push -u origin main
   ```

2. **Import and deploy on Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new).
   - Choose **Import Git Repository**, connect GitHub, and select `studioglitch/apihimalorganic`.
   - Keep the Next.js framework preset and root directory `./`.
   - Before deploying, open **Project → Settings → Environment Variables** and add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and optionally `NEXT_PUBLIC_SITE_URL`.
   - Copy the Supabase URL and anon/publishable key from **Supabase → Project Settings → API**. Copy the service-role/secret key there too; keep it only in the server-side `SUPABASE_SERVICE_ROLE_KEY` variable. Admin credentials belong in Supabase Auth, never in Vercel environment variables.
   - Apply the variables to **Production** (and Preview/Development if needed), then click **Deploy**. To add or change a value later, save it and use **Deployments → Redeploy** on the latest deployment.

3. **Use the free Vercel domain:**
   - Open **Project → Settings → Domains**, add `apihimalorganic.vercel.app`, and follow the dashboard steps. The domain must be available to your Vercel account.

## 🛡️ Security hardening and staging

- Apply all migrations to a **staging Supabase branch/project first**. The order API writes with the service-role client after recalculating prices from active database products; the migrations revoke and assert the absence of direct `anon`/`authenticated` order inserts. The latest admin-session migration invalidates old shared-password sessions and requires reauthentication.
- Confirm the latest order-privilege assertion migration is recorded as applied. It fails if either role retains table-level or column-level order insert privileges. In staging, also verify direct inserts are denied and valid orders still succeed through `/api/orders`.
- API validation uses Zod, Nepal mobile numbers are normalized to `+977`, public form endpoints have server-side rate limits, and product image URLs are HTTPS allowlisted. Rate-limit and admin-session checks require the security migrations to be applied.
- The app does not expose a customer order lookup endpoint, so guest orders cannot be fetched by changing an order ID. Customer accounts are not implemented; guest checkout and WhatsApp remain available.
- The `user_roles` table authorizes the provisioned admin account; broader staff/customer account features are not implemented. Supabase Auth must have public sign-ups disabled and TOTP MFA configured to require AAL2.
- After the new Auth flow is deployed and verified, remove any obsolete `ADMIN_USERNAME` and `ADMIN_PASSWORD` values from Vercel environments. They are no longer read by the application.
- The repository now adds CSP/security headers. Vercel enforces HTTPS; HSTS is sent by the app. A strict CSP nonce causes dynamic page rendering; inline scripts are not permitted. Inline styles remain allowed for the current UI/library styling.
- GitHub Actions runs dependency auditing, lint, TypeScript checking, and a production build on pull requests and pushes to `main`/`staging`, using placeholder Supabase values for build-only config. It does not apply database migrations or replace staging acceptance checks.
- Configure GitHub branch protection to require the CI check; a workflow does not block merges unless repository rules require it.
- A `staging` branch was created locally for these changes. No Git remote is configured in this workspace, so no Vercel Preview deployment or live/staging test was possible here. Do not apply migrations to production until the staging release has passed checkout and admin verification.

## 💾 Backup and recovery

1. In the Supabase Dashboard, open the project's **Database → Backups** area and confirm daily backups are enabled and retained. Availability and retention depend on the Supabase plan.
2. If supported by the plan, enable **Point-in-Time Recovery (PITR)** from the project's database backup settings. Confirm the recovery window and take note of the restore procedure before launch.
3. For an additional CSV export, install the project dependencies and run:
   ```bash
   node --env-file=.env.local scripts/export-backup.mjs
   ```
   The command writes timestamped `products-*.csv` and `orders-*.csv` files under `backups/` (or a directory passed as the first argument). It uses the service-role key and exports customer phone/address data; encrypt the destination, restrict access, and never commit or email these files.
4. Test recovery using a staging project, not the production database. After a restore, verify products, order rows, RLS policies, and application connectivity before switching traffic.

---

## 🛡️ Trust & Claims Compliance

This website strictly adheres to authentic, transparent claims:
- No false claims such as "certified organic" without certification papers, "100% chemical-free", or "cures disease".
- Uses authentic terms: **Natural**, **Locally Sourced**, **Himalayan Origin**, **Fresh**, **Traditional**.
- Transparent origin tracking (e.g. Mustang, Jumla, Mude, Darchula/Api Himal, Kavre, Ilam).
- Transparent delivery area: **Kathmandu, Lalitpur, and Bhaktapur**.
- Transparent payment methods: **Cash on Delivery** and **WhatsApp order confirmation**.
# apihimalorganic
