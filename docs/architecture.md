# Asphalt Clo — Architecture Notes

## Product direction
A direct-to-consumer streetwear storefront for Asphalt Clo with retail, wholesale and custom clothing enquiries. Initial delivery scope is Nepal and international destinations. Payment methods planned: Cash on Delivery, eSewa, Khalti and bank transfer.

## Phase 1
React/Vite frontend, storefront routes, local cart state and admin UI preview. Sample catalogue and dashboard data only.

## Phase 2 — API and persistence
Express API with MongoDB/Mongoose. Suggested resource groups:
- `/api/auth`
- `/api/products`
- `/api/categories`
- `/api/collections`
- `/api/cart`
- `/api/orders`
- `/api/payments`
- `/api/shipping-zones`
- `/api/custom-requests`
- `/api/wholesale-enquiries`
- `/api/admin/analytics`

## Phase 3 — commerce workflows
Implement checkout, stock reservation, order lifecycle, payment verification, delivery tracking, customer accounts, admin permissions and notifications.

## Phase 4 — SaaS readiness
Only after the Asphalt Clo single-brand store is stable, introduce tenant-aware records (`tenantId`), tenant-scoped authorization, custom domains, subscription plans, billing, platform administration and data isolation tests. Do not add multi-tenancy prematurely to the first store release.
