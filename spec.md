# Æsthética

## Current State

A frontend-only aesthetic shop with 12 hardcoded products in `data/products.ts`. Features: category filtering, product detail modal, slide-in cart. No backend product persistence, no authentication, no admin controls.

## Requested Changes (Diff)

### Add
- User sign-in via Internet Identity (ICP's native auth -- Google OAuth is not supported on this platform)
- Admin panel accessible only to the store owner (the first/designated admin principal)
- Product management in admin panel: add, edit, and delete products (name, description, price, category, image hint)
- Products stored persistently in the backend canister

### Modify
- Products now loaded from the backend instead of a hardcoded frontend file
- Navbar gains a Sign In / Sign Out button and a link to the Admin panel (only shown when signed in as admin)

### Remove
- Hardcoded `data/products.ts` product list (replaced by backend-stored products, seeded on first run)

## Implementation Plan

1. Add `authorization` component for Internet Identity sign-in/sign-out
2. Update Motoko backend:
   - Store products as a mutable list (seeded with the existing 12 items on first deploy)
   - Expose: `getProducts`, `addProduct`, `updateProduct`, `deleteProduct`
   - Restrict write operations to a designated admin principal (the canister deployer / first caller)
3. Frontend changes:
   - Auth context: expose `identity`, `isAuthenticated`, `login`, `logout`, `isAdmin`
   - Navbar: add Sign In / Sign Out button; show Admin link when `isAdmin`
   - Admin panel page/modal: form to add a product, list of existing products with edit/delete controls
   - ProductGrid: load products from backend instead of hardcoded data
   - Loading and error states for product fetching
