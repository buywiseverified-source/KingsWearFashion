# Kings Wear Fashion

An online store for formal wear (suits, shirts and accessories) and African attire: [www.kingswearfashion.co.za](https://www.kingswearfashion.co.za)

| Part | Stack | Folder |
|------|-------|--------|
| API server | Node.js, Express, MongoDB (Mongoose), Google sign-in, Cloudinary image uploads | [`server/`](server) |
| Web client | Next.js 16 (App Router, Tailwind CSS), deploys to Vercel | [`client/`](client) |

## Features

- Product catalogue with categories (Suits, Shirts, Accessories, African Attire), search, sorting and pagination
- Colour guide on the home page: skin tone + event → recommended suit, shirt, tie and shoes
- Product pages with image gallery, size and colour selection
- Cart saved in the browser (localStorage)
- Sign in with Google. No passwords are stored.
- Checkout with delivery address. Prices and stock are checked on the server, and stock is reserved atomically.
- Delivery fee (free above a set amount) and VAT shown in the cart, at checkout and on orders. Prices include 15% VAT.
- Order emails: a confirmation to the customer, a new-order alert to the store, and an update to the customer when the order's status changes
- Order history for customers
- Admin panel for creating, editing and deleting products, uploading images to Cloudinary, and changing order status. Cancelling an order returns its items to stock.
- Contact, returns, privacy (POPIA) and terms pages
- `sitemap.xml` (every page and product, refreshed hourly) and `robots.txt` (keeps cart, checkout, orders and admin out of search results)
- Limits on repeated requests to sign-in and ordering

There is no payment step yet. Orders are created as `pending`, and an admin marks them `paid`, `shipped` and so on.

## Prerequisites

1. **Node.js 20+**
2. **MongoDB**: a local install or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
3. **Google OAuth Client ID**: Google Cloud Console → APIs & Services → Credentials → *Create OAuth client ID* → *Web application*.
   Add these **Authorised JavaScript origins**: `http://localhost:3000` and your Vercel URL.
4. **Cloudinary account**: cloud name, API key and API secret from the dashboard

## Run locally

```bash
# 1. API
cd server
cp .env.example .env        # fill in the values
npm install
npm run seed                # optional: adds 19 sample formal-wear products (no photos)
npm run dev                 # http://localhost:5000
npm test                    # API tests on a throwaway in-memory database

# 2. Client (in a second terminal)
cd client
cp .env.example .env.local  # set API_URL and GOOGLE_CLIENT_ID
npm install
npm run dev                 # http://localhost:3000
```

Fill in your shop's contact details (email, phone, WhatsApp, address) in [`client/src/lib/store.ts`](client/src/lib/store.ts). The footer and the contact, returns, privacy and terms pages use them. The policy pages are templates based on South African law (CPA, ECTA, POPIA). Have them checked before launch.

To get admin access, add your Google email to `ADMIN_EMAILS` in `server/.env`, then sign in. The **Admin** link appears in the navbar.

## Environment variables

**server/.env**

| Variable | Description |
|----------|-------------|
| `PORT` | API port (default 5000) |
| `NODE_ENV` | Set to `production` when deployed. This makes cookies cross-site and secure. |
| `CLIENT_URL` | Allowed client origins, comma-separated, e.g. `http://localhost:3000,https://kingswear.vercel.app` |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | A long random string |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `ADMIN_EMAILS` | Google emails that get the admin role, comma-separated |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Cloudinary credentials |
| `CLOUDINARY_FOLDER` | Cloudinary folder for uploads (default `kingswearfashion`) |
| `SHIPPING_FEE` | Delivery fee in rand (default `100`) |
| `FREE_SHIPPING_THRESHOLD` | Free delivery for orders of this subtotal or more (default `1500`; `0` = never free) |
| `VAT_RATE` | VAT included in prices (default `0.15`) |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | Mail server for order emails. Leave `SMTP_HOST` empty to turn emails off. For Gmail, use `smtp.gmail.com`, port `465` and an [app password](https://myaccount.google.com/apppasswords). |
| `MAIL_FROM` | Sender shown on emails, e.g. `Kings Wear Fashion <orders@yourdomain.co.za>` |
| `STORE_EMAIL` | Where new-order alerts go |
| `STORE_NAME` | Shop name used in emails (default `Kings Wear Fashion`) |

**client/.env.local**

| Variable | Description |
|----------|-------------|
| `API_URL` | API base URL, e.g. `http://localhost:5000` |
| `GOOGLE_CLIENT_ID` | The same Google client ID as the server |
| `CURRENCY` | ISO 4217 currency code for prices (default `ZAR`, shown as `R 3,499.00`) |
| `SITE_URL` | Optional. The shop's public address for `sitemap.xml` and `robots.txt`. On Vercel it defaults to `https://www.kingswearfashion.co.za`. |

## API

| Method | Path | Access |
|--------|------|--------|
| GET | `/api/health` | public |
| GET | `/api/settings` | public. Delivery fee, free-delivery threshold and VAT rate. |
| POST | `/api/auth/google` `{ credential }` | public. Verifies the Google ID token and returns `{ user, token }`. |
| GET | `/api/auth/me` | signed in |
| POST | `/api/auth/logout` | public |
| GET | `/api/products?category=&q=&featured=&sort=newest\|price\|-price&page=&limit=` | public |
| GET | `/api/products/:slug` | public |
| POST / PUT / DELETE | `/api/products[/:id]` | admin |
| POST | `/api/upload` (multipart field `images`, up to 8 files, 4 MB each) | admin |
| DELETE | `/api/upload` `{ publicId }` | admin |
| POST | `/api/orders` `{ items: [{ productId, quantity, size, color }], shippingAddress }` | signed in |
| GET | `/api/orders/mine` | signed in |
| GET | `/api/orders/:id` | owner or admin |
| GET | `/api/orders` | admin |
| PATCH | `/api/orders/:id/status` `{ status }` | admin. Cancelling returns stock; a cancelled order can't be reopened. |

Requests are limited per IP address: 300 per 15 minutes overall, 20 sign-ins per 15 minutes, and 10 orders per hour. On Vercel each serverless instance counts separately, so these slow down abuse rather than enforce exact limits.

Requests are authenticated with an httpOnly cookie or an `Authorization: Bearer <token>` header. The client uses the header because browsers often block cross-site cookies.

## Deployment

**Client → Vercel.** Import the repo into Vercel, set **Root Directory** to `client`, and add the three client environment variables (`API_URL`, `GOOGLE_CLIENT_ID`, `CURRENCY`). They are read at build time, so redeploy after changing them.

**Server → Vercel** (or any Node host). Run `vercel` inside `server/`. Project names must be lowercase, e.g. `kwf-server`. Vercel detects Express and runs `src/index.js` as a serverless function: the file exports the app, and it only calls `app.listen` when not running on Vercel. In the project's settings, add the server env vars listed above (`NODE_ENV` is set to `production` automatically). Set `CLIENT_URL` to the client's Vercel URL. Then run `vercel --prod`.

- **MongoDB Atlas**: under Network Access, allow `0.0.0.0/0`, because Vercel functions don't have fixed IP addresses.
- **Image uploads**: each file must be under 4 MB, because Vercel limits request bodies to 4.5 MB. The admin form uploads one file per request.
- Visit `/api/health` on the deployed server to check it. `missingEnv` lists any required variables that aren't set.

On other hosts (Render, Railway, a VPS), use root directory `server`, start command `npm start` and the same env vars.

Finally, add the client's Vercel URL to the Google OAuth authorised JavaScript origins.

## Sample catalogue

The seed products have no photos: the shop draws each one (suit, shirt, tie, bow tie, pocket square or cufflinks) in its colour. Upload real photos in the admin panel and they replace the drawing. Re-running `npm run seed` updates and tidies only the sample products (marked `sample`), never products created in Admin. Review the sample names, prices and descriptions, or delete them, before going live.



# KingsWearFashion
https://www.kingswearfashion.co.za/
