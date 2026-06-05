# size-aware-ordering Specification

## Purpose
TBD - created by archiving change add-order-size-selector. Update Purpose after archive.
## Requirements
### Requirement: Customers can select a drink size before ordering
The system SHALL require a size selection for the currently selected drink in the order form before an order is submitted.

#### Scenario: Size options shown for selected drink
- **WHEN** a customer views the order form for a selected drink
- **THEN** the UI shows size choices derived from that drink's available sizes

#### Scenario: Invalid size is prevented
- **WHEN** a customer attempts to submit without a valid selected size
- **THEN** the UI blocks submission and prompts for a valid size selection

### Requirement: Displayed price reflects selected size
The system SHALL display the current drink price that corresponds to the selected size and update it whenever the selected drink or size changes.

#### Scenario: Price updates on size change
- **WHEN** a customer changes the selected size for a drink
- **THEN** the displayed price updates to the price for that size

#### Scenario: Price updates on drink change
- **WHEN** a customer changes the selected drink
- **THEN** the displayed price updates to the selected size price for the new drink (or a valid default size)

### Requirement: Submitted orders include selected size
The system SHALL send the selected size in the order payload when creating an order.

#### Scenario: Order request contains size
- **WHEN** a customer submits an order with a valid drink and size
- **THEN** the frontend sends `item_id` and `size` in the `POST /api/orders` request body

#### Scenario: No backend API expansion required
- **WHEN** size-aware ordering is implemented
- **THEN** the integration continues to use existing menu and order endpoints without adding new endpoints

