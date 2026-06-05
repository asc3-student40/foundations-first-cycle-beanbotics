## Context

The current frontend order flow lets customers choose a drink item but not a size, even though menu items include size-specific pricing and the order API accepts a size field. This creates a mismatch between what customers see and what the backend expects for accurate pricing and order details.

Constraints:
- Keep current API surface unchanged (`POST /api/orders` already exists).
- Avoid introducing unrelated UI changes.
- Keep behavior aligned with available sizes/prices from the menu payload.

## Goals / Non-Goals

**Goals:**
- Add an explicit size selector (small, medium, large) in the order form.
- Ensure displayed order price updates when selected item or size changes.
- Ensure submitted order payload includes the selected size.
- Keep implementation minimal and consistent with existing vanilla JS architecture.

**Non-Goals:**
- No drink customization controls (milk, flavor, extra shots).
- No backend endpoint additions or contract expansion.
- No menu schema changes.
- No broader visual redesign beyond selector and related price display.

## Decisions

1. Drive selectable sizes from the selected menu item data.
- Rationale: Prevent invalid combinations and keep UI tied to source-of-truth menu payload.
- Alternative considered: Hardcode small/medium/large globally; rejected because item availability or pricing could diverge.

2. Recompute displayed price from current `{selectedItem, selectedSize}` state on every relevant UI change.
- Rationale: Centralized calculation avoids stale UI and duplicate logic.
- Alternative considered: Update price only on submit; rejected because users need pre-submit price visibility.

3. Keep backend unchanged and only adjust frontend request construction.
- Rationale: Existing endpoint already supports size; this minimizes risk and scope.
- Alternative considered: Introduce new endpoint or server-side inferred defaults; rejected as unnecessary and out of scope.

4. Validate size selection in frontend before submit.
- Rationale: Provides immediate feedback and avoids avoidable API errors.
- Alternative considered: Rely only on backend validation; rejected for poorer UX.

## Risks / Trade-offs

- [Risk] Menu data may not include all expected sizes for every item. -> Mitigation: Populate size options from item data and select a valid default from available sizes.
- [Risk] UI state can desynchronize if item changes and size remains invalid. -> Mitigation: Reset/normalize selected size when item changes, then recalculate price.
- [Trade-off] Minimal UI changes preserve scope but limit discoverability enhancements. -> Mitigation: Keep labels explicit and price text clear.
