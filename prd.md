# DriveNP — Product Requirements Document (PRD)

**Version:** 1.0  
**Date:** 30 December 2026  
**Status:** Development baseline — confirm the open decisions in Section 19 before implementation  
**Source proposal:** *DriveNP: AI-Powered and GPS-Based Vehicle Rental Management System*, 60 pages, submitted 23 December 2026  
**Product type:** Responsive web application for vehicle rental discovery, booking and rental operations in Nepal

---

## 1. Executive summary

DriveNP is a web-based vehicle rental platform intended to replace fragmented phone, paper-register and spreadsheet workflows with a centralized system. Customers should be able to discover vehicles, check availability for a date range, understand the full rental price, request a booking, pay through eSewa, and manage their rental history. Rental staff should be able to manage the fleet, bookings, customers, payments, handovers, returns, maintenance and operational reports.

The proposal also describes GPS tracking, geofencing, photo-based vehicle condition records, driving-licence OCR, recommendations, dynamic pricing, demand forecasting, fraud alerts and a Nepali/English chatbot. These are valuable extensions, but they have different data, hardware, privacy and integration requirements. They must not be treated as one equally sized feature set.

**Product recommendation:** build a dependable single-rental-operator MVP first. Make the code and data model capable of adding multiple rental businesses later, but do not build a public multi-vendor marketplace in the first release unless the project owner confirms that multiple independent rental companies are a mandatory requirement. Complete the booking-to-return lifecycle before investing heavily in AI or live GPS.

## 2. Source basis and critical review

### 2.1 What the proposal establishes

The proposal establishes the following intended scope:

- Customer registration, login and profile management.
- Vehicle discovery and filters for type, brand, price and availability.
- Vehicle detail pages and date-based booking.
- Automatic rental-price calculation and prevention of overlapping bookings.
- eSewa payment and payment records.
- Customer booking history, cancellation, status and reviews.
- Admin/owner management of vehicles, categories, customers, bookings, payments, returns and maintenance.
- Revenue and booking reports.
- Email/SMS notifications.
- GPS location, geofence alerts, trip history and distance-based service reminders.
- Photo-based check-out/check-in.
- AI recommendations, dynamic pricing, demand forecasting, licence OCR, fraud/risk alerts and an English/Nepali chatbot.
- React frontend, Node.js/Express backend, MySQL database, Python AI services, mapping/GPS integration and deployment.

The proposal's customer use-case diagram (printed page 17), admin use-case diagram (page 19), DFDs (pages 20–21), wireframes (pages 35–39), architecture diagram (page 40), ER diagram (page 41), API outline (pages 42–44), WBS (pages 25–27) and milestones (pages 28–31) were considered while preparing this PRD.

### 2.2 Material problems and gaps to resolve

1. **Unclear business model:** the proposal alternates between one owner/admin and a platform connecting multiple rental companies. Those are different products. A marketplace needs rental-company onboarding, tenant isolation, ownership of fleet records, commissions, dispute handling and possibly payouts. This PRD scopes the first release as one operator with admin/staff access.
2. **Unclear rental model:** the wireframe says “self-drive rentals”, but the proposal does not define whether vehicles are always self-drive, chauffeur-driven, or both. This PRD assumes self-drive as the first release. A driver/vehicle-with-driver service needs separate availability and pricing rules.
3. **Booking lifecycle is underspecified:** “booking”, “reservation”, “approval”, “payment”, “rental” and “return” are used somewhat interchangeably. This PRD defines explicit states and transitions.
4. **Double-booking prevention is not just a date check:** two customers can request the same vehicle at nearly the same time. The backend must enforce availability inside a database transaction and use a temporary hold/expiry policy.
5. **Payment API is incomplete:** the proposal lists a Khalti verification endpoint even though eSewa is the stated payment requirement. This PRD treats eSewa as the only MVP gateway. A browser success redirect is not proof of payment; the server must verify the transaction using the current merchant integration flow.
6. **GPS is not a map feature alone:** a map library displays coordinates; it does not produce them. A real tracker, SIM/data plan, device protocol, provider API, authentication and data-ingestion service are required. The proposal does not name a tracker model or provider.
7. **“AI” is too broad and data-dependent:** recommendations can start as transparent rule-based ranking. Forecasting and learned fraud detection require sufficient representative historical data. Dynamic pricing can harm customer trust if it changes prices unexpectedly.
8. **OCR cannot establish licence authenticity:** OCR extracts text. It cannot, by itself, prove a licence is genuine or belongs to the uploader. Human review is required for uncertain cases.
9. **Wazuh is misplaced:** the proposal mentions Wazuh in connection with monitoring AI modules. Wazuh is a security monitoring/SIEM platform, not an AI recommendation, OCR or chatbot framework. It is not required for the MVP.
10. **ER diagram is too small/incomplete for implementation:** the current diagram appears to contain Customer, Admin, Category, Vehicle, Booking, Payment, Review and Maintenance, but misses important entities such as booking status history, payment attempts, licence documents, condition inspections, notification logs, GPS devices/points, pricing rules and audit events. The customer table should not hold a single `booking_id`; one customer can have many bookings.
11. **API outline is not production-ready:** it lacks request/response schemas, validation, pagination, error format, authorization rules, idempotency, webhook handling and state-transition constraints.
12. **Schedule and budget are inconsistent:** the proposal gives an approximately 8-month VPS/GPS-oriented estimate in one section and a much smaller budget in another. These are not reconciled. Hardware, SMS, map usage, storage, hosting, AI APIs and GPS data costs need actual vendor quotations.
13. **Research gap is asserted, not proven:** the proposal describes weaknesses in existing platforms but provides limited named-product comparison, primary interviews or measured evidence from Nepalese rental businesses. Treat these as hypotheses until validated with actual rental operators and customers.
14. **No defined operational policies:** deposit amount, cancellation/refund rules, pickup/return grace period, late-fee formula, fuel policy, mileage limits, insurance, damage disputes, licence eligibility and minimum renter age are not specified. They must be agreed with the rental operator before launch.

### 2.3 Product assumptions used in this PRD

These are explicit working assumptions, not facts established by the proposal:

- One rental operator owns and manages the initial fleet.
- The first release supports self-drive vehicles.
- The initial user roles are Customer, Staff and Admin. Admin and Staff are internal users; only Admin can manage privileged settings and staff accounts.
- Vehicle pickup and return are coordinated by the operator. The system records requests and operational decisions; it does not autonomously hand over keys.
- Prices are stored in NPR and displayed with a clear currency label.
- The initial payment gateway is eSewa sandbox for development, then production credentials after merchant approval.
- The application is responsive web, not a native mobile app.
- English is required for the MVP. Nepali UI/chat support is an advanced feature unless explicitly required for assessment.
- The first release can demonstrate GPS with simulated/device test data if actual tracker procurement or protocol access is unavailable. Simulated data must be clearly labelled as demo data.
- The first release is a single operator; a future `organization_id` boundary can support multi-tenancy without exposing multi-vendor workflows now.

## 3. Product vision, goals and non-goals

### 3.1 Vision

Make vehicle rental discovery, booking and day-to-day fleet operations clearer, faster and more reliable for customers and rental operators in Nepal.

### 3.2 Product goals

1. Give customers a clear list of vehicles and date-specific availability.
2. Prevent overlapping confirmed bookings for the same vehicle.
3. Show an itemized price before a customer commits.
4. Keep booking, payment, pickup, return and maintenance records connected.
5. Give staff a single operational view of upcoming pickups, active rentals, returns and overdue vehicles.
6. Give admins reliable fleet, customer, payment and revenue records.
7. Add intelligent assistance only where the system has enough reliable data and a measurable user benefit.
8. Deliver a secure, tested, deployed web application suitable for a final-year project demonstration.

### 3.3 Success measures

MVP acceptance targets (project test targets, not claims about current business performance):

- 100% of automated concurrency tests for overlapping date requests result in at most one active reservation for a vehicle.
- Every confirmed booking has a valid price snapshot and a traceable payment/deposit decision.
- A customer can complete the primary flow—search, view, request, pay, and see booking status—without staff editing database records.
- Admin can complete vehicle creation, booking decision, pickup, return and maintenance workflows from the UI.
- All role-protected API tests reject unauthorized access.
- No payment is marked paid solely because a browser returns to a success URL.
- No critical/high severity security issue remains open at release.
- Core pages are usable at common mobile and desktop widths.
- Under normal test load, common read APIs target a p95 response time below 2.5 seconds, excluding external payment/map/AI provider latency.

### 3.4 Non-goals for MVP

- Public multi-vendor marketplace and rental-company self-onboarding.
- Native Android/iOS applications.
- Driver/transport booking, ride-hailing or route planning.
- Automated legal verification of driving licences.
- Fully autonomous fraud decisions or automatic customer rejection.
- AI-controlled automatic price changes.
- Continuous GPS tracking without a confirmed device/provider.
- Fleet telematics, engine diagnostics or remote immobilization.
- Automated insurance claims or legal damage adjudication.
- Khalti, cards or multiple payment providers in the first release.

## 4. Users, roles and permissions

### 4.1 Customer

A person who searches for a vehicle and requests/uses a rental.

Can:
- Register, log in, log out and manage own profile.
- Browse public vehicles and view details.
- Search/filter by dates, location, category, brand, price and selected attributes.
- View price estimates.
- Upload a driving licence document if the operator requires it.
- Create a booking request.
- Pay the required amount through eSewa.
- View only their own bookings, payments and receipts.
- Cancel a booking according to the configured policy.
- View pickup/return instructions and rental status.
- Submit a review only after an eligible completed rental.
- Contact support or use the chatbot if enabled.

Cannot:
- Create or edit vehicles.
- View another customer's personal data, documents, booking or payment.
- Change booking/payment state directly.
- Mark a payment successful.
- View internal risk flags or private admin notes.
- Access GPS data unless an explicit customer-facing tracking policy is later approved.

### 4.2 Staff

An internal operator who handles day-to-day rental operations.

Can:
- View operational dashboard.
- Manage assigned vehicle records if permitted.
- Review booking requests and update allowed booking states.
- Record pickup and return.
- Record condition inspection photos and notes.
- View customer information needed for the rental.
- Record offline/manual payments if the operator policy permits, with audit trail.
- Create maintenance records.

Cannot:
- Create or remove Admin accounts.
- Change payment gateway credentials or system-wide settings.
- Modify immutable payment transaction facts.
- Access all security/audit settings unless explicitly granted.

### 4.3 Admin

The business owner or system administrator.

Can:
- All Staff permissions.
- Manage staff accounts and roles.
- Manage categories, vehicles, rates, deposits, cancellation and late-fee policies.
- Manage all customers and bookings.
- View payment reconciliation and reports.
- Configure notification templates and integrations.
- Manage GPS/geofence configuration if enabled.
- View audit logs and system-level settings.

**Security rule:** role checks must be enforced by the backend on every protected endpoint. Hiding a button in React is not authorization.

## 5. Core user journeys

### 5.1 Customer booking journey

1. Customer opens vehicle discovery.
2. Selects pickup location, pickup date/time and return date/time.
3. System validates date range and returns vehicles available for the entire requested period.
4. Customer filters and opens a vehicle.
5. Vehicle detail shows specifications, images, rental rules, price per unit, deposit and availability.
6. Customer chooses dates and reviews a server-generated price quote.
7. Customer logs in/registers if not already authenticated.
8. Customer submits booking request.
9. System revalidates availability and creates a temporary reservation/booking in a pending-payment or pending-approval state.
10. Customer pays the required amount using eSewa.
11. Backend verifies payment and applies the configured approval policy.
12. Customer sees the authoritative booking state and receives a notification.
13. Staff records pickup, condition inspection and odometer.
14. Staff records return, condition inspection, odometer, extra charges/refund if applicable.
15. Booking is completed; customer may submit a review.

### 5.2 Admin vehicle journey

1. Admin creates a category if needed.
2. Admin adds vehicle identity, category, brand/model, registration identifier, specifications, images, location, rate and rental status.
3. Vehicle is published only after required fields are complete.
4. Admin can block a vehicle for maintenance or other operational reasons.
5. Admin updates vehicle information without changing historical booking price snapshots.

### 5.3 Booking operations journey

1. Staff views pending requests sorted by pickup time.
2. Staff reviews customer details and licence review status if required.
3. Staff approves/rejects the request, with reason for rejection.
4. If approval is required before payment, customer is notified to pay within the configured time.
5. If payment is required before approval, successful payment moves booking to awaiting operator confirmation.
6. Staff marks vehicle picked up only after completing required checks.
7. Staff records return and any additional charges.
8. System closes the booking and makes the vehicle available only if it is not under maintenance or another block.

**Policy choice:** the operator must select one booking/payment sequence before implementation:
- **Option A (recommended for MVP):** customer requests → operator approves → customer pays deposit/full required amount → booking confirmed.
- Option B: customer pays → operator approves/refunds if rejected.
Option A reduces refund complexity but means the customer does not receive instant confirmation.

## 6. Functional requirements

Priority definitions: **P0** = required for MVP; **P1** = valuable after core MVP; **P2** = future/experimental.

### 6.1 Authentication and account management

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| AUTH-01 | P0 | Customer can register with name, email, phone and password. | Valid registration creates one account; duplicate email is rejected with a clear message. |
| AUTH-02 | P0 | User can log in and log out securely. | Correct credentials create a session; invalid credentials do not reveal whether email exists. |
| AUTH-03 | P0 | User can view/update permitted profile fields. | User can only read/update their own profile. |
| AUTH-04 | P0 | Backend enforces Customer/Staff/Admin authorization. | Tests using customer credentials against admin endpoints return 403. |
| AUTH-05 | P1 | Password reset through verified email/OTP. | Reset token/OTP is time-limited and single-use. |
| AUTH-06 | P1 | Admin can invite/deactivate staff. | Deactivated staff cannot obtain new authenticated access. |
| AUTH-07 | P1 | Admin login supports stronger authentication/MFA if feasible. | Admin accounts have stricter protections than customer accounts. |

### 6.2 Vehicle and category management

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| VEH-01 | P0 | Admin/Staff can create and edit vehicles according to permission. | Required fields validated; changes persist and appear in detail view. |
| VEH-02 | P0 | Admin can create/edit/archive categories. | Category cannot be hard-deleted while referenced by vehicles. |
| VEH-03 | P0 | Vehicle has public/private operational status. | Only publishable vehicles appear in public discovery. |
| VEH-04 | P0 | Vehicle supports multiple images. | Images are validated by type/size and stored outside the relational database. |
| VEH-05 | P0 | Vehicle detail shows make/model, category, year, seats, transmission, fuel, price, location, rules and images. | Customer sees complete configured public details. |
| VEH-06 | P0 | Vehicle can be blocked for maintenance or unavailable dates. | Blocked time ranges are excluded from availability results. |
| VEH-07 | P1 | Vehicle supports mileage limits, fuel policy, included extras and optional add-ons. | Quote displays applicable charges/rules. |
| VEH-08 | P1 | Admin can archive a vehicle while retaining historical records. | Past bookings and reports remain intact. |

Suggested vehicle fields: `id`, `category_id`, `make`, `model`, `year`, `registration_number` (private where appropriate), `public_name`, `description`, `seats`, `transmission`, `fuel_type`, `vehicle_type`, `daily_rate`, `deposit_amount`, `location_id`, `status`, `published_at`, `created_at`, `updated_at`.

### 6.3 Search, availability and discovery

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| SRCH-01 | P0 | Customer can search by pickup/return date and time. | Search results only include vehicles available for the complete requested interval. |
| SRCH-02 | P0 | Customer can filter by category/type, brand and price range. | Filters can be combined and cleared. |
| SRCH-03 | P0 | Customer can sort by price and recommended/default order. | Sorting is deterministic and pagination is stable. |
| SRCH-04 | P0 | Customer can open a vehicle detail page. | Details and quote inputs are available without relying on client-side-only data. |
| SRCH-05 | P1 | Search by location and optional distance radius. | Only configured locations are selectable; map distance is not falsely represented as guaranteed travel time. |
| SRCH-06 | P1 | Search results display clear empty/loading/error states. | Customer can change dates/filters after an empty result. |

### 6.4 Booking and availability

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| BOOK-01 | P0 | Customer can request a booking for a vehicle and date range. | Server validates user, vehicle, date range and availability. |
| BOOK-02 | P0 | System prevents overlapping active bookings for one vehicle. | Concurrent integration test cannot create two conflicting active bookings. |
| BOOK-03 | P0 | System calculates a server-side quote. | Client-submitted totals are ignored; server calculates all amounts. |
| BOOK-04 | P0 | Booking has a defined state and valid state transitions. | Invalid transitions are rejected and logged. |
| BOOK-05 | P0 | Customer can view their booking list and detail. | Customer cannot access another customer's booking by changing an ID. |
| BOOK-06 | P0 | Customer can request cancellation subject to policy. | Cancellation is allowed only in configured states/time windows. |
| BOOK-07 | P0 | Staff/Admin can approve/reject requests with reason. | Customer receives updated status and reason where appropriate. |
| BOOK-08 | P0 | System expires unpaid temporary holds. | Expired hold releases availability; expiry is handled by reliable background processing. |
| BOOK-09 | P1 | Staff can create a walk-in/phone booking. | Booking is recorded with source `staff_created` and audit details. |
| BOOK-10 | P1 | Booking changes are recorded in a status history. | Every transition stores actor, old/new state, time and reason. |

**Availability rule:** use half-open intervals `[pickup_at, return_at)`. Two bookings overlap when `existing.pickup_at < requested.return_at AND existing.return_at > requested.pickup_at`. A vehicle is unavailable if it has an overlapping active booking/hold or an overlapping maintenance/operational block. Define timezone consistently (store timestamps in UTC; present local Nepal time). The database transaction must lock or otherwise serialize the vehicle/date availability decision. Do not rely only on a frontend check or a prior `SELECT`.

**Recommended booking states:**
- `PENDING_APPROVAL`
- `AWAITING_PAYMENT`
- `CONFIRMED`
- `PICKED_UP`
- `RETURN_PENDING_INSPECTION`
- `COMPLETED`
- `REJECTED`
- `CANCELLED`
- `EXPIRED`

State transitions must be explicitly coded. Example: `PENDING_APPROVAL → AWAITING_PAYMENT → CONFIRMED → PICKED_UP → RETURN_PENDING_INSPECTION → COMPLETED`. Rejection/cancellation/expiry paths are controlled by policy. Do not allow arbitrary status updates through a generic update endpoint.

### 6.5 Pricing, deposits and charges

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| PRICE-01 | P0 | Calculate rental charge from configured rate and billable duration. | Same inputs always produce the same server-side result. |
| PRICE-02 | P0 | Display itemized quote before booking/payment. | Quote shows rental subtotal, deposit, discount/tax/fees if configured and total due now. |
| PRICE-03 | P0 | Store an immutable price snapshot on booking. | Later rate edits do not alter an existing booking's agreed price. |
| PRICE-04 | P0 | Admin configures cancellation and deposit rules. | Quote and cancellation decision use the active policy version. |
| PRICE-05 | P1 | Calculate late fee from agreed grace period and rate. | Late fee uses recorded expected and actual return times and policy snapshot. |
| PRICE-06 | P1 | Support additional charges/refunds after return. | Every adjustment has amount, reason, actor and payment/refund status. |
| PRICE-07 | P2 | Suggest price adjustments using demand data. | Suggestions require admin approval; no automatic price change in MVP. |

**Pricing must be agreed before coding.** The proposal does not define whether a rental day means 24 hours, calendar day or fixed business-day blocks. It also does not specify partial-day rounding, grace period, tax, deposit refund timing, discounts or late-fee cap. Configure these as explicit business policies; do not bury them in code.

### 6.6 Payment and receipts

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| PAY-01 | P0 | Customer can initiate eSewa payment for a booking. | Server creates a payment attempt with unique merchant reference and amount. |
| PAY-02 | P0 | Backend verifies final transaction status with eSewa. | Booking is not marked paid from a browser redirect alone. |
| PAY-03 | P0 | Payment callback/verification is authenticated and idempotent. | Repeated callbacks do not create duplicate successful payments or fulfilment. |
| PAY-04 | P0 | Store payment attempts and final transaction references. | Admin can reconcile booking, amount, status and provider reference. |
| PAY-05 | P0 | Customer can view receipt/payment status. | Receipt matches verified payment and booking price snapshot. |
| PAY-06 | P0 | Failed/pending payments can be retried safely. | New attempt is created or existing attempt is reconciled without double charging. |
| PAY-07 | P1 | Admin can record cash/bank transfer if approved by business policy. | Manual payment requires staff identity, reference/notes and audit event. |
| PAY-08 | P1 | Refund status is recorded and reconciled. | A refund is never assumed complete merely because an admin clicks “refund”. |

**Payment rules:**
- Never store wallet PINs, passwords or sensitive payment credentials.
- Keep provider secrets only on the server in environment/secret storage.
- Verify amount, currency, merchant/product code, reference and signature/status according to current eSewa documentation.
- Use an idempotency key and persist processed callback/event identifiers.
- Treat `PENDING`, `FAILED`, `CANCELLED` and `SUCCESS` as distinct states.
- Do not create a second charge just because the customer refreshes the payment page.
- Build and test against eSewa sandbox before production merchant credentials.
- The proposal lists Khalti, but it is out of MVP scope unless the project owner explicitly changes the requirement.

### 6.7 Pickup, return and vehicle condition

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| OPS-01 | P0 | Staff records pickup time, odometer and checklist. | Pickup cannot be recorded for an unconfirmed booking. |
| OPS-02 | P0 | Staff records return time, odometer and checklist. | Return requires an active picked-up booking. |
| OPS-03 | P0 | Staff can attach condition photos and notes. | Photo record is linked to booking, inspection type and uploader. |
| OPS-04 | P0 | System calculates actual rental duration and flags overdue return. | Overdue state is visible on operational dashboard. |
| OPS-05 | P1 | Compare pickup and return inspections. | Staff can review both records and document differences. |
| OPS-06 | P1 | Maintenance blocks vehicle availability. | Vehicle is not searchable/bookable during maintenance block. |

The system records evidence; it does not decide legal liability for damage. Establish photo retention, access and dispute policy. Avoid exposing customer licence or inspection photos publicly.

### 6.8 Maintenance

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| MAINT-01 | P0 | Admin/Staff creates maintenance record. | Record includes vehicle, description, start/end or due date, status and cost if known. |
| MAINT-02 | P0 | Maintenance period blocks vehicle availability. | Search and booking service exclude blocked intervals. |
| MAINT-03 | P1 | Track odometer at maintenance and next service threshold. | Dashboard warns when a configured threshold is reached. |
| MAINT-04 | P1 | View maintenance history per vehicle. | Historical records remain available after completion. |

Distance-based reminders require trustworthy odometer/GPS distance input. If only manually entered mileage is available, label reminders as manual odometer-based, not GPS-verified.

### 6.9 Admin dashboard and reports

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| ADM-01 | P0 | Dashboard shows pending bookings, active rentals, pickups, returns and overdue rentals. | Counts match underlying records for the selected period. |
| ADM-02 | P0 | Admin manages customers and views relevant booking history. | Sensitive fields are masked or restricted by role. |
| ADM-03 | P0 | Admin views payment records and status. | Reports distinguish initiated, successful, failed, refunded and manual payments. |
| ADM-04 | P0 | Admin views booking and revenue summaries by date range. | Revenue definition is documented and excludes unpaid bookings. |
| ADM-05 | P1 | Export reports to CSV. | Export respects filters and permissions. |
| ADM-06 | P1 | View vehicle utilization and popular vehicles. | Metrics have clear definitions and time windows. |
| ADM-07 | P1 | View audit log for sensitive admin actions. | Log includes actor, action, entity, timestamp and safe metadata. |

**Revenue definition:** report gross confirmed/collected rental revenue separately from deposits, refundable deposits, refunds, unpaid balances and late fees. Do not call booking value “revenue collected” until payment is verified.

### 6.10 Notifications

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| NOTIF-01 | P0 | Show in-app booking status and payment feedback. | Customer can see current status even if email delivery fails. |
| NOTIF-02 | P1 | Send email for booking request, approval, payment and cancellation. | Delivery attempt is logged; failure does not roll back booking. |
| NOTIF-03 | P1 | Send pickup/return reminders. | Scheduled jobs do not send duplicates for the same event. |
| NOTIF-04 | P2 | Send SMS notifications. | Requires selected SMS provider, sender setup, cost and consent review. |

Use a background job/outbox pattern for notifications. Do not send email/SMS inside the critical booking database transaction.

### 6.11 Reviews

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| REV-01 | P1 | Customer can rate/review after completed rental. | Only a customer with a completed booking for the vehicle can submit. |
| REV-02 | P1 | Customer can edit/delete own review within configured policy. | Ownership and moderation rules are enforced. |
| REV-03 | P1 | Admin can hide abusive/spam content with reason. | Moderation action is audited. |

### 6.12 GPS and geofencing

**P1/P2 depending on hardware availability.** GPS must be an independently testable integration, not a hard dependency for booking.

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| GPS-01 | P1 | Ingest location events from a supported tracker/provider. | Events are authenticated and associated with a registered device/vehicle. |
| GPS-02 | P1 | Display latest location and last-seen time on admin map. | Stale/offline data is visibly marked; system does not imply real-time when data is old. |
| GPS-03 | P1 | Store trip/location history with retention policy. | Admin can view authorized history for a selected vehicle and period. |
| GPS-04 | P2 | Configure circular/polygon geofence and detect entry/exit. | Alerts are generated with event time, location and configured threshold. |
| GPS-05 | P2 | Calculate distance for maintenance reminders. | Distance calculation handles missing points and GPS noise; uncertain distance is not treated as exact. |

GPS acceptance depends on selecting a real tracker and confirming its protocol/API, SIM/data cost, reporting interval, power behaviour and test access. Leaflet is a map display library; it does not provide GPS tracking by itself.

### 6.13 AI and intelligent features

AI is an enhancement layer. Core booking, pricing and payment must work if every AI service is offline.

| Feature | Priority | First safe implementation | Later improvement / acceptance |
|---|---|---|---|
| Vehicle recommendations | P1 | Rule-based ranking from budget, dates, passenger count, category and preferences. | Evaluate relevance with a small user test; show why an item is recommended. |
| Bilingual chatbot | P1/P2 | FAQ + retrieval from approved vehicle/rental policy data; hand off uncertain questions. | Test Nepali and English answers; must not invent availability, policy or price. Live availability/prices must come from backend APIs. |
| Licence OCR | P2 | Tesseract extracts visible fields for staff review. | Measure field extraction accuracy on consented sample documents; never auto-declare authenticity. |
| Fraud/risk alerts | P2 | Transparent rule-based flags (duplicate account/contact patterns, repeated late returns) for human review. | Evaluate false positives; never automatically ban/deny based only on an unvalidated model. |
| Demand forecasting | P2 | Basic historical booking summaries first. | ML forecasting only after adequate time-series data; compare with simple baseline and report error. |
| Dynamic pricing | P2 | Admin sees suggested rate only; manual approval. | Run controlled evaluation and enforce price caps, notice and quote snapshot. |

AI requirements:
- Recommendations/chatbot cannot create or approve bookings or change payments.
- The chatbot must identify itself as automated and provide a human contact route.
- AI prompts must not expose driving licence images, payment secrets or unnecessary personal data to third-party services.
- Log model/version and safe request metadata for debugging, not sensitive raw documents.
- Provide fallback responses when AI is unavailable.
- Do not claim that a model “detects fraud” or “verifies a licence” without measurable validation.

## 7. Business rules

These rules must be configurable where practical and confirmed by the operator.

1. **Currency:** NPR.
2. **Time zone:** Asia/Kathmandu for display and policy calculations; persist timestamps consistently in UTC.
3. **Availability:** a vehicle must be published, operational, not in maintenance, and free from overlapping active bookings/holds.
4. **Date range:** return must be later than pickup. Minimum/maximum rental duration must be configurable.
5. **Price:** server calculates amount from a versioned pricing policy. The booking stores a snapshot of rate and all line items.
6. **Hold expiry:** pending unpaid bookings reserve inventory only for a configured period. Expiry must release inventory automatically.
7. **Payment:** only verified provider status can mark an online payment successful.
8. **Cancellation:** cancellation eligibility, deadline, fee and refund amount come from a versioned policy.
9. **Pickup:** only confirmed bookings can be picked up. Required documents/checklist must be completed according to operator policy.
10. **Return:** actual return time and odometer are recorded. Extra charges require reason and staff identity.
11. **Review:** one eligible review per completed booking unless the business chooses a different rule.
12. **Vehicle deletion:** archive, do not hard-delete a vehicle referenced by bookings.
13. **Auditability:** privileged actions and booking/payment state transitions are recorded.
14. **Data privacy:** collect only what is needed, state why it is collected, obtain consent where required and restrict access.

## 8. Data requirements and proposed database model

Use MySQL with InnoDB, foreign keys, indexes, migrations and UTC timestamps. This is a recommended logical model; exact columns should be finalized in an ERD before coding.

### 8.1 Core entities

| Entity | Purpose / important fields |
|---|---|
| `users` | id, name, email, phone, password_hash, role, account_status, email_verified_at, created_at |
| `categories` | id, name, description, is_active |
| `locations` | id, name, address, latitude, longitude, is_active |
| `vehicles` | id, category_id, location_id, make, model, year, registration_number, public_name, specs, daily_rate, deposit_amount, status, published_at |
| `vehicle_images` | id, vehicle_id, storage_key, sort_order, alt_text |
| `pricing_policies` | id, name, rate_unit, grace_minutes, late_fee_rule, cancellation_rule, deposit_rule, version, active_from, active_to |
| `bookings` | id, booking_code, customer_id, vehicle_id, pickup_at, return_at, status, price_snapshot_json, subtotal, deposit, total_due, currency, hold_expires_at, created_at |
| `booking_status_history` | id, booking_id, from_status, to_status, reason, actor_user_id, created_at |
| `vehicle_blocks` | id, vehicle_id, start_at, end_at, reason, status, created_by |
| `payment_attempts` | id, booking_id, provider, merchant_reference, provider_reference, amount, currency, status, idempotency_key, initiated_at, verified_at |
| `payment_events` | id, payment_attempt_id, provider_event_id, event_type, signature_valid, payload_safe_json, received_at, processed_at |
| `refunds` | id, payment_attempt_id, amount, reason, provider_reference, status, created_by |
| `rental_inspections` | id, booking_id, inspection_type, inspected_at, odometer, fuel_level, notes, created_by |
| `inspection_photos` | id, inspection_id, storage_key, caption |
| `maintenance_records` | id, vehicle_id, description, scheduled_at, started_at, completed_at, odometer, cost, status |
| `reviews` | id, booking_id, customer_id, vehicle_id, rating, comment, moderation_status, created_at |
| `notifications` | id, user_id, channel, event_type, payload_safe_json, status, sent_at, failure_reason |
| `audit_logs` | id, actor_user_id, action, entity_type, entity_id, metadata_safe_json, created_at |

### 8.2 Advanced entities (only when feature is approved)

- `driver_license_documents`: owner user, secure object-storage key, extracted fields, review status, reviewer, retention/deletion metadata. Do not store document binary in MySQL.
- `gps_devices`: device identifier, vehicle, provider, protocol, credential reference, status, last_seen_at.
- `gps_points`: device, timestamp, latitude, longitude, speed, heading, accuracy. Apply retention/aggregation policy.
- `geofences` and `geofence_events`: configured boundary and entry/exit events.
- `recommendation_events`: user inputs, candidate vehicle IDs, ranking explanation and model/rule version, excluding unnecessary PII.
- `ai_chat_sessions` / `ai_chat_messages`: retention-controlled conversation history; avoid storing sensitive data by default.
- `organizations` and `organization_members`: only needed for multi-rental-company marketplace.

### 8.3 Critical database constraints and indexes

- Unique index on normalized user email; phone uniqueness only if the business policy requires it.
- Unique booking code and unique merchant reference.
- Foreign keys for customer, vehicle, booking, payment, inspection and maintenance relationships.
- Index `bookings(vehicle_id, status, pickup_at, return_at)`.
- Index `bookings(customer_id, created_at)`.
- Index `vehicles(status, category_id, location_id)`.
- Index `payment_attempts(booking_id, status)`.
- Index `gps_points(device_id, recorded_at)` if GPS is enabled.
- Use decimal types for money, never floating point.
- Store currency explicitly.
- Never rely on a single `booking_id` column in Customer; one customer has many bookings.
- Preserve historical price/policy snapshots.

**Important concurrency note:** a normal SQL `CHECK` constraint cannot generally prevent arbitrary interval overlaps. Implement booking creation as a transaction with appropriate row locking/serialization and test concurrent requests. Consider a per-vehicle lock row or lock the vehicle record before checking conflicts and inserting the booking.

## 9. API requirements

Base path: `/api/v1`. Use JSON request/response, consistent error format, validation, pagination and server-side authorization. The following is a recommended API surface, expanding the proposal's preliminary endpoint list.

### 9.1 Authentication and profile

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/refresh` (if refresh-token strategy is selected)
- `POST /auth/forgot-password` (P1)
- `POST /auth/reset-password` (P1)
- `GET /me`
- `PATCH /me`

### 9.2 Public vehicle discovery

- `GET /vehicles?pickupAt=&returnAt=&categoryId=&brand=&minPrice=&maxPrice=&locationId=&page=&limit=&sort=`
- `GET /vehicles/:vehicleId`
- `GET /vehicles/:vehicleId/availability?pickupAt=&returnAt=`
- `POST /quotes` — server calculates an itemized quote; does not reserve inventory.

### 9.3 Admin vehicle/category management

- `POST /admin/vehicles`
- `PATCH /admin/vehicles/:vehicleId`
- `POST /admin/vehicles/:vehicleId/images`
- `POST /admin/vehicles/:vehicleId/archive`
- `GET /admin/vehicles`
- `POST /admin/categories`
- `PATCH /admin/categories/:categoryId`
- `GET /admin/categories`

### 9.4 Bookings

- `POST /bookings`
- `GET /bookings/me`
- `GET /bookings/:bookingId`
- `POST /bookings/:bookingId/cancel`
- `POST /admin/bookings/:bookingId/approve`
- `POST /admin/bookings/:bookingId/reject`
- `POST /admin/bookings/:bookingId/confirm`
- `POST /admin/bookings/:bookingId/pickup`
- `POST /admin/bookings/:bookingId/return`
- `GET /admin/bookings`

Do not expose a generic unrestricted `PUT /bookings/:id` that lets a client set status, total amount, customer ID or payment state.

### 9.5 Payments

- `POST /bookings/:bookingId/payment-attempts`
- `GET /payments/:paymentId`
- `POST /payments/esewa/callback` (provider contract-specific)
- `POST /payments/esewa/verify` (server-to-server verification/reconciliation)
- `GET /bookings/:bookingId/receipt`
- `POST /admin/payments/:paymentId/reconcile` (restricted)

The exact eSewa request, signature and verification contract must follow the current official merchant documentation and credentials assigned to the project.

### 9.6 Operations, maintenance and reports

- `POST /admin/vehicles/:vehicleId/blocks`
- `POST /admin/bookings/:bookingId/inspections`
- `GET /admin/vehicles/:vehicleId/maintenance`
- `POST /admin/vehicles/:vehicleId/maintenance`
- `PATCH /admin/maintenance/:maintenanceId`
- `GET /admin/dashboard`
- `GET /admin/reports/bookings`
- `GET /admin/reports/revenue`
- `GET /admin/reports/vehicle-utilization`
- `GET /admin/audit-logs` (Admin only)

### 9.7 Reviews and AI (later)

- `POST /bookings/:bookingId/review`
- `GET /vehicles/:vehicleId/reviews`
- `POST /ai/recommendations`
- `POST /ai/chat`

### 9.8 API response and error conventions

Success responses should have a consistent `data` object and optional `meta` for pagination. Errors should use a stable machine-readable `code`, human-readable `message`, optional field-level `details` and a request/correlation ID.

Expected HTTP status codes:
- `200` successful read/update
- `201` resource created
- `202` asynchronous request accepted
- `400` malformed request
- `401` unauthenticated
- `403` authenticated but not permitted
- `404` resource not found or not visible to this user
- `409` conflict, such as unavailable vehicle or invalid state transition
- `422` field validation/business-rule failure
- `429` rate limited
- `500` unexpected server error

## 10. Non-functional requirements

| ID | Area | Requirement |
|---|---|---|
| NFR-01 | Security | HTTPS in deployed environments; secure password hashing (Argon2id or bcrypt with appropriate work factor); no plaintext passwords. |
| NFR-02 | Authorization | Enforce role and resource ownership checks on every API operation. |
| NFR-03 | Validation | Validate and normalize all untrusted input on the server; use parameterized queries/ORM. |
| NFR-04 | Payments | Verify gateway status server-side; callbacks are signed/authenticated and idempotent. |
| NFR-05 | Privacy | Collect minimum necessary personal data; explain purpose; obtain consent where required; restrict and expire document/location data. |
| NFR-06 | Performance | Common read APIs target p95 under 2.5 seconds under agreed test load, excluding external provider latency. |
| NFR-07 | Reliability | Booking/payment workflows must be transactional and recoverable after process/network failures. |
| NFR-08 | Availability | MVP target 99% monthly availability for a student demonstration deployment; hosting limitations must be documented. |
| NFR-09 | Accessibility | Keyboard-operable forms, labels, visible focus, sufficient contrast and meaningful validation errors. |
| NFR-10 | Responsiveness | Support mobile, tablet and desktop browser layouts. |
| NFR-11 | Maintainability | Modular frontend/backend, migrations, environment-based config, documented APIs and automated tests. |
| NFR-12 | Observability | Structured logs, request IDs, error monitoring and audit logs for sensitive operations. |
| NFR-13 | Backup | Automated database backups with a documented restore test. |
| NFR-14 | Data integrity | Money uses decimal; timestamps are consistent; foreign keys and unique constraints protect records. |
| NFR-15 | AI safety | AI output cannot directly change bookings, payments, eligibility or prices; fallback to deterministic system data. |
| NFR-16 | GPS quality | Display last-seen timestamp and accuracy/staleness; do not label stale points as live. |

## 11. Recommended technical architecture

### 11.1 Stack

The proposal's stack is appropriate for the academic project. Recommended baseline:

- **Frontend:** React + TypeScript + Vite (or the team's already-approved React setup), React Router, a consistent component system, form validation and server-state caching.
- **Backend:** Node.js LTS + Express + TypeScript.
- **Database:** MySQL 8/InnoDB.
- **Database access:** Prisma or a well-maintained SQL query layer. Use migrations and explicit transactions.
- **Validation:** Zod or equivalent shared request schemas.
- **Authentication:** secure server-managed session or short-lived access token with refresh strategy. Prefer HttpOnly, Secure, SameSite cookies for browser sessions where deployment architecture permits; protect state-changing cookie-authenticated requests against CSRF.
- **File storage:** S3-compatible object storage or a managed storage service for vehicle and inspection images. Keep private licence files in private storage with short-lived signed access.
- **Background jobs:** a queue/worker or a database-backed outbox for hold expiry, reminders, email and payment reconciliation. A simple scheduled worker is acceptable for a small MVP if retries and idempotency are implemented.
- **Maps:** Leaflet for map rendering; a tile provider must be selected and its usage/licensing limits reviewed.
- **AI:** optional separate Python FastAPI service only when an AI feature is approved. Do not introduce a second service merely to call a simple ranking function.
- **Testing:** Vitest/Jest, Supertest, Playwright, Postman/Newman or equivalent.
- **Deployment:** frontend static hosting + Node API + managed MySQL + object storage. Keep secrets in deployment secret settings, not Git.

### 11.2 Architecture shape

```text
Customer / Staff / Admin Browser
              |
          React UI
              |
       HTTPS / REST API
              |
      Node.js + Express
       |      |       |
       |      |       +-- Background worker / outbox
       |      +---------- Payment adapter (eSewa)
       +----------------- Business modules
              |
           MySQL
              |
       Private object storage

Optional integrations:
- Email/SMS provider
- Leaflet + map tile provider
- GPS provider/device ingestion
- Python AI service (later)
```

Start as a **modular monolith**, not microservices. Keep clear modules and service boundaries, but deploy one backend initially. A modular monolith is simpler to test, deploy and debug for a single-developer project. The optional AI service can be separated later if it has a real operational reason.

### 11.3 Suggested backend modules

- `auth`
- `users`
- `vehicles`
- `categories`
- `availability`
- `pricing`
- `bookings`
- `payments`
- `rental-operations`
- `maintenance`
- `reviews`
- `notifications`
- `reports`
- `integrations/esewa`
- `integrations/gps` (later)
- `ai` (later)
- `audit`

Keep the requested simple flow: **route → controller → service → database**. Controllers handle HTTP concerns; services own business rules and transactions; database access stays behind a clear data-access boundary. Do not put booking or payment business logic in React components.

## 12. UI/UX requirements and screen inventory

The proposal's wireframes on printed pages 35–39 establish a useful visual baseline: vehicle discovery with date/location search and filter chips; My Bookings with status groups; a booking review/payment screen with price breakdown and licence section; and an owner operations dashboard with fleet map, attention items and recent bookings.

The final UI should preserve these workflows while adding the missing states and mobile layouts.

### 12.1 Public/customer screens

1. Home / vehicle discovery
2. Search results
3. Vehicle detail
4. Login
5. Register
6. Forgot/reset password (P1)
7. Booking review / quote
8. Payment handoff and payment result
9. My bookings (upcoming, active, completed, cancelled)
10. Booking detail / receipt
11. Profile
12. Review form
13. Help / rental terms / privacy

### 12.2 Staff/admin screens

1. Admin login
2. Operations overview
3. Booking list and booking detail
4. Calendar/fleet availability
5. Vehicle list/create/edit/detail
6. Category management
7. Customer list/detail
8. Payment list/reconciliation
9. Pickup/return inspection
10. Maintenance list/detail
11. Reports
12. Staff and role management
13. Pricing/rental policy settings
14. Notification/integration settings
15. Audit log

### 12.3 Required UI states

Every data-driven screen must define:
- Initial loading/skeleton state.
- Empty state with a useful next action.
- Error state with retry or recovery guidance.
- Success feedback.
- Disabled/submitting state to prevent duplicate submissions.
- Validation errors at field and form level.
- Permission-denied and expired-session handling.
- Mobile navigation and responsive tables/cards.
- Confirmation for destructive or irreversible actions.

### 12.4 Design guidance

- Use one coherent design system, not a mixture of unrelated component styles.
- Prioritize readability of price, date/time, booking status and next action.
- Do not rely on colour alone for status.
- Show the full amount due and refundable deposit separately.
- Clearly distinguish “request submitted”, “awaiting approval”, “awaiting payment” and “confirmed”.
- Avoid calling a booking “confirmed” until the defined approval/payment requirements are met.
- Provide a clear Nepali/English language switch only when both translations are complete.

## 13. Security, privacy and risk controls

### 13.1 Minimum controls

- Password hashing; never reversible encryption for passwords.
- Secure cookies/session handling or a carefully designed token lifecycle.
- Login/reset rate limits and brute-force protection.
- RBAC plus object-level authorization (a customer may only access their own records).
- Server-side schema validation and output encoding.
- Parameterized SQL/ORM; protect against SQL injection.
- CSRF protection where cookie authentication is used; secure CORS configuration.
- File upload type/size validation, random object keys, private storage for identity documents and malware scanning where available.
- Payment callback signature verification, server-to-server verification and idempotency.
- Secrets stored outside source control; `.env.example` contains placeholders only.
- Audit logging for staff/admin changes, payment reconciliation, booking overrides and document review.
- Backups and a tested restore procedure.
- Data retention and deletion process for licence images, GPS data and chat records.
- Avoid storing full payment credentials or unnecessary sensitive information.

### 13.2 Privacy requirements

Driving licences are identity documents. The proposal's OCR feature therefore creates a high-sensitivity data flow. Explain why the licence is needed, obtain appropriate consent, restrict access to authorized staff, protect stored files, set a retention period and provide a deletion process where legally appropriate. GPS location data can reveal movements and should be collected only for a clear rental/security purpose with an appropriate notice and access policy.

Nepal's Privacy Act, 2075 (2018) identifies driving licences and financial transaction information as personal documents/data and contains consent and purpose-related protections. This PRD is not legal advice; the operator/project owner should confirm applicable obligations with a qualified local adviser before real customer data is processed.

### 13.3 Key risks

| Risk | Impact | Mitigation |
|---|---|---|
| Double booking under concurrent requests | High | Transactional availability check, row locking/serialization, conflict tests. |
| False payment success | Critical | Server-side provider verification, signature validation, idempotent event processing, reconciliation. |
| Customer accesses another customer's booking/document | Critical | Object-level authorization tests on every endpoint. |
| Licence data leak | Critical | Private storage, strict permissions, encryption, retention/deletion, audit. |
| GPS hardware/provider unavailable | High | Validate hardware early; use clearly labelled simulator for demo fallback. |
| Insufficient data for ML | Medium/High | Rule-based baseline; defer ML; document dataset limitations. |
| Incorrect price/late fee | High | Versioned policy, immutable quote snapshot, unit tests and operator sign-off. |
| Notification provider outage | Medium | Queue/retry; booking remains valid; in-app status is authoritative. |
| Scope creep | High | P0/P1/P2 scope and milestone gates; no new feature before core flow passes. |
| Single developer workload | High | Modular monolith, strict MVP, short sprints and early integration tests. |
| Budget underestimation | Medium/High | Confirm hosting, map tiles, SMS, GPS, storage and merchant costs before commitment. |

## 14. Testing and quality strategy

### 14.1 Unit tests

- Price and late-fee calculation.
- Date overlap logic and timezone boundaries.
- Booking state transition rules.
- Cancellation policy.
- Payment state mapping.
- Role/permission policy functions.
- Recommendation ranking (if implemented).

### 14.2 Integration tests

- Register/login/profile.
- Vehicle CRUD and publish/archive.
- Search availability.
- Two simultaneous booking attempts for one vehicle.
- Booking approval/rejection/cancellation/expiry.
- Payment attempt creation and verified success/failure callbacks.
- Pickup/return and maintenance blocks.
- Customer ownership checks.
- Report totals against known test fixtures.

### 14.3 End-to-end tests

1. Customer registers and logs in.
2. Customer searches an available vehicle.
3. Customer receives a server-calculated quote.
4. Customer requests booking.
5. Admin approves it.
6. Customer completes sandbox payment.
7. System verifies payment and confirms booking.
8. Staff records pickup and return.
9. Admin sees the booking and payment in reports.
10. Eligible customer submits a review.

### 14.4 Security tests

- Customer cannot call admin endpoints.
- Customer A cannot read/update Customer B's booking or payment.
- Staff cannot manage Admin accounts or system secrets.
- Client cannot set booking status, payment status, price or role through mass assignment.
- Invalid/replayed payment callback cannot mark booking paid twice.
- Upload rejects executable/oversized/unexpected file types.
- Rate limits protect authentication and sensitive endpoints.
- Secrets are absent from Git history and build output.

### 14.5 Release gate

Do not call the MVP complete until the primary customer flow and admin rental lifecycle work end-to-end in a deployed environment, database backups are verified, critical role/payment/concurrency tests pass, and known limitations are documented.

## 15. Delivery plan and suggested sprints

The proposal lists 22 milestones and a Gantt chart spanning roughly the academic project period, but the chart and written duration are not sufficiently precise to serve as a dependable execution schedule. Use the following sequence and map dates to the college's actual submission calendar.

| Sprint | Focus | Deliverable / exit gate |
|---|---|---|
| 0 | Confirm business policies, user interviews, scope, repository, environments and architecture | Signed-off assumptions, backlog, UI flow, ERD draft, deployable skeleton |
| 1 | Authentication, roles, profile and admin shell | Customer/Admin login and protected routes/API tests |
| 2 | Categories, vehicle CRUD, image upload and public discovery | Admin can publish vehicles; customer can browse/filter |
| 3 | Availability, quote engine and booking creation | Correct availability and price quote; concurrency test passes |
| 4 | Booking operations, cancellation and expiry | Customer/admin booking lifecycle works |
| 5 | eSewa sandbox integration and payment reconciliation | Server-verified payment; duplicate callback test passes |
| 6 | Pickup/return, inspection, maintenance and dashboard | Complete rental lifecycle and operational dashboard |
| 7 | Reports, email notifications, reviews and hardening | Reports reconcile; core flows tested |
| 8 | Optional GPS proof-of-concept OR recommendation/chatbot | One bounded advanced feature demonstrated with limitations |
| 9 | System testing, accessibility, deployment and documentation | Release candidate, test report, user/developer guide |

**Recommended order:** build a complete working vertical slice early. Do not spend the first half of the project creating disconnected dashboards and AI screens.

## 16. Definition of Done

A feature is done only when:
- User story and acceptance criteria are met.
- Backend validation and authorization are implemented.
- Loading, empty, error and success UI states exist.
- Unit/integration tests cover important business rules.
- API documentation is updated.
- No secrets or sensitive sample data are committed.
- Logs/audit records are added where required.
- Mobile and desktop layouts are checked.
- Changes are reviewed and merged to the main branch.
- Feature works in the deployed test environment.

## 17. MVP release checklist

- [ ] Customer registration/login/profile
- [ ] Admin/Staff authentication and permissions
- [ ] Category and vehicle management
- [ ] Vehicle images and detail pages
- [ ] Date-based availability search
- [ ] Server-side quote and price snapshot
- [ ] Concurrency-safe booking creation
- [ ] Booking approval/rejection/cancellation/expiry
- [ ] eSewa sandbox initiation and server verification
- [ ] Payment attempt history and receipt
- [ ] Pickup/return records and inspection photos
- [ ] Maintenance blocks
- [ ] Admin dashboard and basic reports
- [ ] In-app status notifications
- [ ] Security, ownership and role tests
- [ ] Responsive UI and accessibility checks
- [ ] Deployment, backup/restore test and documentation

## 18. Research and external references

The submitted proposal is the primary source for the product concept and original scope. Its existing-solution and research-gap discussion should be strengthened through interviews and a named competitor comparison; the proposal alone does not prove that all existing Nepalese platforms lack the listed capabilities.

External technical/privacy references checked while preparing this PRD:

1. **eSewa Developer Documentation — Introduction:** official merchant integration guidance and transaction/verification overview.  
   https://developer.esewa.com.np/pages/Introduction
2. **eSewa Developer Documentation — Intent Payment:** describes app-based payment flow, callback fields, signature and status verification concepts. Confirm the exact flow available for the merchant account before implementation.  
   https://developer.esewa.com.np/pages/Intent
3. **OWASP API Security Top 10 (2023):** especially broken object-level authorization, broken authentication, property-level authorization, unrestricted resource consumption and function-level authorization.  
   https://api-security.owasp.org/editions/2023/en/0x11-t10/
4. **OWASP Third-Party Payment Gateway Integration Cheat Sheet:** callback authenticity, idempotent processing, server-to-server verification and payment event logging.  
   https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Payment_Gateway_Integration_Cheat_Sheet.html
5. **OWASP Webhook Security Cheat Sheet:** webhook authentication, replay/duplicate handling and secure event processing.  
   https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html
6. **Nepal Privacy Act, 2075 (2018):** personal documents/data, including driving licences and financial transaction information. Review the official text and obtain local advice for operational compliance.  
   https://hmis.gov.np/media/22/03_The-Privacy-Act-2075-2018.pdf

## 19. Decisions required before implementation

The PRD is actionable with the assumptions above, but the following business decisions must be confirmed. Do not silently invent these rules in code.

1. **Business model:** single rental company for the FYP, or a marketplace for multiple independent rental companies?
2. **Rental type:** self-drive only, chauffeur-driven only, or both?
3. **Booking sequence:** operator approval before payment (recommended) or payment before approval?
4. **Rental unit:** 24-hour blocks or calendar days? What is the pickup/return grace period?
5. **Payment policy:** full payment or deposit at booking? What is refundable and when?
6. **Cancellation/refund policy:** deadlines, fees and refund handling?
7. **Eligibility:** minimum renter age, licence requirements, licence validity rules and staff approval process?
8. **Fleet scope:** which vehicle categories and locations are included in the demo?
9. **GPS:** is a physical tracker already available? If yes, provide exact make/model, protocol/provider API and test credentials through a secure channel. If not, approve simulated GPS for the academic demonstration.
10. **AI assessment requirement:** which AI feature must be demonstrated for grading? Recommendation, chatbot, OCR, forecasting or another feature?
11. **Languages:** English-only MVP or full Nepali/English UI?
12. **Deployment and budget:** available hosting, domain, storage, email/SMS and payment merchant account?

## 20. Recommended immediate execution order

1. Confirm the 12 decisions above with the project owner/supervisor/operator.
2. Validate the problem with at least a few actual Nepalese rental operators and prospective renters. Ask how they currently handle availability, deposits, cancellations, late returns and licence checks. Record findings rather than assuming the proposal's claims are universal.
3. Draw the final use-case diagram, booking-state diagram, ERD and customer/admin flow from this PRD.
4. Create the React and Express project skeleton, MySQL migrations, environment configuration and CI/test setup.
5. Implement authentication and role-based access.
6. Implement vehicle management and discovery.
7. Implement availability, quote calculation and concurrency-safe booking.
8. Implement the booking approval lifecycle and eSewa sandbox payment verification.
9. Complete pickup, return, inspection, maintenance and reports.
10. Only then implement one bounded advanced feature that can be demonstrated and evaluated reliably.

---

**Document note:** This PRD converts the submitted proposal into an implementation baseline. It deliberately preserves the proposal's central idea and named technology direction while narrowing the first release to a coherent, testable product. Any academic requirement that explicitly mandates an advanced feature should be promoted from P1/P2 to a scoped deliverable with a test plan, rather than being treated as an unbounded promise.