# Order Desk business rules

Order Desk is a synthetic B2B fulfillment workspace. Start a test session to load three customers, three products and stock in the East and West warehouses. Each session starts without orders, keeps its own data and expires after 24 hours.

## Business rules

- A draft contains one or more distinct products with positive whole quantities. Drafts leave inventory unchanged.
- Reservation succeeds only when the chosen warehouse can fill every line. Available stock is on-hand stock minus reserved stock. A failed reservation changes no line, status, or audit event.
- Approval requires a reservation. A customer's approved, shipped and delivered orders use credit at order total less cumulative refunds. Approval can use exactly the remaining credit.
- Shipment requires approval and reduces both on-hand and reserved stock by the shipped quantities. Delivery requires shipment.
- A draft, reserved order or approved order can be canceled. All active reservations for the canceled order should be released. Shipment and delivery cannot be undone by cancellation.
- A delivered order accepts partial returns until every line is fully returned. Every accepted unit is put back in the same warehouse. Refunds accumulate at the original price and can never exceed the order total.
- Successful changes create one audit event each. Validation or domain conflicts leave state and audit unchanged. An idempotent replay does not create a second order or event.
