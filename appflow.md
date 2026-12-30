# DriveNP — Application Flow Document

**Version:** 1.0  
**Date:** 30 December 2026  
**Status:** Application flow baseline for UX design, frontend implementation and system testing  
**Product:** DriveNP — Vehicle Rental Management System  
**Companion documents:** PRD v1.0, TRD v1.0, UI/UX Design & Frontend Experience Specification v1.0

---

## 1. Purpose

This document defines how users navigate DriveNP and how the application behaves from the moment a user enters the platform until a rental is completed.

It translates product requirements into:

- User journeys and application navigation.
- Screen-to-screen transitions.
- Customer, Staff and Admin workflows.
- Booking, payment and rental lifecycle flows.
- System validation and decision points.
- Error, cancellation and recovery paths.
- Frontend implementation and prototype requirements.

This document is intended to be used by the UI/UX designer, frontend developer, backend developer and QA engineer.

### 1.1 Source of truth

The documents have different responsibilities:

| Document | Defines |
|---|---|
| PRD | What DriveNP must do and the business requirements |
| TRD | How the application and backend should implement those requirements |
| UI/UX Specification | How screens, components and interactions should look and behave |
| Application Flow Document | How users and the system move through the application |

If a flow conflicts with an approved business policy or backend state transition, update the relevant documents together. Do not solve a business-policy conflict by adding frontend-only behavior.

---

## 2. Product scope and assumptions

### 2.1 MVP product model

DriveNP MVP is a vehicle-rental management platform for one rental operator.

It is not a public multi-vendor marketplace in the first release.

The MVP supports:

- Customer vehicle discovery and booking.
- Date-based availability checking.
- Server-generated rental quotes.
- Booking requests and operator decisions.
- eSewa payment and payment verification.
- Customer booking management.
- Staff pickup and return operations.
- Vehicle condition inspections.
- Vehicle, customer, booking and payment management.
- Maintenance records and vehicle availability blocks.
- Basic booking and revenue reports.

### 2.2 User roles

| Role | Main responsibility |
|---|---|
| Customer | Discover vehicles, request bookings, pay and manage rentals |
| Staff | Handle booking operations, vehicle handover, return and inspections |
| Admin | Manage the business, fleet, staff, policies, payments and reports |

Admin and Staff are internal users. Admin has privileged configuration and staff-management permissions.

### 2.3 Advanced features

The following must not block the core rental lifecycle:

- Live GPS tracking and geofencing.
- AI vehicle recommendations.
- AI chatbot.
- Driving-licence OCR.
- Fraud/risk alerts.
- Demand forecasting.
- Dynamic pricing suggestions.

These features should be added through separate flows when their requirements, integrations and data policies are approved.

### 2.4 Important unresolved business policies

The PRD identifies several policies that must be confirmed with the rental operator.

| Policy | Required decision |
|---|---|
| Booking approval | Must the operator approve before payment, or does payment happen first? |
| Rental duration | Is a rental day 24 hours, a calendar day or another billing unit? |
| Partial days | How are partial rental periods rounded? |
| Deposit | Is a deposit required, and when is it refunded? |
| Cancellation | What are the cancellation deadline, fee and refund rules? |
| Hold expiry | How long does a pending booking reserve a vehicle? |
| Pickup grace period | How late can a customer arrive before the booking is affected? |
| Return grace period | How much late-return time is allowed? |
| Late fee | What formula, rate and cap apply? |
| Fuel and mileage | What are the fuel policy and included mileage limits? |
| Driving licence | What documents and eligibility checks are required? |
| Damage disputes | How are inspection evidence and additional charges reviewed? |

**Implementation rule:** show configured policies to users. Do not invent fixed fees, deadlines, eligibility requirements or refund promises in the interface.

---

## 3. Application architecture and entry points

DriveNP has three role-based application experiences sharing the same backend and business data.

```mermaid
flowchart TD
    A[Open DriveNP] --> B{User destination}
    B --> C[Public Website]
    B --> D[Customer Account]
    B --> E[Staff Portal]
    B --> F[Admin Portal]

    C --> G[Browse Vehicles]
    G --> H[Vehicle Details]
    H --> I[Booking Journey]

    I --> J{Authenticated?}
    J -->|No| K[Login / Register]
    K --> I
    J -->|Yes| L[Submit Booking Request]

    D --> M[Customer Dashboard]
    E --> N[Staff Dashboard]
    F --> O[Admin Dashboard]

    L --> P[Backend Validation]
    P --> Q[Booking and Payment Lifecycle]
    Q --> M
    Q --> N
    Q --> O
```

### 3.1 Public application

Public routes are accessible without authentication.

- Home.
- Vehicle discovery.
- Vehicle details.
- About.
- Contact.
- Login.
- Registration.
- Public policies and rental information.

### 3.2 Customer application

Customer routes require authentication.

- Customer dashboard.
- My bookings.
- Booking details.
- Payment and receipt.
- Profile.
- Reviews.
- Support, if enabled.

### 3.3 Staff application

Staff routes require Staff or Admin authorization.

- Staff dashboard.
- Booking queue.
- Booking details.
- Pickup operation.
- Return operation.
- Vehicle inspection.
- Vehicle records, where permitted.
- Maintenance records.
- Customer information needed for rental operations.

### 3.4 Admin application

Admin routes require Admin authorization.

- Admin dashboard.
- Vehicle management.
- Category management.
- Booking management.
- Customer management.
- Staff management.
- Payment management.
- Maintenance management.
- Reports.
- Business policies and system settings.
- Audit logs.

---

## 4. Global navigation flow

### 4.1 Public navigation

```mermaid
flowchart TD
    A[Home] --> B[Vehicles]
    A --> C[About]
    A --> D[Contact]
    A --> E[Login]
    A --> F[Register]

    B --> G[Search and Filters]
    G --> H[Vehicle Details]
    H --> I[Choose Rental Dates]
    I --> J[Get Price Quote]
    J --> K[Continue Booking]

    K --> L{Logged in?}
    L -->|No| E
    E --> M[Return to Booking]
    F --> M
    L -->|Yes| N[Booking Submission]
```

### 4.2 Customer navigation

| Screen | Main actions | Destination |
|---|---|---|
| Dashboard | View current booking and activity | Booking details |
| My Bookings | Search and filter own bookings | Booking details |
| Booking Details | View status, dates and actions | Payment, cancellation or receipt |
| Payment | Continue or retry payment | Payment result |
| Payment Result | View verified payment status | Booking details |
| Profile | Update permitted personal details | Profile |
| Review | Submit eligible rental review | Completed booking |

### 4.3 Staff navigation

| Screen | Main actions | Destination |
|---|---|---|
| Staff Dashboard | View operational work queue | Booking queue or operation |
| Booking Queue | Filter and review requests | Booking details |
| Booking Details | Approve, reject or inspect request | Updated booking |
| Pickup Operation | Record handover information | Inspection and pickup completion |
| Return Operation | Record return information | Return inspection |
| Vehicle Inspection | Record condition, odometer and photos | Booking details |
| Maintenance | Create or update maintenance record | Vehicle details |

### 4.4 Admin navigation

| Screen | Main actions | Destination |
|---|---|---|
| Admin Dashboard | Review business activity | Relevant management module |
| Vehicles | Create, edit, publish or archive | Vehicle details |
| Categories | Manage vehicle categories | Category form |
| Bookings | Search and manage all bookings | Booking details |
| Customers | Review customer records | Customer details |
| Staff | Manage staff accounts and roles | Staff form |
| Payments | Review and reconcile payment records | Payment details |
| Maintenance | Manage maintenance records | Maintenance details |
| Reports | Review date-based reports | Report details |
| Settings | Manage approved business policies | Settings form |
| Audit Logs | Review privileged actions | Audit record details |

---

## 5. Customer application flows

## 5.1 Customer registration

**Goal:** Create a customer account securely.

```mermaid
flowchart TD
    A[Open Registration] --> B[Enter Name, Email, Phone and Password]
    B --> C[Client-side Validation]
    C --> D{Input Valid?}
    D -->|No| E[Show Field Errors]
    E --> B
    D -->|Yes| F[Submit Registration]
    F --> G[Backend Validation]
    G --> H{Registration Accepted?}
    H -->|No| I[Show Safe Error Message]
    I --> B
    H -->|Yes| J[Create Customer Account]
    J --> K[Establish Authenticated Session]
    K --> L[Customer Dashboard]
```

### Screen requirements

**Registration screen**

Fields:

- Full name.
- Email.
- Phone number.
- Password.
- Confirm password, if included in the chosen form design.
- Required terms/privacy consent, where applicable.

Actions:

- Create account.
- Navigate to login.

System behavior:

1. Validate required fields.
2. Normalize email and validate its format.
3. Send registration data to the backend.
4. Backend checks duplicate accounts and validates all input.
5. Backend creates the account with the Customer role.
6. Establish the configured authenticated session.
7. Navigate to the customer dashboard or return to the interrupted booking journey.

Important:

- The client must not choose its own role.
- Duplicate email errors must be clear but must not expose unnecessary account information.
- If email verification is enabled, show the verification state and next action.

### Failure states

| Scenario | Expected behavior |
|---|---|
| Invalid email | Show email validation error |
| Missing required field | Highlight the field |
| Password does not meet policy | Explain the requirement |
| Duplicate email | Show safe account-exists message |
| Network failure | Preserve form values and allow retry |
| Server failure | Show recoverable error; do not create a fake account |

---

## 5.2 Customer login

```mermaid
flowchart TD
    A[Login Screen] --> B[Enter Email and Password]
    B --> C[Submit Login]
    C --> D[Backend Authentication]
    D --> E{Credentials Valid?}
    E -->|No| F[Show Generic Login Error]
    F --> B
    E -->|Yes| G[Create or Refresh Session]
    G --> H{Return Destination Exists?}
    H -->|Yes| I[Return to Requested Page]
    H -->|No| J[Customer Dashboard]
```

### Login behavior

- Customer enters email and password.
- Backend verifies credentials.
- Session is established using the authentication approach defined in the TRD.
- User is redirected to the original requested page when appropriate.
- Otherwise, user enters the customer dashboard.

Security and UX:

- Do not store long-lived authentication tokens in local storage.
- Use the configured secure session/cookie strategy.
- Provide a logout action.
- Do not reveal whether a particular email or password was incorrect.
- Protect customer and internal routes from unauthenticated access.

---

## 5.3 Vehicle discovery and search

**Goal:** Help a customer find a suitable vehicle available for the requested rental period.

```mermaid
flowchart TD
    A[Open Vehicle Discovery] --> B[Choose Pickup Date and Time]
    B --> C[Choose Return Date and Time]
    C --> D[Select Location if Available]
    D --> E[Apply Filters]
    E --> F[Search Vehicles]
    F --> G[Backend Availability Query]
    G --> H{Results Found?}
    H -->|Yes| I[Display Available Vehicles]
    H -->|No| J[Display Empty State]
    I --> K[Open Vehicle Details]
    J --> L[Change Dates or Filters]
    L --> F
```

### Discovery screen

Search inputs:

- Pickup date and time.
- Return date and time.
- Location, where configured.

Filters:

- Vehicle category/type.
- Brand.
- Price range.
- Other attributes supported by the actual backend.

Sorting:

- Price low to high.
- Price high to low.
- Default/recommended order.

### Search behavior

1. Customer selects the rental period.
2. Frontend validates that the return is later than pickup.
3. Frontend sends search criteria to the backend.
4. Backend checks published vehicle status, active bookings and operational blocks.
5. Backend returns available vehicles for the entire requested interval.
6. Frontend renders results.

The frontend must not decide availability independently.

### Search states

| State | UI behavior |
|---|---|
| Initial | Show discovery interface and useful search guidance |
| Loading | Show skeleton vehicle cards or loading indicator |
| Results | Show vehicle cards and active filters |
| Empty | Explain that no vehicles match; allow date/filter changes |
| Invalid dates | Show field-level validation |
| API error | Show retry action |
| Partial image failure | Show a neutral image fallback |

### Vehicle card information

- Vehicle image.
- Public vehicle name.
- Category.
- Key specifications.
- Configured rental rate and billing unit.
- Availability for selected dates.
- View details action.

Never fabricate vehicle images, ratings, availability or prices.

---

## 5.4 Vehicle details

**Goal:** Give the customer enough information to decide whether to request the vehicle.

```mermaid
flowchart TD
    A[Vehicle Details] --> B[View Images and Specifications]
    B --> C[Review Rental Rules]
    C --> D[Select or Edit Dates]
    D --> E[Check Availability]
    E --> F{Available?}
    F -->|No| G[Show Unavailable Message]
    G --> D
    F -->|Yes| H[Request Server Quote]
    H --> I[Display Itemized Quote]
    I --> J[Continue Booking]
```

### Vehicle details screen

Sections:

1. Vehicle image gallery.
2. Vehicle name and category.
3. Specifications.
4. Description.
5. Pickup location.
6. Rental rate and billing unit.
7. Deposit information, if configured.
8. Rental policies.
9. Availability for selected dates.
10. Price estimate.
11. Booking call to action.

### Quote interaction

When the customer requests a quote:

1. Send vehicle ID, pickup and return timestamps to the quote API.
2. Backend validates the rental period.
3. Backend calculates the rental amount using the active pricing policy.
4. Backend returns an itemized quote.
5. Frontend displays the quote and its validity, if the API supplies one.

The frontend must not calculate the authoritative booking total.

### Quote presentation

Show applicable items separately:

- Rental subtotal.
- Deposit.
- Discount, if applicable.
- Tax, if configured.
- Additional configured fees.
- Total due now.

Clearly distinguish refundable deposits from rental revenue and non-refundable charges.

---

## 5.5 Booking request

**Goal:** Submit a booking request while preventing overlapping reservations.

```mermaid
flowchart TD
    A[Continue from Vehicle Details] --> B[Check Authentication]
    B --> C{Authenticated?}
    C -->|No| D[Login or Register]
    D --> E[Return to Booking]
    C -->|Yes| F[Review Dates and Quote]
    E --> F
    F --> G[Confirm Customer Details]
    G --> H[Accept Required Policy Terms]
    H --> I[Submit Booking Request]
    I --> J[Backend Revalidates Availability]
    J --> K{Vehicle Still Available?}
    K -->|No| L[Return Availability Conflict]
    L --> M[Ask Customer to Choose Another Period]
    K -->|Yes| N[Create Booking and Hold]
    N --> O[Save Status History]
    O --> P[Show Booking Request Result]
```

### Booking submission screen

Display:

- Selected vehicle.
- Pickup date/time.
- Return date/time.
- Rental duration.
- Itemized quote.
- Deposit and amount due.
- Relevant cancellation and rental conditions.
- Customer contact details.
- Booking submission action.

### Backend behavior

The backend must:

1. Authenticate the customer.
2. Validate the vehicle and rental dates.
3. Recalculate the quote.
4. Check overlapping bookings and operational blocks.
5. Perform availability validation inside a database transaction with the required vehicle locking strategy.
6. Create the booking and temporary hold.
7. Save booking status history.
8. Commit the transaction.
9. Return the authoritative booking state.

If another customer has reserved the vehicle first, return a conflict. Do not show a successful booking screen.

### Important concurrency rule

Two customers may attempt to book the same vehicle at nearly the same time. Only one valid reservation may be created for overlapping dates.

The frontend's availability check is informative. The backend transaction is authoritative.

---

## 5.6 Booking approval and payment sequence

The PRD defines two possible policies. The operator must select one before the final booking implementation.

### Option A — Operator approval before payment

**Recommended in the PRD as the initial MVP approach.**

```mermaid
flowchart TD
    A[Customer Submits Request] --> B[PENDING_APPROVAL]
    B --> C[Staff Reviews Request]
    C --> D{Approved?}
    D -->|No| E[REJECTED]
    E --> F[Notify Customer]
    D -->|Yes| G[AWAITING_PAYMENT]
    G --> H[Notify Customer to Pay]
    H --> I[Customer Initiates eSewa]
    I --> J[Backend Verifies Payment]
    J --> K{Payment Successful?}
    K -->|No| L[Show Failed or Pending Payment]
    L --> M[Retry or Reconcile]
    M --> I
    K -->|Yes| N[CONFIRMED]
    N --> O[Notify Customer]
```

Customer-facing screens:

1. Booking request submitted.
2. Booking awaiting operator review.
3. Booking approved and awaiting payment.
4. Payment initiation.
5. Payment verification.
6. Booking confirmed or payment needs attention.

Staff-facing actions:

- Review request.
- Approve request.
- Reject request with reason.

### Option B — Payment before operator approval

```mermaid
flowchart TD
    A[Customer Submits Request] --> B[Temporary Booking Hold]
    B --> C[Customer Initiates eSewa]
    C --> D[Backend Verifies Payment]
    D --> E{Payment Successful?}
    E -->|No| F[Payment Failed or Pending]
    F --> G[Retry or Reconcile]
    G --> C
    E -->|Yes| H[Booking Awaiting Operator Decision]
    H --> I[Staff Reviews Request]
    I --> J{Approved?}
    J -->|Yes| K[CONFIRMED]
    J -->|No| L[REJECTED]
    L --> M[Refund Workflow]
```

This option requires a clear refund process for paid requests that are rejected.

### Policy decision gate

Do not implement both sequences as informal UI variations. Select one policy and align:

- PRD.
- Booking state machine.
- Payment service.
- API contracts.
- Notifications.
- Customer and Staff screens.
- Test cases.

Until this decision is approved, designs should show the relevant states as configurable variants, not claim that both are active production workflows.

---

## 5.7 eSewa payment flow

**Goal:** Allow a customer to pay the required booking amount and see the verified result.

```mermaid
sequenceDiagram
    participant C as Customer
    participant FE as DriveNP Frontend
    participant API as DriveNP Backend
    participant ES as eSewa
    participant DB as Database

    C->>FE: Select Pay
    FE->>API: Create payment attempt
    API->>DB: Save unique payment attempt
    API-->>FE: Return checkout information
    FE->>ES: Redirect to eSewa
    C->>ES: Complete payment
    ES-->>FE: Return to DriveNP
    FE->>API: Request payment status
    API->>ES: Verify transaction
    ES-->>API: Verified transaction result
    API->>DB: Update payment and booking atomically
    API-->>FE: Return authoritative status
    FE-->>C: Display verified payment result
```

### Payment screens

**Payment summary**

- Booking code.
- Vehicle.
- Rental period.
- Amount payable.
- Payment provider.
- Continue to eSewa action.

**Payment processing**

- Clear message that payment is being processed.
- Prevent accidental duplicate submissions.
- Provide a safe route to check status.

**Payment result**

Possible outcomes:

- Verified successful.
- Pending verification.
- Failed.
- Cancelled.
- Expired.

### Critical payment rules

1. Backend creates a unique payment attempt.
2. Backend controls the payable amount.
3. Customer is redirected to eSewa.
4. Browser return parameters are not treated as proof of payment.
5. Backend verifies the transaction with eSewa.
6. Backend checks amount, currency, merchant details and transaction reference.
7. Payment processing is idempotent.
8. Booking state is updated only according to the approved booking policy.
9. Frontend fetches the authoritative status from DriveNP.
10. Receipt is available only when the corresponding payment record supports it.

### Payment failure and recovery

| Scenario | Customer experience | System behavior |
|---|---|---|
| Customer cancels at eSewa | Show payment cancelled | Preserve booking/payment history |
| eSewa reports failure | Show payment failed | Allow a safe retry if policy permits |
| Verification is delayed | Show payment pending | Allow status refresh/reconciliation |
| Browser closes after payment | Customer can reopen booking | Backend reconciles payment status |
| Duplicate callback | No duplicate success | Idempotent event handling |
| Amount mismatch | Show payment needs review | Do not mark paid |
| Payment hold expires | Explain booking expiry | Release availability according to policy |

Never tell a customer that a payment succeeded merely because they returned to a success URL.

---

## 5.8 Customer booking management

**Goal:** Let customers see and manage their own bookings.

```mermaid
flowchart TD
    A[Customer Dashboard] --> B[My Bookings]
    B --> C[Filter by Status or Date]
    C --> D[Open Booking Details]
    D --> E{Available Action}
    E --> F[View Payment]
    E --> G[View Receipt]
    E --> H[Request Cancellation]
    E --> I[View Pickup Information]
    E --> J[View Return Information]
    E --> K[Submit Review]
```

### My Bookings screen

Booking list should show:

- Booking code.
- Vehicle.
- Rental period.
- Booking status.
- Payment status.
- Amount due or paid, where applicable.
- Primary next action.

Filters:

- All.
- Pending.
- Confirmed.
- Active rental.
- Completed.
- Cancelled or rejected.

Use backend-supported statuses. Avoid presenting a payment status as a booking status.

### Booking details screen

Sections:

1. Booking summary.
2. Vehicle details.
3. Pickup and return schedule.
4. Booking status timeline.
5. Payment information.
6. Rental instructions.
7. Cancellation action, when eligible.
8. Receipt.
9. Support contact.

### Ownership and privacy

Customers may access only their own booking records, payments and receipts. Changing a booking ID in a URL must never expose another customer's information.

---

## 5.9 Booking cancellation

```mermaid
flowchart TD
    A[Open Booking Details] --> B[Select Cancel Booking]
    B --> C[Show Applicable Policy]
    C --> D[Customer Confirms Cancellation]
    D --> E[Backend Checks Eligibility]
    E --> F{Cancellation Allowed?}
    F -->|No| G[Show Policy-Based Explanation]
    F -->|Yes| H[Process Cancellation]
    H --> I[Record Status History]
    I --> J{Payment Exists?}
    J -->|No| K[Release Booking Hold]
    J -->|Yes| L[Evaluate Refund Policy]
    L --> M[Refund Required?]
    M -->|Yes| N[Create Refund Workflow]
    M -->|No| O[Record Cancellation Outcome]
    N --> P[Show Refund Status]
    O --> Q[Show Cancellation Confirmation]
    K --> Q
```

### Cancellation behavior

1. Customer opens a booking.
2. Frontend checks the actions returned by the backend.
3. Customer opens the cancellation confirmation.
4. Display the applicable cancellation policy and expected financial outcome, if available.
5. Customer confirms.
6. Backend rechecks cancellation eligibility.
7. Backend updates booking status and history.
8. Backend releases the hold or processes the relevant refund workflow.
9. Customer sees the authoritative cancellation/refund status.

Do not assume that cancellation automatically means a successful refund. Refund status must be tracked separately.

---

## 5.10 Pickup and active rental visibility

After a booking is confirmed, the customer should be able to see:

- Confirmed booking status.
- Vehicle information.
- Pickup date/time.
- Pickup location and instructions.
- Relevant contact information.
- Return date/time.
- Rental conditions.

The customer-facing application must not claim that the vehicle has been handed over until Staff records the pickup operation.

If GPS is enabled later, show tracking only when a real supported device/provider supplies valid data. Display the last-updated time and stale/offline status.

---

## 5.11 Return and review

After Staff records the return:

1. Customer can see the updated rental status.
2. Any additional charges or refund information should be shown only when recorded and approved through the relevant workflow.
3. When the booking reaches `COMPLETED`, the customer becomes eligible to submit a review if reviews are enabled.
4. Customer submits a rating and optional comment.
5. Backend checks booking ownership and completion.
6. Review is stored and moderated according to policy.

A customer must not review a vehicle without an eligible completed booking.

---

## 6. Staff application flows

## 6.1 Staff login and dashboard

```mermaid
flowchart TD
    A[Staff Login] --> B[Backend Authentication]
    B --> C{Authorized Staff or Admin?}
    C -->|No| D[Access Denied]
    C -->|Yes| E[Staff Dashboard]
    E --> F[Pending Requests]
    E --> G[Upcoming Pickups]
    E --> H[Active Rentals]
    E --> I[Upcoming Returns]
    E --> J[Overdue Rentals]
    E --> K[Maintenance Tasks]
```

### Staff dashboard

Primary work areas:

- Pending booking requests.
- Upcoming pickups.
- Active rentals.
- Upcoming returns.
- Overdue rentals.
- Vehicles under maintenance.

The dashboard should prioritize actions requiring attention, not decorative analytics.

A Staff user sees only permitted data and actions.

---

## 6.2 Booking review and decision

```mermaid
flowchart TD
    A[Open Booking Queue] --> B[Select Pending Request]
    B --> C[Review Vehicle and Dates]
    C --> D[Review Customer Information]
    D --> E[Review Licence Status if Required]
    E --> F{Can Approve?}
    F -->|No| G[Reject with Reason]
    G --> H[Notify Customer]
    F -->|Yes| I[Approve Request]
    I --> J[Update Booking State]
    J --> K[Notify Customer]
```

### Booking review screen

Display:

- Booking code.
- Customer name and necessary contact details.
- Vehicle.
- Requested rental period.
- Current quote and deposit.
- Availability/hold status.
- Licence review status, if required.
- Relevant booking notes.

Actions:

- Approve.
- Reject with reason.
- Open customer record, if permitted.
- Open booking timeline.

### Approval rules

- Staff may only perform transitions allowed by the backend.
- Rejection requires a reason.
- Approval must recheck booking validity and hold status.
- Staff must not directly edit the payment status.
- All decisions are recorded in booking history and audit logs as appropriate.

---

## 6.3 Vehicle pickup and handover

**Goal:** Record the vehicle handover and starting condition.

```mermaid
flowchart TD
    A[Staff Opens Confirmed Booking] --> B[Select Start Pickup]
    B --> C[Verify Booking and Customer]
    C --> D[Complete Required Checklist]
    D --> E[Record Odometer]
    E --> F[Record Fuel Level if Used]
    F --> G[Capture Condition Photos]
    G --> H[Add Notes]
    H --> I{Required Information Complete?}
    I -->|No| J[Show Missing Fields]
    J --> D
    I -->|Yes| K[Submit Pickup Inspection]
    K --> L[Backend Validates Booking]
    L --> M{Valid Pickup?}
    M -->|No| N[Show Error and Keep Booking Unchanged]
    M -->|Yes| O[Record Actual Pickup]
    O --> P[Set Booking to PICKED_UP]
    P --> Q[Show Pickup Complete]
```

### Pickup screen

Sections:

1. Booking and customer summary.
2. Vehicle identity.
3. Pickup date/time.
4. Customer/document checks according to configured policy.
5. Odometer reading.
6. Fuel level, if used.
7. Vehicle condition checklist.
8. Photo capture/upload.
9. Staff notes.
10. Complete pickup action.

### Pickup rules

- Only a valid confirmed booking can be picked up.
- Required checklist information must be completed.
- Inspection photos must be linked to the booking and inspection type.
- Actual pickup time is recorded by the backend.
- Booking state changes to `PICKED_UP` only after successful validation and persistence.

Do not allow the frontend to mark a booking as picked up by simply changing a status field.

---

## 6.4 Active rental operations

During a rental, Staff should be able to:

- Find the active booking.
- View the expected return time.
- View the vehicle and customer information needed for operations.
- See whether the rental is overdue.
- Record relevant operational notes.

If GPS is implemented:

- Display the latest verified location.
- Show last-seen time.
- Show stale/offline state.
- Display trip history only to authorized users.
- Avoid claiming live tracking when data is delayed.

GPS data must not be required to complete a normal booking or return.

---

## 6.5 Vehicle return and inspection

**Goal:** Record the return and compare the vehicle's condition with pickup evidence.

```mermaid
flowchart TD
    A[Staff Opens Active Booking] --> B[Select Record Return]
    B --> C[Record Actual Return Time]
    C --> D[Record Return Odometer]
    D --> E[Record Fuel Level if Used]
    E --> F[Capture Return Photos]
    F --> G[Add Condition Notes]
    G --> H[Compare Pickup Inspection]
    H --> I{Extra Charges or Damage Recorded?}
    I -->|Yes| J[Record Reason and Evidence]
    I -->|No| K[Continue]
    J --> K
    K --> L[Submit Return Inspection]
    L --> M[Backend Validates Return]
    M --> N{Valid?}
    N -->|No| O[Show Error]
    N -->|Yes| P[Set RETURN_PENDING_INSPECTION]
    P --> Q[Complete Required Review]
    Q --> R[Set COMPLETED]
    R --> S[Update Vehicle Availability]
```

### Return screen

Fields:

- Booking code.
- Vehicle.
- Expected return time.
- Actual return time.
- Return odometer.
- Fuel level, if used.
- Condition checklist.
- Return photos.
- Notes.
- Extra charges, if supported.
- Inspection completion action.

### Return behavior

1. Staff opens an active rental.
2. Records actual return information.
3. Uploads inspection evidence.
4. Compares return condition against pickup inspection.
5. Records extra charges with a reason and evidence, if applicable.
6. Submits return inspection.
7. Backend validates the booking and inspection.
8. Booking enters `RETURN_PENDING_INSPECTION`.
9. Required review is completed.
10. Booking enters `COMPLETED`.
11. Vehicle becomes available only if no maintenance or other operational block remains.

### Important distinction

The system records condition evidence and operational decisions. It does not automatically decide legal liability for vehicle damage.

---

## 6.6 Maintenance workflow

```mermaid
flowchart TD
    A[Staff or Admin Opens Vehicle] --> B[Create Maintenance Record]
    B --> C[Enter Description and Schedule]
    C --> D[Set Maintenance Status]
    D --> E[Create Vehicle Availability Block]
    E --> F[Vehicle Excluded from Search]
    F --> G[Maintenance Work]
    G --> H[Update Maintenance Record]
    H --> I{Maintenance Complete?}
    I -->|No| G
    I -->|Yes| J[Mark Completed]
    J --> K{Other Blocks or Active Rental?}
    K -->|Yes| L[Keep Vehicle Unavailable]
    K -->|No| M[Vehicle Can Become Available]
```

### Maintenance screen

Fields:

- Vehicle.
- Description.
- Scheduled date.
- Start and completion dates.
- Odometer, if known.
- Cost, if known.
- Status.
- Staff notes.

### Maintenance rules

- Maintenance periods must block availability.
- A vehicle must not become available merely because one maintenance record is completed if another block remains.
- Preserve historical maintenance records.
- Distance-based service reminders must identify whether distance comes from manually entered odometer readings or a verified GPS source.

---

## 7. Admin application flows

## 7.1 Admin dashboard

The Admin dashboard provides an overview of the rental operation.

Primary information:

- Pending booking requests.
- Confirmed bookings.
- Active rentals.
- Upcoming pickups.
- Upcoming returns.
- Overdue rentals.
- Fleet status.
- Maintenance activity.
- Payment status.
- Booking and revenue summaries.

Dashboard metrics must be based on real backend data and have clear date ranges and definitions.

Do not display invented metrics, fabricated revenue, fake charts or sample records as if they were live business data.

---

## 7.2 Vehicle management

```mermaid
flowchart TD
    A[Admin Opens Vehicles] --> B[Vehicle List]
    B --> C{Action}
    C --> D[Add Vehicle]
    C --> E[Edit Vehicle]
    C --> F[Archive Vehicle]
    C --> G[Manage Availability]
    D --> H[Enter Vehicle Details]
    H --> I[Upload Images]
    I --> J[Validate Required Fields]
    J --> K[Save Vehicle]
    K --> L{Publishable?}
    L -->|No| M[Keep as Draft]
    L -->|Yes| N[Publish Vehicle]
    E --> O[Save Changes]
    F --> P[Archive and Preserve History]
    G --> Q[Create or Remove Operational Block]
```

### Vehicle creation

Fields should follow the approved vehicle data model:

- Category.
- Make.
- Model.
- Year.
- Registration number.
- Public name.
- Description.
- Seats.
- Transmission.
- Fuel type.
- Vehicle type, if configured.
- Rental rate.
- Deposit amount.
- Location.
- Images.
- Operational status.

### Vehicle states

Use the backend vehicle statuses:

- `DRAFT`
- `AVAILABLE`
- `UNAVAILABLE`
- `MAINTENANCE`
- `ARCHIVED`

A vehicle must be published and operational before appearing in public discovery.

Historical bookings must remain intact when a vehicle is archived.

---

## 7.3 Category management

Admin can:

1. Open category management.
2. View categories.
3. Add a category.
4. Edit category details.
5. Deactivate or archive a category according to the data model.
6. View vehicles associated with a category.

Do not hard-delete a category that is still referenced by vehicles.

---

## 7.4 Customer management

```mermaid
flowchart TD
    A[Admin Opens Customers] --> B[Customer List]
    B --> C[Search and Filter]
    C --> D[Open Customer]
    D --> E[View Profile]
    D --> F[View Booking History]
    D --> G[View Relevant Payment History]
    D --> H[Update Permitted Account Status]
    H --> I[Record Audit Event]
```

### Customer details

Display only information needed for authorized administration:

- Customer identity.
- Contact details.
- Account status.
- Booking history.
- Relevant payment history.
- Operational notes, if supported and permissioned.

Sensitive documents and private information must not be displayed to users who do not need access.

---

## 7.5 Staff management

```mermaid
flowchart TD
    A[Admin Opens Staff Management] --> B[Staff List]
    B --> C[Invite or Create Staff]
    B --> D[Edit Staff Permissions]
    B --> E[Deactivate Staff]
    C --> F[Assign Staff Role]
    F --> G[Save Account]
    D --> H[Validate Permission Changes]
    H --> I[Save Changes]
    E --> J[Revoke Future Access]
```

Only Admin can create or manage privileged internal accounts.

The backend must enforce role changes and session revocation. Hiding staff-management buttons is not a security control.

---

## 7.6 Payment management and reconciliation

```mermaid
flowchart TD
    A[Admin Opens Payments] --> B[Payment List]
    B --> C[Filter by Status or Date]
    C --> D[Open Payment Details]
    D --> E[View Booking and Amount]
    E --> F[View Provider Reference]
    F --> G[View Verification Status]
    G --> H{Needs Reconciliation?}
    H -->|Yes| I[Run Authorized Reconciliation]
    H -->|No| J[Review Record]
    I --> K[Backend Verifies Provider Status]
    K --> L[Update Payment Record]
    L --> M[Update Booking if Policy Allows]
```

### Payment management screen

Show:

- Payment reference.
- Booking code.
- Customer.
- Provider.
- Amount and currency.
- Payment status.
- Initiated time.
- Verified time.
- Provider transaction reference.
- Reconciliation status.

### Admin payment rules

- Admin cannot edit immutable provider transaction facts.
- Manual payments, if enabled, must be clearly distinguished from eSewa payments.
- Manual payment records require staff identity, reference and audit trail.
- Refund requests and refund completion are separate states.
- A button click is not proof that a refund has been completed.
- Reports must distinguish successful, failed, pending, refunded and manual payments.

---

## 7.7 Reports

Admin can open reports and choose a supported date range.

Initial report categories:

- Booking summary.
- Revenue summary.
- Payment summary.
- Vehicle utilization.
- Popular vehicles, if supported by sufficient records.

### Reporting rules

- Show the selected date range.
- Define each metric.
- Separate booking value from money actually collected.
- Exclude unpaid bookings from collected revenue.
- Separate refundable deposits from rental revenue.
- Account for refunds and additional charges.
- Apply backend authorization and filters to exports.

---

## 7.8 Settings and policies

Admin settings may include:

- Rental pricing policy.
- Deposit policy.
- Cancellation policy.
- Late-fee policy.
- Grace periods.
- Vehicle availability settings.
- Notification settings.
- Payment integration configuration.
- GPS configuration, if enabled.

Policy changes should be versioned where required. Existing bookings must retain their agreed price and policy snapshots.

Secrets such as payment credentials must be stored in secure server-side configuration, not exposed in the frontend.

---

## 8. Booking lifecycle — authoritative state flow

The following statuses are defined in the PRD and TRD.

| Status | Meaning | Typical owner/action |
|---|---|---|
| `PENDING_APPROVAL` | Booking request awaits operator decision | Staff/Admin |
| `AWAITING_PAYMENT` | Booking is approved and payment is due | Customer |
| `CONFIRMED` | Booking is confirmed under the approved payment policy | System |
| `PICKED_UP` | Vehicle handover has been recorded | Staff |
| `RETURN_PENDING_INSPECTION` | Vehicle returned; inspection/review remains | Staff |
| `COMPLETED` | Rental lifecycle is complete | System/authorized workflow |
| `REJECTED` | Operator rejected the request | Staff/Admin |
| `CANCELLED` | Booking was cancelled under policy | Customer or authorized user |
| `EXPIRED` | Temporary hold or unpaid booking expired | System |

### 8.1 Main lifecycle

```mermaid
stateDiagram-v2
    [*] --> PENDING_APPROVAL
    PENDING_APPROVAL --> AWAITING_PAYMENT: Approved
    PENDING_APPROVAL --> REJECTED: Rejected
    PENDING_APPROVAL --> CANCELLED: Valid cancellation
    PENDING_APPROVAL --> EXPIRED: Hold expired

    AWAITING_PAYMENT --> CONFIRMED: Verified payment
    AWAITING_PAYMENT --> CANCELLED: Valid cancellation
    AWAITING_PAYMENT --> EXPIRED: Payment hold expired

    CONFIRMED --> PICKED_UP: Staff records pickup
    CONFIRMED --> CANCELLED: Valid cancellation

    PICKED_UP --> RETURN_PENDING_INSPECTION: Staff records return
    RETURN_PENDING_INSPECTION --> COMPLETED: Inspection workflow completed

    REJECTED --> [*]
    CANCELLED --> [*]
    EXPIRED --> [*]
    COMPLETED --> [*]
```

This is the recommended primary flow for the approval-before-payment policy. The payment-first policy requires a different approved transition sequence.

### 8.2 State-transition rules

- A generic booking update endpoint must not allow arbitrary status changes.
- Every transition must be validated by the backend.
- Every transition must create a booking history record.
- State changes and history records must be committed together.
- Rejection requires a reason.
- Cancellation must follow the active cancellation policy.
- Expiry must be processed reliably.
- Pickup requires a confirmed booking.
- Return requires an active picked-up booking.
- Completion requires the return workflow to be completed.

### 8.3 Booking status versus payment status

These are separate concepts.

**Booking status** describes the rental lifecycle.

**Payment status** describes the financial transaction.

Payment statuses include:

- `INITIATED`
- `PENDING`
- `SUCCESS`
- `FAILED`
- `CANCELLED`
- `EXPIRED`
- `REFUNDED`
- `PARTIALLY_REFUNDED`

Do not combine both into one status field or display one as if it were the other.

---

## 9. Availability and reservation flow

### 9.1 Availability decision

A vehicle is available for a requested interval only when:

1. It is published.
2. It is operational.
3. It is not archived.
4. It is not under an overlapping maintenance or operational block.
5. It has no overlapping active booking or valid temporary hold.

### 9.2 Overlap rule

Rental periods use half-open intervals:

`[pickup_at, return_at)`

Two periods overlap when:

```text
existing.pickup_at < requested.return_at
AND existing.return_at > requested.pickup_at
```

This allows one booking to end at the exact time another begins, if the operator's operational policy permits it.

### 9.3 Temporary holds

A temporary hold reserves the vehicle while the booking waits for the next required action.

The application must:

- Display the hold/booking status accurately.
- Use the server-provided expiry time.
- Avoid inventing a countdown duration.
- Expire holds through reliable backend processing.
- Release availability after valid expiry.
- Prevent duplicate booking creation through transaction and concurrency controls.

### 9.4 Time handling

- Store timestamps consistently in UTC.
- Display local rental times using `Asia/Kathmandu`.
- Validate pickup and return order.
- Make the billing unit and timezone policy explicit.
- Avoid ambiguous date-only values for time-sensitive bookings.

---

## 10. Notifications and system feedback

Notifications may be triggered by:

| Event | Recipient | Channel |
|---|---|---|
| Registration | Customer | In-app; email if enabled |
| Booking request submitted | Customer, Staff | In-app |
| Booking approved | Customer | In-app; email if enabled |
| Booking rejected | Customer | In-app; email if enabled |
| Payment verified | Customer | In-app |
| Booking cancelled | Customer, Staff as needed | In-app |
| Upcoming pickup | Customer/Staff | In-app; email if enabled |
| Upcoming return | Customer/Staff | In-app; email if enabled |
| Return overdue | Staff/Admin | Operational dashboard; notification if enabled |
| Maintenance created | Staff/Admin | Operational dashboard |
| Refund status updated | Customer | In-app |

### Notification rules

- Booking and payment state remain authoritative in the database.
- Notification delivery failure must not undo a successful booking or payment.
- Email and SMS are asynchronous integrations.
- Avoid duplicate notifications for the same event.
- Show current status in the application even when external notification delivery fails.

---

## 11. Global error and recovery flows

Every major workflow needs loading, success, empty, validation, authorization, network and server-error states.

| Situation | Expected application behavior |
|---|---|
| Session expired | Redirect to login and preserve safe return destination |
| Unauthorized route | Show access-denied page or redirect appropriately |
| Vehicle no longer available | Return to date selection and refresh availability |
| Quote expired or invalid | Request a new server quote |
| Booking conflict | Explain that the selected period is no longer available |
| Payment pending | Show pending state and allow status refresh |
| Payment failed | Explain failure and provide safe retry if permitted |
| Duplicate payment callback | No duplicate payment or booking transition |
| Booking expired | Explain expiry and allow a new search |
| Cancellation not allowed | Explain policy-based restriction |
| Image upload failure | Preserve other form fields and allow retry |
| Inspection submission failure | Preserve entered information and avoid false completion |
| API unavailable | Show retry state without fabricating successful data |
| GPS offline | Show last-seen time and unavailable status |
| AI unavailable | Fall back to normal search and support information |

### 11.1 Preventing accidental duplicate actions

For important actions such as booking submission, payment initiation, pickup and return:

- Disable repeated submission while the request is processing.
- Use backend idempotency where appropriate.
- Do not rely only on frontend button disabling.
- Display the result returned by the backend.
- Allow safe recovery after refresh or network interruption.

---

## 12. Frontend route structure

The following is a recommended route organization. Exact route names may be adjusted during implementation, but the role boundaries must remain.

```text
/
├── /vehicles
├── /vehicles/:vehicleId
├── /about
├── /contact
├── /login
├── /register
│
├── /customer
│   ├── /dashboard
│   ├── /bookings
│   ├── /bookings/:bookingId
│   ├── /bookings/:bookingId/payment
│   ├── /payments/:paymentId
│   ├── /bookings/:bookingId/receipt
│   ├── /profile
│   └── /bookings/:bookingId/review
│
├── /staff
│   ├── /dashboard
│   ├── /bookings
│   ├── /bookings/:bookingId
│   ├── /bookings/:bookingId/pickup
│   ├── /bookings/:bookingId/return
│   ├── /inspections/:inspectionId
│   ├── /vehicles
│   └── /maintenance
│
└── /admin
    ├── /dashboard
    ├── /vehicles
    ├── /vehicles/new
    ├── /vehicles/:vehicleId
    ├── /categories
    ├── /bookings
    ├── /bookings/:bookingId
    ├── /customers
    ├── /customers/:customerId
    ├── /staff
    ├── /payments
    ├── /payments/:paymentId
    ├── /maintenance
    ├── /reports
    ├── /settings
    └── /audit-logs
```

Route guards improve navigation and user experience. Backend authorization and ownership checks remain mandatory.

---

## 13. Screen and flow priority

| Priority | Flow | MVP status |
|---|---|---|
| P0 | Customer registration/login | Required |
| P0 | Vehicle discovery and filters | Required |
| P0 | Vehicle details | Required |
| P0 | Availability checking | Required |
| P0 | Server-generated quote | Required |
| P0 | Booking request | Required |
| P0 | Staff approval/rejection | Required |
| P0 | eSewa payment and verification | Required |
| P0 | Customer booking management | Required |
| P0 | Booking cancellation | Required |
| P0 | Staff pickup and inspection | Required |
| P0 | Staff return and inspection | Required |
| P0 | Admin vehicle/category management | Required |
| P0 | Admin customer/booking/payment management | Required |
| P0 | Maintenance and vehicle blocking | Required |
| P0 | Basic booking/revenue reports | Required |
| P1 | Email notifications | After core flow |
| P1 | Reviews | After core flow |
| P1 | CSV exports | After core flow |
| P1 | GPS integration | Depends on hardware/provider |
| P1 | Rule-based recommendations | Optional extension |
| P1/P2 | Bilingual chatbot | Optional extension |
| P2 | Geofencing | Future extension |
| P2 | Licence OCR | Future extension |
| P2 | Demand forecasting | Future extension |
| P2 | Dynamic pricing suggestions | Future extension |

---

## 14. Figma prototype requirements

The Figma prototype should demonstrate complete workflows, not isolated screens.

### 14.1 Required prototype journeys

**Journey A — Customer books a vehicle**

```text
Home
→ Vehicle Discovery
→ Search Dates
→ Vehicle Details
→ Price Quote
→ Login / Register
→ Booking Review
→ Booking Submitted
→ Approval Status
→ Payment
→ Payment Result
→ Confirmed Booking
```

**Journey B — Customer manages a booking**

```text
Customer Dashboard
→ My Bookings
→ Booking Details
→ View Status
→ View Payment / Receipt
→ Cancellation Request
→ Cancellation Result
```

**Journey C — Staff processes a booking**

```text
Staff Login
→ Staff Dashboard
→ Pending Requests
→ Booking Details
→ Review Customer
→ Approve / Reject
→ Updated Booking Status
```

**Journey D — Staff completes pickup**

```text
Staff Dashboard
→ Upcoming Pickups
→ Booking Details
→ Pickup Checklist
→ Odometer
→ Condition Photos
→ Submit Inspection
→ Pickup Complete
→ Active Rental
```

**Journey E — Staff completes return**

```text
Active Rentals
→ Booking Details
→ Record Return
→ Odometer
→ Return Condition
→ Photos and Notes
→ Review Inspection
→ Complete Return
→ Booking Completed
```

**Journey F — Admin manages fleet**

```text
Admin Dashboard
→ Vehicles
→ Add Vehicle
→ Vehicle Details
→ Upload Images
→ Set Rate and Deposit
→ Save
→ Publish
→ Public Vehicle Discovery
```

**Journey G — Admin reviews payments**

```text
Admin Dashboard
→ Payments
→ Filter Payments
→ Payment Details
→ Provider Verification
→ Reconciliation if Required
→ Updated Payment Record
```

### 14.2 Required Figma states

For each important screen, design:

- Default state.
- Loading state.
- Empty state.
- Validation error state.
- API error state.
- Disabled state.
- Success state.
- Permission-denied state, where relevant.
- Mobile responsive state.
- Confirmation dialog for destructive or irreversible actions.

### 14.3 Prototype behavior

The prototype must demonstrate:

- Navigation between public and authenticated areas.
- Login and registration return paths.
- Search and filter changes.
- Vehicle details and quote review.
- Booking submission.
- Approval and rejection variants.
- Payment pending, success and failure variants.
- Cancellation eligibility variants.
- Pickup checklist completion.
- Return inspection completion.
- Admin vehicle creation and publishing.

The Figma prototype is a UX demonstration. It does not replace backend validation or payment integration.

---

## 15. QA acceptance checklist

### Customer

- [ ] Customer can register and log in.
- [ ] Customer can browse published vehicles.
- [ ] Customer can search by rental dates.
- [ ] Customer can filter and sort supported results.
- [ ] Customer can view complete vehicle details.
- [ ] Customer can request a server-generated quote.
- [ ] Customer can submit a booking request.
- [ ] Customer receives an accurate booking status.
- [ ] Customer can initiate eSewa payment.
- [ ] Customer sees payment status only after backend verification.
- [ ] Customer can view only their own bookings and payments.
- [ ] Customer can cancel only when policy allows.
- [ ] Customer can access a receipt for a verified payment.
- [ ] Customer can review only an eligible completed rental.

### Staff

- [ ] Staff can access the staff dashboard.
- [ ] Staff can review pending booking requests.
- [ ] Staff can approve or reject requests within their permissions.
- [ ] Rejection requires a reason.
- [ ] Staff can record a valid vehicle pickup.
- [ ] Pickup records include required inspection data.
- [ ] Staff can record a vehicle return.
- [ ] Return records include required inspection data.
- [ ] Staff can create and update maintenance records.
- [ ] Maintenance blocks vehicle availability.
- [ ] Staff cannot access Admin-only settings or staff-management actions.

### Admin

- [ ] Admin can access the admin dashboard.
- [ ] Admin can create and manage vehicles.
- [ ] Admin can manage categories.
- [ ] Admin can manage customers within permissions.
- [ ] Admin can manage staff accounts and roles.
- [ ] Admin can view bookings and status history.
- [ ] Admin can view payment records and verification details.
- [ ] Admin can review reports with correct financial definitions.
- [ ] Admin can configure approved rental policies.
- [ ] Sensitive administrative actions are audited.

### System integrity

- [ ] Overlapping bookings cannot be created concurrently.
- [ ] Expired holds release vehicle availability.
- [ ] Historical booking prices do not change when rates are edited.
- [ ] Invalid booking transitions are rejected.
- [ ] Duplicate payment callbacks do not duplicate fulfilment.
- [ ] Browser redirects cannot independently mark payments successful.
- [ ] Customer ownership checks are enforced by the backend.
- [ ] Pickup requires a confirmed booking.
- [ ] Return requires an active rental.
- [ ] Vehicle availability accounts for maintenance blocks.
- [ ] All important workflows have loading, empty, error and success states.
- [ ] Mobile and desktop layouts are tested.

---

## 16. Recommended implementation sequence

Build the application in complete, testable vertical slices.

| Phase | Implementation focus | Completion condition |
|---|---|---|
| 1 | App shell, routing and authentication | Customer, Staff and Admin access works |
| 2 | Vehicle/category management | Admin can publish vehicles |
| 3 | Public discovery and details | Customer can search and view vehicles |
| 4 | Availability and quote engine | Correct availability and pricing are returned |
| 5 | Booking creation and management | Booking lifecycle and concurrency tests pass |
| 6 | Approval and cancellation | Valid state transitions and policy checks work |
| 7 | eSewa payment | Server verification and reconciliation work |
| 8 | Pickup and return | Complete rental lifecycle works |
| 9 | Maintenance and reports | Vehicle blocks and reports reconcile |
| 10 | Notifications, reviews and hardening | Supporting workflows are tested |
| 11 | Optional GPS or AI feature | One bounded feature works with honest limitations |
| 12 | Release testing and deployment | Production-like end-to-end acceptance passes |

**Do not build all dashboards first and connect them later.** Build one complete customer-to-operator workflow, test it, and then expand the remaining modules.

---

## 17. Final implementation rules

1. The backend is the authority for booking, pricing, availability, payment and role permissions.
2. Frontend navigation must reflect actual user permissions and backend-supported actions.
3. Every important status change must be explicit and traceable.
4. Booking status and payment status must remain separate.
5. No frontend success screen may be shown before the backend confirms the operation.
6. All booking and payment operations must be safe against retries and concurrency.
7. Historical booking and payment records must remain consistent.
8. Staff workflows must be optimized for fast, reliable operations.
9. Admin reports must use real data and clearly defined metrics.
10. GPS and AI features must remain optional extensions until their dependencies are verified.
11. Every major flow must include error recovery and responsive behavior.
12. No business policy should be invented to fill a gap in the PRD.

## 18. Definition of Done

The application flow document is ready for design and implementation when:

- All three user roles have defined navigation and journeys.
- Customer booking and payment flows are represented.
- Staff pickup and return workflows are represented.
- Admin management workflows are represented.
- Booking states and transition rules are documented.
- Payment states and verification behavior are documented.
- Failure and recovery paths are included.
- P0 screens and prototype journeys are identified.
- Open business-policy decisions are visible.
- UX, frontend and backend teams can use the same flow as their implementation reference.

**End of Document — DriveNP Application Flow Document v1.0**rahul-chaudhary@rahul-chaudhary-Vostro-3520:/run/media/rahul-chaudhary/New Volume/Downloads/Indrive-nepal$ ls -l ~/.ssh/id_ed25519.pub
ls: cannot access '/home/rahul-chaudhary/.ssh/id_ed25519.pub': No such file or directory
rahul-chaudhary@rahul-chaudhary-Vostro-3520:/run/media/rahul-chaudhary/New Volume/Downloads/Indrive-nepal$ 



