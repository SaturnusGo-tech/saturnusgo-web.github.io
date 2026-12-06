# Order Desk QA brief

Order Desk is a synthetic B2B fulfillment workspace. Browser actions and HTTP requests use the same data. Start an isolated test session, then reuse its UUID to correlate UI and API results. A session starts with three customers, three products, stock in East and West warehouses, and no orders. Sessions expire after 24 hours.

## Business rules

- A draft contains one or more distinct products with positive whole quantities. Drafts leave inventory unchanged.
- Reservation succeeds only when the chosen warehouse can fill every line. Available stock is on-hand stock minus reserved stock. A failed reservation changes no line, status, or audit event.
- Approval requires a reservation. A customer's approved, shipped and delivered orders use credit at order total less cumulative refunds. Approval can use exactly the remaining credit.
- Shipment requires approval and reduces both on-hand and reserved stock by the shipped quantities. Delivery requires shipment.
- A draft, reserved order or approved order can be canceled. All active reservations for the canceled order should be released. Shipment and delivery cannot be undone by cancellation.
- A delivered order accepts partial returns until every line is fully returned. Every accepted unit is put back in the same warehouse. Refunds accumulate at the original price and can never exceed the order total.
- Successful changes create one audit event each. Validation or domain conflicts leave state and audit unchanged. An idempotent replay does not create a second order or event.

## Agent assignment

Use the empty Falcon project selected by the operator. Build coverage for the order lifecycle, stock, credit, returns and audit in the browser and over HTTP. Check both warehouses and multiple order lines. Use independent sessions for scenarios that compare outcomes and the same session for a UI/API parity check. Try negative cases for rejected transitions and requests.

Use the linked OpenAPI or import the Postman starter as a starting point. Add meaningful saved HTTP checks to the Falcon project and execute them. Save actionable UI test cases and run them with evidence. For each reproducible mismatch, capture the session, expected and actual behavior, path or UI steps, relevant values and response status. File one bug report per distinct observed issue and link it to the run and case where the integration supports linking. Report what ran, what passed, what failed, any blockers, and the Falcon record links. Never submit a guessed bug as observed.
