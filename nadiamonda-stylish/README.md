# Nadiamonda Stylish (نادياموندا ستايلش)

Multi-brand premium e-commerce storefront for Morocco (Cash on Delivery), built with **Next.js App Router + React + Tailwind CSS**.

## Brands (4 sister sectors)
- **Queen Stylish**: Women's clothing & pajamas (`queen-stylish`)
- **King Stylish**: Men's fashion (`king-stylish`)
- **QS Accessories**: Shoes, handbags, luxury packs (`qs-accessories`)
- **HighTech**: Electronics & smart gadgets (`hightech`)

## Key features
- Brand identity: Navy `#0B192C`, Teal `#008080`, Gold `#D4AF37`, clean flat neutral backgrounds
- Header: logo icon on the RIGHT, typography on the LEFT (as specified)
- Interactive 3D hero (React Three Fiber / Three.js) with floating fashion assets
- Multi-supplier schema (`affilo_ma`, `pyjama_chamal`, `rosans`) with per-variant stock
- Advanced conditional pricing engine + psychological charm rounding
- COD checkout form with quantity, live stock scarcity, out-of-stock blocking
- Secure server-side order proxy (`/api/orders/secure-route`) hiding supplier tokens
- Legal pages: CGV, Confidentialité (CNDP), Retour (7 days), À propos

## Pricing engine (exact logic)
- Global brand (`is_global_brand === true`): `(base_wholesale_price * 2) + 120 + deliveryFee`
- Local/normal: `base_wholesale_price + 100 + deliveryFee`
- Psychological charm rounding to endings: `19/29/39/49/59/69/79/89/99`

## Run locally
```bash
npm install
cp .env.example .env.local
# set AFFILO_API_KEY, PYJAMA_CHAMAL_TOKEN, ROSANS_TOKEN
npm run dev
```

## Deploy
Push to GitHub and import into Vercel. Add env vars in Vercel project settings:
- `AFFILO_API_KEY`
- `PYJAMA_CHAMAL_TOKEN`
- `ROSANS_TOKEN`
- `DEFAULT_DELIVERY_FEE` (optional, default 37)
- `NEXT_PUBLIC_SITE_URL`

## Important compliance notes (included in UI/legal pages)
- COD only
- Visual inspection allowed before payment to carrier
- **التقييس ممنوع عند الاستلام** (fittings prohibited before payment)
- Delivery 2-5 business days across Morocco
- 7-day exchange window for defects/size-color errors (per policy)
- Customer data used only for logistics/fulfillment (CNDP-aligned)