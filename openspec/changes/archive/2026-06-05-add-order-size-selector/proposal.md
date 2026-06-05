## Why

Customers currently cannot choose drink sizes in the order form, which makes pricing unclear and prevents size-specific orders from being placed correctly. Adding a size selector now aligns the frontend ordering flow with existing backend size-aware order handling and reduces order errors.

## What Changes

- Add a size selector (small, medium, large) to the order form UI.
- Update displayed price in the order form based on the selected size for the chosen drink.
- Send the selected size with order creation requests.
- Keep scope limited to size selection and price display behavior.
- Out of scope: drink customizations (milk, flavor, extra shots), menu data changes, new backend endpoints, and unrelated UI redesign.

## Capabilities

### New Capabilities
- `size-aware-ordering`: Allow customers to pick a drink size before ordering, show the price for that size, and submit the selected size in the order payload.

### Modified Capabilities
- None.

## Impact

- Frontend files: `frontend/index.html`, `frontend/script.js`, and potentially `frontend/style.css` for minimal selector/price display styling.
- Existing API usage: `POST /api/orders` request payload will include `size` from user selection.
- No backend endpoint additions or schema changes to menu source data.
