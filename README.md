# ASPHALT CLO — Commerce Platform

A responsive React storefront and admin dashboard starter for Asphalt Clo. Built with React, Vite, React Router and custom CSS.

## Live preview

[View the ASPHALT CLO storefront on GitHub Pages](https://vishnu17-ui.github.io/asphalt-clo/).

## Phase 1 included
- Responsive storefront homepage and navigation
- Shop catalogue with category filters and sorting
- Product detail pages with size selection
- Working client-side shopping bag (add, quantity update, remove)
- Collections, brand story, custom-order, wholesale and contact pages
- Admin dashboard UI with overview, products, orders, inventory, customers and analytics
- Responsive layouts for desktop, tablet and mobile

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The admin preview is at `/admin`.

Production build:

```bash
npm run build
```

## Important Phase 1 limitations
This is a frontend prototype. Product data and dashboard metrics are sample data. Forms show a local confirmation only; they do not send enquiries. Checkout does not create orders or collect payment. There is no authentication, backend, database, stock synchronization or payment gateway yet. Do not use the admin preview as a production admin system until authentication and server-side authorization are implemented.

## Planned production architecture

```text
asphalt-clo/
├── client/                 # React + Vite storefront and admin UI
│   └── src/
│       ├── admin/           # Admin pages and layout
│       ├── components/      # Shared storefront components
│       ├── context/         # Cart state (Phase 1 client-side)
│       ├── data/            # Seed/demo product data
│       └── pages/           # Storefront routes
├── server/                 # Planned Express API (Phase 2)
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── services/
├── docs/
└── README.md
```

## Proposed backend modules
- Authentication: customer/admin registration, login, refresh/session strategy, password reset, role permissions
- Catalogue: products, variants, categories, collections, media
- Inventory: SKU, size/color stock, reservations and stock movements
- Orders: checkout, order state transitions, cancellation and returns
- Payments: COD, eSewa, Khalti and bank-transfer proof/reconciliation
- Fulfilment: Nepal and international shipping zones, rates, tracking references
- Enquiries: wholesale requests and custom clothing briefs
- Notifications: email and order status messages
- Reporting: sales, product and customer analytics

## Initial MongoDB collections (planned)
`users`, `products`, `categories`, `collections`, `inventory`, `carts`, `orders`, `payments`, `shippingZones`, `customRequests`, `wholesaleEnquiries`, `reviews`, `coupons`, `auditLogs`.

## Security and production notes
- Never trust prices, totals, stock counts or roles submitted by the browser; calculate and authorize on the server.
- Verify eSewa/Khalti transactions server-to-server using their current official integration specifications before marking an order paid.
- Store secrets only in environment variables; keep `.env` out of Git.
- Add server-side validation, rate limiting, secure cookies/token handling, audit logs and backups before launch.
- International shipping, tax/duties, return policy and payment availability need to be confirmed for each destination market.

## Domain
Preferred domain: `asphaltclo.com`. Domain availability and DNS ownership have not been checked or configured.
