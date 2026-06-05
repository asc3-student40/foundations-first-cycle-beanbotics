## 1. Order Form UI State

- [x] 1.1 Add size selection control to the order form markup in `frontend/index.html`.
- [x] 1.2 Add minimal associated styling in `frontend/style.css` to keep the selector and price display clear.
- [x] 1.3 Initialize and manage `selectedSize` state in `frontend/script.js` alongside selected item state.

## 2. Dynamic Price Behavior

- [x] 2.1 Populate size options from the selected menu item's available size/price data.
- [x] 2.2 Recompute and render displayed price when either selected item or selected size changes.
- [x] 2.3 Normalize selected size on item change (choose a valid default if previous size is unavailable).

## 3. Order Submission Integration

- [x] 3.1 Validate that a valid size is selected before submitting an order request.
- [x] 3.2 Update `POST /api/orders` request payload construction to include both `item_id` and `size`.
- [x] 3.3 Verify no new backend endpoints or menu schema changes are introduced.

## 4. Verification

- [ ] 4.1 Manually test small/medium/large selection flows to confirm price updates correctly.
- [ ] 4.2 Manually test successful order placement and confirm selected size is sent.
- [ ] 4.3 Manually test invalid/no-size scenarios to confirm submission is blocked with user feedback.
