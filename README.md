# PharmaHUB — HTML / CSS / JavaScript version

Plain static site, no build step. Same Supabase database, same design tokens, same logic as the original.

## Run
Open `index.html` in a browser, or serve the folder:

    npx serve .        # or: python3 -m http.server 8080

Needs internet (Tailwind browser build, supabase-js, Google Font Cairo are loaded from CDNs).

## Files
- `index.html`        – page shell, Tailwind theme mapping, scripts
- `css/styles.css`    – colour / radius tokens (copied unchanged)
- `js/config.js`      – Supabase URL + publishable key (same project as the original)
- `js/supabase.js`    – client setup
- `js/i18n.js`        – English / Arabic text + the language button (English by default, choice saved in the browser; Arabic switches the page to right-to-left)
- `js/cart.js`        – cart logic (localStorage key `pharmahub-cart`)
- `js/ui.js`          – header, icons, order statuses (0 Pending … 4 Canceled)
- `js/pages-public.js`– landing + sign in / register (Admin vs Normal User)
- `js/pages-shop.js`  – shop, cart (place_order RPC), my orders
- `js/pages-admin.js` – admin: orders, medicines, categories, users
- `js/app.js`         – hash router (#/shop, #/cart, #/orders, #/admin, #/auth) + auth guard

## Notes
- If you deploy it, add the site URL under Supabase → Authentication → URL Configuration so the email-confirmation link returns to it.

## Top Offers + Investors (new)
1. Run `supabase/offers_investors.sql` once in Supabase → SQL Editor (adds the `investors` table and new `medicines` columns).
2. Admin → Medicines: each product now has Brand, Investor, Original price, Discount %, Usage details and "Show in Top Offers". The selling price is computed as original × (1 − discount%).
3. Offers show at the top of the Shop page and on the public landing page (the landing strip only appears if your Supabase policies let signed-out visitors read `medicines`).
4. Admin → Investors: ranking, best-selling products, and each investor's products with units sold + revenue (Pending/Delivering/Delivered orders only).
