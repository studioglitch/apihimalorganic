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
2. Log in with the `ADMIN_USERNAME` and `ADMIN_PASSWORD` values configured in the server environment.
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

### Configure the admin login

Set `ADMIN_USERNAME` and `ADMIN_PASSWORD` as server environment variables. They are checked by `/api/admin/login`; the session is an eight-hour, signed, `httpOnly` cookie. No demo credentials are built into the app.

### Supabase setup

The database migration is in `supabase/migrations/`. It creates products, orders, and wholesale leads tables with Row Level Security enabled. The first products API request seeds the table with the 33 products in `src/data/products.ts` if it is empty.

Create a local `.env.local` using `.env.example` as a template. Set:

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase publishable/anon key
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase secret/service-role key; server-only, never use a `NEXT_PUBLIC_` prefix
- `ADMIN_USERNAME` — your chosen admin username
- `ADMIN_PASSWORD` — a long, unique admin password

Do not commit `.env.local` or real keys.

---

## 📸 How to Replace Product Photos

### Option A: Direct Web Image URL (Fastest via Admin)
1. Go to `/admin`, click **Edit** on any product.
2. Paste any image URL into the **"फोटोको URL (Image URL)"** field (Unsplash, Cloudinary, Imgur, or your own hosting).
3. The preview thumbnail will update instantly. Click **"सुरक्षित गर्नुहोस् (Save Product)"**.

### Option B: Local Images in `public/` folder
1. Place your new image file inside the `public/` directory (e.g. `public/products/apple.jpg`).
2. In the Admin Panel or in `src/data/products.ts`, set the image path to:
   ```ts
   image: '/products/apple.jpg'
   ```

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
   git add -A -- .gitignore .env.example README.md package.json package-lock.json next.config.ts tsconfig.json postcss.config.mjs tailwind.config.js app public src supabase
   git commit -m "Connect Api Himal Organic store backend"
   git branch -M main
   git remote add origin https://github.com/studioglitch/apihimalorganic.git
   git push -u origin main
   ```

2. **Import and deploy on Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new).
   - Choose **Import Git Repository**, connect GitHub, and select `studioglitch/apihimalorganic`.
   - Keep the Next.js framework preset and root directory `./`.
   - Before deploying, open **Project → Settings → Environment Variables** and add these five variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_USERNAME`, and `ADMIN_PASSWORD`.
   - Copy the Supabase URL and anon/publishable key from **Supabase → Project Settings → API**. Copy the service-role/secret key there too; keep it only in the server-side `SUPABASE_SERVICE_ROLE_KEY` variable. Choose your own `ADMIN_USERNAME` and a long, unique `ADMIN_PASSWORD`—do not use demo credentials.
   - Apply the variables to **Production** (and Preview/Development if needed), then click **Deploy**. To add or change a value later, save it and use **Deployments → Redeploy** on the latest deployment.

3. **Use the free Vercel domain:**
   - Open **Project → Settings → Domains**, add `apihimalorganic.vercel.app`, and follow the dashboard steps. The domain must be available to your Vercel account.

---

## 🛡️ Trust & Claims Compliance

This website strictly adheres to authentic, transparent claims:
- No false claims such as "certified organic" without certification papers, "100% chemical-free", or "cures disease".
- Uses authentic terms: **Natural**, **Locally Sourced**, **Himalayan Origin**, **Fresh**, **Traditional**.
- Transparent origin tracking (e.g. Mustang, Jumla, Mude, Darchula/Api Himal, Kavre, Ilam).
- Transparent delivery area: **Kathmandu, Lalitpur, and Bhaktapur**.
- Transparent payment methods: **Cash on Delivery** and **WhatsApp order confirmation**.
