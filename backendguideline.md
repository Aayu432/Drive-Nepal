=# DriveNP — Backend Engineering & Production Implementation Guidelines

**Document:** Backend Engineering Guidelines  
**Version:** 1.0  
**Date:** 30 December 2026  
**Status:** Engineering implementation baseline  
**Project:** DriveNP — AI-Powered and GPS-Based Vehicle Rental Management System  
**Related documents:**
- `DriveNP_PRD_v1.0.md`
- `DriveNP_TRD_v1.0.md`

---

# 1. Purpose

This document defines the backend engineering standards, implementation rules, architecture, security requirements, database practices, integration patterns, testing requirements, and production-readiness criteria for DriveNP.

Its purpose is to ensure that the backend is:

- Secure and resistant to common application vulnerabilities.
- Reliable under concurrent booking and payment requests.
- Maintainable as new modules and features are introduced.
- Consistent with the approved PRD and TRD.
- Suitable for deployment and real-world operational use.
- Testable, observable, and recoverable when failures occur.

This document is intended for backend developers, technical leads, reviewers, and AI coding assistants contributing to the DriveNP codebase.

## 1.1 Engineering principle

A backend feature is not complete merely because its endpoint returns a successful response.

Every feature must correctly implement:

1. Input validation.
2. Authentication.
3. Authorization.
4. Business rules.
5. Database consistency.
6. Error handling.
7. Logging and auditing where required.
8. Automated testing.
9. API documentation.
10. Operational failure handling.

The backend must remain the authoritative source for business rules and application state.

---

# 2. Product Scope and Backend Responsibilities

DriveNP is initially designed as a single-rental-operator, self-drive vehicle rental platform.

The backend supports three primary roles:

| Role | Responsibilities |
|---|---|
| Customer | Discover vehicles, request bookings, pay, manage bookings, view rental history, and submit reviews. |
| Staff | Manage day-to-day rental operations, bookings, vehicle handovers, returns, inspections, and maintenance. |
| Admin | Manage staff, vehicles, categories, pricing policies, bookings, payments, reports, and privileged settings. |

## 2.1 MVP backend modules

The following modules belong to the initial backend architecture:

| Module | Responsibility | Priority |
|---|---|---|
| Authentication | Registration, login, logout, sessions, password management | P0 |
| Users | Customer, Staff, and Admin profiles | P0 |
| Categories | Vehicle categories | P0 |
| Vehicles | Fleet information, images, and vehicle status | P0 |
| Availability | Date-range availability checks | P0 |
| Pricing | Rental quotes, deposits, and price snapshots | P0 |
| Bookings | Booking requests and lifecycle management | P0 |
| Payments | Payment attempts, eSewa integration, and verification | P0 |
| Rental Operations | Pickup, return, and rental records | P0 |
| Inspections | Vehicle condition and inspection photographs | P0 |
| Maintenance | Vehicle maintenance and availability blocks | P0 |
| Reviews | Customer ratings and reviews | P1 |
| Notifications | Email and in-app notifications | P1 |
| Reports | Booking and revenue reporting | P1 |
| Audit | Sensitive administrative activity history | P0 |
| GPS | Device integration, location history, and geofencing | P2 |
| AI | Recommendations, OCR, forecasting, chatbot, and risk analysis | P2 |

P0 represents essential functionality for the first working release. P1 represents useful operational improvements. P2 represents advanced functionality that must not compromise the core rental workflow.

## 2.2 Scope boundaries

The initial backend must not assume that DriveNP is a multi-vendor marketplace.

The first release supports one rental operator. However, the codebase should avoid unnecessary architectural decisions that would make future multi-company support impossible.

Do not introduce:

- Multi-tenant infrastructure without an approved requirement.
- Microservices for every business module.
- Distributed database transactions.
- AI dependencies in the booking or payment lifecycle.
- Unnecessary abstractions that make ordinary business logic difficult to understand.

The primary objective is a dependable rental management system.

---

# 3. Technology Stack

The backend must use the following baseline technologies.

| Area | Technology | Engineering requirement |
|---|---|---|
| Runtime | Node.js LTS | Use a supported LTS release. |
| Language | TypeScript | Enable strict type checking. |
| Framework | Express | Use a modular REST API architecture. |
| Database | MySQL 8.0/8.4 | Use InnoDB and relational constraints. |
| ORM | Prisma ORM 7 stable line | Pin compatible versions and use migrations. |
| Validation | Zod | Validate all untrusted request input. |
| Authentication | Secure sessions or short-lived access/refresh tokens | Implement revocation and secure cookie handling where applicable. |
| Password hashing | Argon2id | Never store plaintext passwords. |
| Logging | Pino | Structured application logs. |
| API documentation | OpenAPI 3.1 | Maintain documented request and response contracts. |
| Testing | Vitest or Jest | Unit and integration testing. |
| API testing | Supertest | Test Express endpoints. |
| E2E testing | Playwright | Test complete user workflows. |
| File storage | Private S3-compatible object storage | Store uploaded files outside MySQL. |
| Payments | eSewa | Use an isolated provider integration. |
| Background processing | Database-backed outbox and worker | Reliable asynchronous processing. |
| Code quality | ESLint and Prettier | Enforce consistent code quality. |

## 3.1 Version management

- Pin package versions.
- Commit the package manager lockfile.
- Use the same package manager across the team.
- Define supported Node.js versions in `.nvmrc` and `package.json`.
- Avoid adopting early-access database or ORM features for production.
- Upgrade dependencies deliberately, with tests.

Do not blindly install the newest version of every package.

Before upgrading Prisma, MySQL drivers, authentication libraries, or payment-related packages, verify compatibility with the project's current runtime and database.

---

# 4. Backend Architecture

## 4.1 Architecture style

DriveNP must use a **modular monolithic architecture**.

A single backend application contains separate business modules with clearly defined responsibilities.

This is preferable to microservices for the current project because it:

- Reduces deployment complexity.
- Makes database transactions easier to manage.
- Simplifies debugging.
- Avoids unnecessary network communication.
- Reduces infrastructure and maintenance requirements.
- Supports a small development team.

Modules must remain sufficiently independent so that a genuinely necessary service can be extracted later.

## 4.2 High-level architecture

```mermaid
flowchart TD
    CLIENT[Customer / Staff / Admin]
    FRONTEND[React + TypeScript]
    API[Express REST API]

    AUTH[Authentication & Users]
    VEH[Vehicles & Categories]
    AVAIL[Availability & Pricing]
    BOOK[Bookings]
    PAY[Payments]
    OPS[Rental Operations]
    INSPECT[Inspections & Maintenance]
    REPORT[Reports]
    NOTIFY[Notifications]
    AUDIT[Audit Logs]

    DB[(MySQL 8)]
    STORAGE[(Private Object Storage)]
    ESEWA[eSewa]
    WORKER[Background Worker]
    EMAIL[Email Provider]

    CLIENT --> FRONTEND
    FRONTEND --> API

    API --> AUTH
    API --> VEH
    API --> AVAIL
    API --> BOOK
    API --> PAY
    API --> OPS
    API --> INSPECT
    API --> REPORT
    API --> AUDIT

    AUTH --> DB
    VEH --> DB
    AVAIL --> DB
    BOOK --> DB
    PAY --> DB
    OPS --> DB
    INSPECT --> DB
    REPORT --> DB
    AUDIT --> DB
    NOTIFY --> DB

    VEH --> STORAGE
    INSPECT --> STORAGE

    PAY --> ESEWA
    WORKER --> DB
    WORKER --> EMAIL
```

## 4.3 Request execution flow

All HTTP requests must follow this general flow:

```text
Incoming HTTP Request
        |
        v
Express Application
        |
        v
Request ID / Logging
        |
        v
Security Middleware
        |
        v
Authentication Middleware
        |
        v
Authorization Middleware
        |
        v
Request Validation
        |
        v
Route
        |
        v
Controller
        |
        v
Service
        |
        v
Prisma / MySQL
        |
        v
Service Result
        |
        v
Controller Response
        |
        v
HTTP Response
```

Not every endpoint needs authentication. Public endpoints must still use input validation, rate limiting where appropriate, and consistent error handling.

## 4.4 Separation of responsibilities

### Route

Routes define:

- HTTP methods.
- URL paths.
- Middleware.
- Authentication requirements.
- Authorization requirements.
- Controller mappings.

Routes must not contain business logic.

### Controller

Controllers handle HTTP concerns:

- Read validated parameters.
- Read authenticated user context.
- Call the appropriate service.
- Return the correct status code and response.
- Pass unexpected errors to centralized error handling.

Controllers must not contain database queries or complex business rules.

### Service

Services own:

- Business logic.
- Business validation.
- Database operations.
- Transaction boundaries.
- State transitions.
- Integration orchestration.
- Application-level decisions.

A service should not depend on Express request or response objects.

### Database

Prisma handles database access.

Business services should use Prisma directly for ordinary database operations. Do not create unnecessary repository or DTO layers.

Introduce additional abstractions only when they solve a real problem, such as provider isolation, complex query reuse, or a clearly defined external integration.

---

# 5. Backend Project Structure

Recommended backend structure:

```text
apps/
└── api/
    ├── prisma/
    │   ├── schema.prisma
    │   ├── migrations/
    │   └── seed.ts
    │
    ├── src/
    │   ├── config/
    │   │   ├── env.ts
    │   │   ├── database.ts
    │   │   └── logger.ts
    │   │
    │   ├── constants/
    │   │   ├── roles.ts
    │   │   ├── booking-status.ts
    │   │   └── error-codes.ts
    │   │
    │   ├── middlewares/
    │   │   ├── authenticate.ts
    │   │   ├── authorize.ts
    │   │   ├── validate.ts
    │   │   ├── error-handler.ts
    │   │   ├── not-found.ts
    │   │   ├── rate-limit.ts
    │   │   └── request-id.ts
    │   │
    │   ├── modules/
    │   │   ├── auth/
    │   │   │   ├── auth.routes.ts
    │   │   │   ├── auth.controller.ts
    │   │   │   ├── auth.service.ts
    │   │   │   ├── auth.validation.ts
    │   │   │   └── auth.types.ts
    │   │   │
    │   │   ├── users/
    │   │   ├── categories/
    │   │   ├── vehicles/
    │   │   ├── availability/
    │   │   ├── pricing/
    │   │   ├── bookings/
    │   │   ├── payments/
    │   │   │   └── providers/
    │   │   │       └── esewa/
    │   │   ├── rental-operations/
    │   │   ├── inspections/
    │   │   ├── maintenance/
    │   │   ├── reviews/
    │   │   ├── notifications/
    │   │   ├── reports/
    │   │   ├── audit/
    │   │   └── gps/
    │   │
    │   ├── integrations/
    │   │   ├── storage/
    │   │   ├── email/
    │   │   └── payment/
    │   │
    │   ├── jobs/
    │   │   ├── expire-booking-holds.job.ts
    │   │   ├── reconcile-payments.job.ts
    │   │   └── process-outbox.job.ts
    │   │
    │   ├── lib/
    │   │   ├── prisma.ts
    │   │   ├── password.ts
    │   │   ├── token.ts
    │   │   └── date.ts
    │   │
    │   ├── utils/
    │   │   ├── api-response.ts
    │   │   ├── app-error.ts
    │   │   └── pagination.ts
    │   │
    │   ├── app.ts
    │   └── server.ts
    │
    ├── tests/
    │   ├── unit/
    │   ├── integration/
    │   ├── security/
    │   └── fixtures/
    │
    ├── .env.example
    └── package.json
```

## 5.1 Standard module structure

Each module should follow this simple structure:

```text
bookings/
├── bookings.routes.ts
├── bookings.controller.ts
├── bookings.service.ts
├── bookings.validation.ts
├── bookings.types.ts
└── bookings.test.ts
```

Do not create extra folders simply to make the project look enterprise-grade.

Code organization must improve readability, not increase unnecessary indirection.

## 5.2 Naming conventions

| Item | Convention | Example |
|---|---|---|
| Files | kebab-case | `booking.service.ts` |
| Variables | camelCase | `bookingId` |
| Functions | camelCase | `createBooking()` |
| Types | PascalCase | `BookingInput` |
| Enums | PascalCase | `BookingStatus` |
| Constants | UPPER_SNAKE_CASE | `MAX_UPLOAD_SIZE` |
| Database models | PascalCase | `Booking` |
| Database fields | camelCase in Prisma | `pickupAt` |
| API paths | kebab-case | `/vehicle-categories` |

Use descriptive names. Avoid unclear abbreviations.

---

# 6. Application Bootstrap and Configuration

## 6.1 Separate app and server

Use two separate entry points:

- `app.ts`: configure Express and export the application.
- `server.ts`: initialize the server and manage its lifecycle.

This separation makes automated API testing easier because tests can import the Express application without opening a network port.

## 6.2 Middleware order

Use a deliberate middleware order.

Recommended sequence:

1. Request ID.
2. Structured request logging.
3. Security headers.
4. CORS.
5. Body parsing with size limits.
6. Cookie parsing if cookie authentication is used.
7. Global rate limiting where appropriate.
8. API routes.
9. Not-found middleware.
10. Central error handler.

Authentication and authorization should be attached to the relevant protected route groups.

Do not globally require authentication for public vehicle discovery.

## 6.3 Environment configuration

All environment variables must be validated at startup.

Example `.env.example`:

```env
NODE_ENV=development
PORT=5000

DATABASE_URL="mysql://user:password@localhost:3306/drivenp"

APP_ORIGIN=http://localhost:5173
API_BASE_URL=http://localhost:5000

AUTH_ACCESS_SECRET=replace_with_secure_random_value
AUTH_REFRESH_SECRET=replace_with_secure_random_value

ACCESS_TOKEN_TTL=15m
REFRESH_TOKEN_TTL=7d

ESEWA_ENVIRONMENT=sandbox
ESEWA_MERCHANT_CODE=
ESEWA_SECRET_KEY=

STORAGE_ENDPOINT=
STORAGE_REGION=
STORAGE_BUCKET=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=

EMAIL_HOST=
EMAIL_PORT=
EMAIL_USER=
EMAIL_PASSWORD=
EMAIL_FROM=
```

These values are examples, not production credentials.

Rules:

- Never commit real `.env` files.
- Never expose server secrets through frontend environment variables.
- Never hardcode credentials in source code.
- Fail application startup when required configuration is missing.
- Keep separate credentials for development, staging, and production.
- Rotate compromised credentials immediately.

## 6.4 Database connection lifecycle

- Initialize Prisma once.
- Reuse the Prisma client.
- Do not create a new Prisma client for every request.
- Handle process shutdown gracefully.
- Disconnect database connections during shutdown.
- Avoid unlimited connection creation.
- Configure connection pooling according to the hosting environment.

---

# 7. API Engineering Standards

## 7.1 API versioning

All application APIs must use:

```text
/api/v1
```

Example:

```text
GET    /api/v1/vehicles
GET    /api/v1/vehicles/:vehicleId
POST   /api/v1/bookings
GET    /api/v1/bookings/:bookingId
POST   /api/v1/bookings/:bookingId/cancel
```

Do not introduce breaking changes to an existing public API without an explicit migration plan.

## 7.2 HTTP method conventions

| Method | Usage |
|---|---|
| GET | Retrieve data |
| POST | Create resources or execute explicit actions |
| PATCH | Partially update resources |
| PUT | Replace a resource when appropriate |
| DELETE | Delete or archive a resource where the business policy allows it |

Prefer explicit business action endpoints when a state transition has important rules.

For example:

```text
POST /api/v1/bookings/:bookingId/approve
POST /api/v1/bookings/:bookingId/reject
POST /api/v1/bookings/:bookingId/cancel
POST /api/v1/bookings/:bookingId/pickup
POST /api/v1/bookings/:bookingId/return
```

Do not expose unrestricted status updates such as:

```text
PATCH /api/v1/bookings/:bookingId
{
  "status": "CONFIRMED"
}
```

The backend must control booking state transitions.

## 7.3 HTTP status codes

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 202 | Request accepted for asynchronous processing |
| 204 | Successful request with no response body |
| 400 | Invalid request |
| 401 | Authentication required or invalid |
| 403 | Authenticated but not permitted |
| 404 | Resource not found |
| 409 | Business conflict or conflicting resource state |
| 422 | Semantically invalid input, where this convention is used |
| 429 | Rate limit exceeded |
| 500 | Unexpected server error |
| 502 | Invalid or unavailable upstream response |
| 503 | Service temporarily unavailable |

Choose a consistent validation-error convention and document it in OpenAPI.

## 7.4 Standard response format

Successful response:

```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "id": "booking-uuid",
    "status": "PENDING_APPROVAL"
  }
}
```

Error response:

```json
{
  "success": false,
  "message": "Vehicle is no longer available",
  "error": {
    "code": "VEHICLE_UNAVAILABLE",
    "details": null
  },
  "requestId": "request-id"
}
```

Do not expose stack traces, SQL statements, internal file paths, tokens, or secrets in production responses.

## 7.5 Pagination

Collection endpoints must support pagination.

Example:

```text
GET /api/v1/bookings?page=1&limit=20
```

Example response:

```json
{
  "success": true,
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 125,
    "totalPages": 7
  }
}
```

Rules:

- Set a reasonable default page size.
- Enforce a maximum page size.
- Validate page and limit values.
- Use stable sorting.
- Use cursor pagination for large datasets where appropriate.
- Do not load an unlimited number of records into memory.

## 7.6 API documentation

Maintain OpenAPI documentation for:

- Endpoint paths.
- HTTP methods.
- Authentication requirements.
- Role permissions.
- Request schemas.
- Response schemas.
- Error responses.
- Pagination.
- Idempotency behavior.
- Payment callback behavior.

Update documentation whenever an API contract changes.

---

# 8. Request Validation and Data Integrity

## 8.1 Validation principle

Every value received from the client must be treated as untrusted.

Validate:

- Request body.
- Route parameters.
- Query parameters.
- Uploaded files.
- External provider responses.
- Webhook payloads.
- GPS device messages.
- AI service responses.

Frontend validation is for usability. Backend validation is mandatory for security and correctness.

## 8.2 Zod validation

Use Zod schemas for request validation.

Example:

```ts
import { z } from "zod";

export const createBookingSchema = z.object({
  vehicleId: z.string().uuid(),

  pickupAt: z.string().datetime(),

  returnAt: z.string().datetime(),

}).strict().refine(
  (data) =>
    new Date(data.returnAt) > new Date(data.pickupAt),
  {
    message: "Return time must be after pickup time",
    path: ["returnAt"],
  }
);
```

Use strict schemas for sensitive write operations.

Do not silently accept arbitrary fields from the client.

## 8.3 Never trust client-controlled sensitive fields

The client must not control:

- User role.
- Account status.
- Booking status.
- Payment status.
- Payment verification result.
- Authoritative rental price.
- Deposit amount.
- Refund amount.
- Vehicle ownership.
- Audit information.
- Admin permissions.

These values must be determined by trusted backend logic.

## 8.4 Data normalization

Normalize relevant fields before storing them.

Examples:

- Trim unnecessary whitespace.
- Normalize email addresses consistently.
- Normalize phone numbers using a documented format.
- Validate registration numbers.
- Validate supported currency values.
- Normalize enum inputs through strict schemas.

Do not apply destructive normalization to personal names or other fields where formatting is meaningful.

---

# 9. Database Engineering Standards

## 9.1 Database rules

DriveNP uses MySQL 8 with InnoDB.

Required practices:

- Use foreign keys.
- Use appropriate unique constraints.
- Use indexes for actual query patterns.
- Use transactions for related writes.
- Preserve historical business records.
- Avoid deleting financial records.
- Store monetary values using decimal types.
- Use consistent timestamp handling.
- Use migrations for schema changes.

## 9.2 Money representation

Never use JavaScript floating-point arithmetic for authoritative financial calculations.

Avoid:

```ts
const total = dailyRate * rentalDays;
```

when `dailyRate` is represented as an ordinary floating-point number.

Use a decimal-safe approach, such as:

- Prisma Decimal.
- Decimal.js.
- Another properly maintained decimal arithmetic library.

Database columns should use suitable `DECIMAL` precision, such as:

```prisma
dailyRate     Decimal @db.Decimal(12, 2)
depositAmount Decimal @db.Decimal(12, 2)
totalAmount   Decimal @db.Decimal(12, 2)
```

Rules:

- Do not convert money into floating-point values during calculations.
- Store the currency explicitly where multi-currency support may be introduced.
- Use NPR for the initial release.
- Define rounding rules.
- Test calculations with fractional values and boundary cases.

## 9.3 Date and time standards

DriveNP operates in Nepal.

Use:

```text
Storage: UTC
Business display timezone: Asia/Kathmandu
API timestamps: ISO 8601 with timezone information
```

Do not store ambiguous local time strings.

The API must interpret pickup and return timestamps consistently.

Test:

- Dates around midnight in Nepal.
- Date-range boundaries.
- Daylight-saving assumptions in any future external region.
- Rental duration calculations.
- Invalid or reversed date ranges.

## 9.4 Database migrations

Use Prisma migrations.

Rules:

1. Update the Prisma schema.
2. Generate a migration.
3. Review the generated SQL.
4. Test the migration locally.
5. Test against a staging database.
6. Back up production before risky schema changes.
7. Deploy the migration using the approved deployment process.

Do not use `prisma db push` as the production schema deployment strategy.

Never casually edit an already-applied production migration.

## 9.5 Database indexes

Indexes must be based on query patterns.

Important examples include:

- Unique normalized user email.
- Unique vehicle registration number.
- Booking customer and creation date.
- Booking vehicle and rental interval lookup.
- Booking status and pickup time.
- Payment provider reference.
- Payment status and creation time.
- Maintenance vehicle and maintenance interval.
- Notification recipient and read status.

Verify important query plans with `EXPLAIN`.

Do not add indexes blindly. Excessive indexes increase write and storage costs.

## 9.6 Historical data

Do not delete historical financial or rental records simply because a user requests account removal.

Use an approved archival, anonymization, or retention policy.

For example, deleting a vehicle from public discovery must not destroy its previous booking history.

---

# 10. Authentication and Session Security

## 10.1 Authentication requirements

Authentication must support:

- Customer registration.
- Login.
- Logout.
- Session or refresh-token management.
- Password change.
- Password reset.
- Account status checks.
- Optional email verification.
- Admin account protection.

## 10.2 Password hashing

Use Argon2id.

Never:

- Store plaintext passwords.
- Encrypt passwords reversibly.
- Log passwords.
- Return password hashes through APIs.
- Send passwords in email.
- Reuse one hardcoded salt for every user.

Use library-supported secure parameter configuration and review its resource requirements.

## 10.3 Session strategy

Choose one documented browser authentication strategy.

For a browser-based application, secure server-managed sessions or short-lived access tokens with rotating refresh tokens are appropriate options.

If using cookies:

- Set `HttpOnly`.
- Set `Secure` in production.
- Set an appropriate `SameSite` policy.
- Protect state-changing requests against CSRF.
- Use an explicit cookie domain and path where required.
- Revoke sessions on logout and security-sensitive account changes.

If using access and refresh tokens:

- Keep access-token lifetime short.
- Rotate refresh tokens.
- Store refresh-token hashes or equivalent revocable session records.
- Detect refresh-token reuse.
- Revoke compromised token families.
- Never place long-lived credentials in local storage.

Do not implement a hybrid token strategy without a clear reason.

## 10.4 Login security

Implement:

- Login rate limiting.
- Password hashing.
- Generic authentication failure messages.
- Brute-force protection.
- Session invalidation where necessary.
- Monitoring for repeated suspicious attempts.

Do not reveal whether a particular email address exists through password-reset or login error messages.

## 10.5 Password reset

Password-reset tokens must:

- Be cryptographically random.
- Be stored as hashes.
- Expire after a short period.
- Be single-use.
- Be invalidated after successful use.
- Be delivered only through a verified channel.

Do not store raw reset tokens in logs or database records.

## 10.6 Administrative account security

Admin accounts have privileged access.

Implement:

- Strong authentication.
- Secure session handling.
- Additional verification or MFA where feasible.
- Strict role-change authorization.
- Audit logs for privileged actions.
- Session revocation after sensitive changes.

Do not allow public registration to create an Admin account.

---

# 11. Authorization and Access Control

## 11.1 Role-based access control

DriveNP uses:

```text
CUSTOMER
STAFF
ADMIN
```

The backend must enforce permissions on every protected endpoint.

Example permission overview:

| Operation | Customer | Staff | Admin |
|---|---:|---:|---:|
| Browse published vehicles | Yes | Yes | Yes |
| Manage own profile | Yes | Yes | Yes |
| Create booking | Yes | No | No |
| View own bookings | Yes | No | No |
| View operational bookings | No | Yes | Yes |
| Approve bookings | No | As permitted | Yes |
| Manage vehicle records | No | As permitted | Yes |
| Manage categories | No | No | Yes |
| Record pickup and return | No | Yes | Yes |
| Manage maintenance | No | Yes | Yes |
| View payment reconciliation | No | Limited | Yes |
| Manage staff accounts | No | No | Yes |
| Change system policies | No | No | Yes |
| View audit logs | No | Limited | Yes |

This table is a starting policy. The exact operational permissions must be implemented as explicit server-side rules.

## 11.2 Object-level authorization

Role checks alone are insufficient.

For example:

A Customer may have permission to view bookings, but only bookings belonging to that Customer.

Every resource access must verify:

1. The user is authenticated.
2. The user has permission for the operation.
3. The requested resource exists.
4. The resource belongs to the user or is within the user's authorized operational scope.

Example:

```ts
const booking = await prisma.booking.findFirst({
  where: {
    id: bookingId,
    customerId: authenticatedUser.id,
  },
});

if (!booking) {
  throw new AppError(
    404,
    "BOOKING_NOT_FOUND",
    "Booking not found"
  );
}
```

This is important protection against Broken Object Level Authorization (BOLA).

## 11.3 Prevent mass assignment

Never spread an entire request body into a sensitive database update.

Avoid:

```ts
await prisma.user.update({
  where: { id: userId },
  data: req.body,
});
```

Instead, select the permitted fields explicitly.

```ts
const updateData = {
  name: validatedData.name,
  phone: validatedData.phone,
};

await prisma.user.update({
  where: { id: userId },
  data: updateData,
});
```

Sensitive properties must be updated through dedicated business operations.

---

# 12. Booking Engineering

Booking correctness is one of the most critical parts of DriveNP.

A double-booked vehicle can cause financial loss, operational problems, and customer disputes.

## 12.1 Booking lifecycle

Use an explicit booking state machine.

The exact names must match the approved TRD and Prisma enum.

A representative lifecycle is:

```mermaid
stateDiagram-v2
    [*] --> PENDING_APPROVAL
    PENDING_APPROVAL --> REJECTED
    PENDING_APPROVAL --> CANCELLED
    PENDING_APPROVAL --> PENDING_PAYMENT
    PENDING_PAYMENT --> CONFIRMED
    PENDING_PAYMENT --> EXPIRED
    PENDING_PAYMENT --> CANCELLED
    CONFIRMED --> ACTIVE
    CONFIRMED --> CANCELLED
    ACTIVE --> COMPLETED
    ACTIVE --> OVERDUE
    OVERDUE --> COMPLETED
```

A booking must never move to an arbitrary state simply because a client submits a status value.

## 12.2 State transition rules

Create explicit transition functions.

Example:

```ts
const allowedTransitions = {
  PENDING_APPROVAL: [
    "REJECTED",
    "CANCELLED",
    "PENDING_PAYMENT",
  ],

  PENDING_PAYMENT: [
    "CONFIRMED",
    "EXPIRED",
    "CANCELLED",
  ],

  CONFIRMED: [
    "ACTIVE",
    "CANCELLED",
  ],

  ACTIVE: [
    "COMPLETED",
    "OVERDUE",
  ],

  OVERDUE: [
    "COMPLETED",
  ],
};
```

This is illustrative. The actual allowed transitions must follow the final business policy.

Each transition must define:

- Who can execute it.
- Preconditions.
- Required payment state.
- Required vehicle state.
- Required reason or evidence.
- Database changes.
- Audit event.
- Notification event.

## 12.3 Availability calculation

The backend must check the entire requested rental interval.

For two intervals, an overlap exists when:

```text
existingPickup < requestedReturn
AND
existingReturn > requestedPickup
```

This uses half-open intervals:

```text
[pickupAt, returnAt)
```

Adjacent bookings can therefore meet at a boundary without being considered overlapping, subject to the approved handover/grace-period policy.

The availability check must consider:

- Existing active bookings.
- Confirmed bookings.
- Unexpired temporary holds.
- Vehicle maintenance periods.
- Administrative vehicle blocks.
- Vehicle operational status.

Rejected, cancelled, completed, and expired bookings must not block availability unless a specific operational rule requires it.

## 12.4 Concurrency protection

A simple availability check followed by an insert is unsafe.

Two customers can request the same vehicle at almost the same time.

The backend must serialize conflicting operations using a database strategy that has been tested with the actual MySQL and Prisma versions.

Recommended approach:

1. Begin a database transaction.
2. Lock the relevant vehicle row using a tested row-locking strategy.
3. Recheck vehicle status.
4. Recheck overlapping bookings and active holds.
5. Recheck maintenance and vehicle blocks.
6. Calculate the authoritative quote.
7. Create the booking or temporary hold.
8. Commit the transaction.

The exact locking implementation must be verified against the deployed database isolation level.

Prisma does not make an unsafe check-then-insert operation safe automatically.

If raw SQL is required for a locking query, parameterize it and keep it inside the transaction.

## 12.5 Temporary booking holds

If the payment or approval workflow requires a temporary hold, define:

- Hold creation conditions.
- Expiration time.
- Expiration behavior.
- Whether the hold blocks availability.
- What happens when payment succeeds after expiry.
- What happens when payment verification is delayed.

An expired hold must not continue blocking a vehicle indefinitely.

A background worker must expire eligible holds.

## 12.6 Booking idempotency

Booking creation should support idempotency.

If a customer submits the same request twice because of a timeout or network retry, the backend should not accidentally create duplicate bookings.

Use a unique idempotency key scoped to the authenticated user and operation.

Persist:

- Key.
- User.
- Operation.
- Request fingerprint.
- Result reference.
- Expiration or retention metadata.

The same key with a different request payload must be rejected.

## 12.7 Booking status history

Every important state change must create a history record.

Store:

- Booking ID.
- Previous state.
- New state.
- Actor ID.
- Reason.
- Timestamp.
- Relevant metadata.

Do not overwrite history with only the latest status.

## 12.8 Booking policy must be explicit

Before production, the operator must approve:

- 24-hour rental billing versus calendar-day billing.
- Pickup and return grace period.
- Deposit amount.
- Full payment versus deposit payment.
- Cancellation deadlines.
- Refund policy.
- Late fee formula.
- Late fee cap.
- Minimum renter age.
- Licence requirements.
- Damage and dispute process.

The backend must not invent these rules.

---

# 13. Pricing and Financial Engineering

## 13.1 Server-authoritative pricing

The frontend may display an estimate, but the backend calculates the authoritative quote.

The client must never submit the final amount as a trusted value.

The backend calculates:

- Rental duration.
- Applicable rate.
- Rental subtotal.
- Deposit.
- Discount, if approved.
- Tax, if applicable.
- Additional fees.
- Total payable.

Only approved pricing rules may be used.

## 13.2 Quote snapshot

When a booking is created, preserve a snapshot of the pricing inputs and outputs.

Example:

```json
{
  "currency": "NPR",
  "rentalDays": 3,
  "dailyRate": "3500.00",
  "rentalSubtotal": "10500.00",
  "depositAmount": "5000.00",
  "discountAmount": "0.00",
  "additionalCharges": "0.00",
  "totalAmount": "15500.00"
}
```

The values are illustrative, not approved DriveNP prices.

Historical bookings must retain their original quoted prices even if the vehicle's current rate changes.

## 13.3 Financial records

Use separate records for:

- Payment attempts.
- Verified payments.
- Refunds.
- Additional charges.
- Deposits.
- Manual payments, if the operator permits them.

Never overwrite a successful payment record to represent a refund.

Refunds are separate financial operations with their own status and history.

## 13.4 Late fees

Late fees must be calculated from the approved policy.

The backend should preserve:

- Scheduled return time.
- Actual return time.
- Grace period.
- Applicable late-fee rate.
- Number of chargeable units.
- Calculated amount.
- Manual adjustment, if authorized.
- Adjustment reason.

A manual financial adjustment must be auditable.

---

# 14. eSewa Payment Integration

Payment handling is a critical security boundary.

A browser redirect or frontend success screen does not prove that a payment was completed.

## 14.1 Integration architecture

Use a dedicated provider adapter.

```text
payments/
├── payments.routes.ts
├── payments.controller.ts
├── payments.service.ts
├── payments.validation.ts
└── providers/
    └── esewa/
        ├── esewa.client.ts
        ├── esewa.service.ts
        ├── esewa.validation.ts
        ├── esewa.signature.ts
        └── esewa.types.ts
```

The core payment service must not contain provider-specific logic everywhere.

Keep eSewa request construction, response verification, signature logic, and provider-specific field mapping inside the adapter.

## 14.2 Payment lifecycle

```mermaid
sequenceDiagram
    participant C as Customer
    participant API as DriveNP API
    participant DB as MySQL
    participant E as eSewa

    C->>API: Request payment
    API->>DB: Create payment attempt
    API-->>C: Payment initiation details
    C->>E: Complete payment
    E-->>C: Return / redirect
    E->>API: Provider callback or verification event
    API->>API: Validate signature and transaction data
    API->>E: Server-side status verification
    E-->>API: Verified transaction status
    API->>DB: Update payment and booking atomically
    API-->>C: Authoritative payment status
```

The exact sequence depends on the merchant integration flow supported by the eSewa account.

## 14.3 Payment verification rules

Before marking a payment successful:

1. Validate the callback structure.
2. Validate its signature according to the official integration specification.
3. Verify the transaction through the required server-to-server process.
4. Match the merchant/product code.
5. Match the amount.
6. Match the provider transaction reference.
7. Match the DriveNP payment attempt and booking.
8. Confirm that the transaction has not already been processed.
9. Update payment and booking state transactionally.

Do not trust a client-submitted `success: true` value.

## 14.4 Payment idempotency

Provider callbacks may be delivered more than once.

The payment processing function must be idempotent.

Use unique constraints for relevant provider references and callback/event identifiers.

Repeated successful callbacks must not:

- Create duplicate successful payments.
- Confirm a booking twice.
- Trigger duplicate refunds.
- Generate duplicate financial records.

## 14.5 Payment reconciliation

Implement a scheduled reconciliation job.

It should identify payment attempts that remain pending beyond the expected period.

For each eligible attempt:

1. Query the provider using the supported verification flow.
2. Validate the provider response.
3. Compare transaction amount and reference.
4. Update the local payment state safely.
5. Record the reconciliation event.
6. Notify the customer when appropriate.

A payment must not remain indefinitely in an unknown state without monitoring.

## 14.6 Failure handling

Handle:

- Customer cancellation.
- Provider timeout.
- Network failure.
- Invalid signature.
- Amount mismatch.
- Duplicate callback.
- Delayed provider response.
- Provider unavailable.
- Successful provider payment but failed local update.

If the provider reports success but the database update fails, reconciliation must be able to recover the correct state.

## 14.7 External network calls and database transactions

Do not keep a database transaction open while waiting for a payment provider network request.

Use a sequence of short transactions:

1. Create a payment attempt.
2. Call the provider outside the database transaction.
3. Persist the initiation result.
4. Process verified payment events in a new transaction.

This avoids holding database locks during unpredictable network calls.

---

# 15. File Upload and Object Storage Security

DriveNP may store:

- Vehicle photographs.
- Pickup inspection photographs.
- Return inspection photographs.
- Driving licence documents, if the feature is enabled.
- Other approved operational evidence.

## 15.1 Storage architecture

Use private object storage.

Do not store uploaded image or document binary data directly in ordinary MySQL records.

Store metadata such as:

- Object key.
- Original filename, if required.
- MIME type.
- File size.
- Owner or associated resource.
- Upload timestamp.
- Visibility classification.
- Review status, where applicable.

## 15.2 Upload validation

Never trust the filename or MIME type sent by a browser.

Validate:

- Allowed file extensions.
- Actual file signature or magic bytes.
- Maximum file size.
- Allowed image dimensions where appropriate.
- Content type.
- Upload authorization.

Use generated object keys rather than trusting user-provided filenames.

## 15.3 Private document access

Driving licence images and inspection evidence must not be publicly accessible.

Use short-lived signed URLs after backend authorization.

Do not expose private object keys or permanent public links to unauthorized users.

## 15.4 Malware and unsafe content

Where available, scan uploaded files before making them available for operational use.

Do not allow arbitrary executable content.

Avoid SVG uploads unless there is a clear need and a safe sanitization strategy.

## 15.5 SSRF protection

Do not implement an unrestricted endpoint that downloads arbitrary URLs supplied by users.

If external URL fetching is required, restrict:

- Allowed hosts.
- Protocols.
- Redirect behavior.
- Resolved IP ranges.
- Request timeouts.
- Response sizes.

Block access to private, loopback, and cloud metadata addresses.

---

# 16. Background Jobs and Reliable Asynchronous Processing

DriveNP requires asynchronous work for:

- Booking hold expiration.
- Payment reconciliation.
- Email notifications.
- Return reminders.
- Maintenance reminders.
- Audit-related processing where appropriate.

## 16.1 Do not rely only on in-memory timers

An in-memory timer disappears when the server restarts.

Important business jobs must be recoverable from persistent records.

Use a database-backed outbox or a suitable persistent queue.

## 16.2 Transactional outbox pattern

When a business transaction needs to trigger an external action:

1. Update the business record.
2. Create an outbox event in the same database transaction.
3. Commit.
4. A worker reads pending events.
5. The worker processes the event.
6. The worker records success or retry status.

Example:

```text
Booking approved
      |
      v
Database transaction
      |
      +-- Update booking
      |
      +-- Insert booking-approved outbox event
      |
      v
Commit
      |
      v
Background worker
      |
      v
Send notification
      |
      v
Mark event processed
```

This prevents the common problem where the database update succeeds but the notification is permanently lost.

## 16.3 Retry policy

Retries must be:

- Bounded.
- Observable.
- Idempotent.
- Delayed with exponential backoff where appropriate.

Do not retry permanent failures indefinitely.

Store:

- Attempt count.
- Last attempt time.
- Next retry time.
- Error category.
- Final processing state.

Use a dead-letter or failed-event workflow for events that exceed retry limits.

## 16.4 Job isolation

A failure in email delivery must not invalidate a confirmed booking.

A failed reminder must not alter payment state.

External notification systems must never become the authority for booking or payment correctness.

---

# 17. Notification Engineering

## 17.1 Notification channels

Potential channels:

- In-app notifications.
- Email.
- SMS, if a provider and budget are approved.

The initial implementation should prioritize the channels that are actually configured and affordable.

## 17.2 Notification events

Examples:

- Account registration.
- Password reset.
- Booking request submitted.
- Booking approved.
- Booking rejected.
- Payment verified.
- Booking cancelled.
- Pickup reminder.
- Return reminder.
- Late-return alert.
- Maintenance reminder.

## 17.3 Notification rules

- Use background processing.
- Keep delivery status.
- Record provider errors.
- Prevent accidental duplicate sends.
- Avoid including sensitive documents in notification content.
- Do not expose private customer information through email subjects or logs.
- Make in-app application state authoritative.

---

# 18. Logging, Error Handling, and Auditing

## 18.1 Centralized error handling

Use a consistent application error class.

Example:

```ts
export class AppError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string,
    public details?: unknown
  ) {
    super(message);

    this.name = "AppError";
  }
}
```

Use a centralized Express error handler.

Expected business errors should produce safe, documented responses.

Unexpected errors should be logged with a request ID and return a generic server error.

## 18.2 Logging standards

Use structured logging.

Recommended fields:

- Timestamp.
- Log level.
- Request ID.
- Route.
- HTTP method.
- Response status.
- Duration.
- Actor ID, where appropriate.
- Business resource ID, where appropriate.
- Error code.

Never log:

- Passwords.
- Access tokens.
- Refresh tokens.
- Reset tokens.
- Full payment secrets.
- Full driving licence contents.
- Private identity documents.
- Sensitive session cookies.

## 18.3 Audit logs

Audit logs are required for sensitive business operations.

Examples:

- Admin creates or changes a staff account.
- Admin changes pricing policies.
- Staff approves or rejects a booking.
- Staff records pickup or return.
- Staff modifies inspection information.
- Admin changes payment-related settings.
- Admin performs a manual financial adjustment.
- Staff accesses or reviews a sensitive document.

Audit entries should include:

```text
actorId
action
resourceType
resourceId
timestamp
requestId
reason
safe metadata
```

Audit logs must not be editable by ordinary application users.

Do not put unnecessary sensitive data in audit metadata.

---

# 19. Security Engineering Standards

Security must be part of implementation, not a final-stage checklist.

## 19.1 OWASP-aligned security

Use the OWASP Web Application Security and API Security guidance as engineering references.

Pay particular attention to:

- Broken Object Level Authorization.
- Broken Authentication.
- Broken Object Property Level Authorization.
- Broken Function Level Authorization.
- Unrestricted Resource Consumption.
- Server-Side Request Forgery.
- Security Misconfiguration.
- Injection.
- Insecure Design.
- Vulnerable and outdated components.

## 19.2 Transport security

- Enforce HTTPS in production.
- Use secure cookies.
- Use appropriate security headers.
- Disable unnecessary server information disclosure.
- Protect secrets in transit and at rest.
- Restrict direct database access.

## 19.3 CORS

Use an explicit origin allowlist.

Do not use unrestricted wildcard origins with credentialed browser requests.

Configure allowed methods and headers deliberately.

## 19.4 CSRF

If cookie-based authentication is used, protect state-changing requests against CSRF.

Use an appropriate CSRF token strategy and SameSite cookie configuration.

CORS alone is not a complete CSRF defense.

## 19.5 Rate limiting

Apply suitable rate limits to:

- Login.
- Registration.
- Password reset.
- Email verification.
- Booking creation.
- Payment initiation.
- Upload endpoints.
- Public search endpoints where resource abuse is possible.

Use different limits for different operations.

Avoid a single arbitrary global limit that blocks normal users.

## 19.6 SQL injection

- Use Prisma's parameterized operations.
- Avoid unsafe raw SQL.
- Never concatenate user input into SQL strings.
- Review any raw query carefully.
- Restrict database privileges.

## 19.7 Secrets management

- Keep secrets outside Git.
- Use environment or secret-manager configuration.
- Separate environment credentials.
- Rotate exposed credentials.
- Avoid embedding credentials in Docker images or frontend bundles.

## 19.8 Dependency security

- Keep dependencies maintained.
- Review security advisories.
- Run dependency audits in CI.
- Remove unused packages.
- Pin production dependencies.
- Review new packages before adoption.

## 19.9 Privacy

Driving licence documents, payment information, and GPS location can be sensitive.

Before collecting such information:

1. Define why it is required.
2. Collect only what is necessary.
3. Restrict access.
4. Define retention periods.
5. Define deletion or anonymization processes.
6. Protect stored information.
7. Document the applicable consent and privacy requirements.

Review applicable Nepalese privacy obligations before processing real customer data.

---

# 20. GPS and AI Integration Boundaries

GPS and AI are future or separately scoped capabilities. They must not compromise the core rental platform.

## 20.1 GPS integration

A map library displays location data. It does not generate live vehicle coordinates.

Real GPS tracking requires:

- Physical tracking hardware.
- Device identification.
- A communication protocol.
- Provider or device credentials.
- Authenticated ingestion.
- Timestamp validation.
- Location storage.
- Stale-data detection.
- Access control.
- Retention rules.

GPS points must not be presented as live when they are stale.

For an academic demonstration, simulated GPS data may be used only when it is clearly labelled as simulated.

## 20.2 GPS ingestion security

Validate:

- Device identity.
- Message authentication.
- Coordinates.
- Timestamp.
- Sequence or replay information where supported.
- Rate and payload limits.

Do not allow an unauthenticated browser to submit arbitrary device location updates.

## 20.3 AI integration

AI functionality may include:

- Vehicle recommendations.
- English/Nepali chatbot.
- Licence OCR.
- Demand forecasting.
- Fraud or risk alerts.
- Dynamic pricing support.

AI must not become the authority for:

- Payment verification.
- Booking confirmation.
- User authorization.
- Licence authenticity.
- Refund decisions.
- Final financial calculations.

## 20.4 AI output validation

Treat AI output as untrusted external input.

Validate the structure and allowed values.

Use deterministic backend rules to decide whether an AI suggestion may be displayed or acted upon.

OCR extracts text; it does not prove that a licence is genuine.

Human review must remain available for uncertain identity or document checks.

## 20.5 Service isolation

If a separate Python FastAPI AI service is introduced:

- Keep it outside the core booking transaction.
- Use authenticated service-to-service communication.
- Apply timeouts.
- Apply request-size limits.
- Validate returned data.
- Provide a fallback when unavailable.
- Monitor latency and errors.

The booking, payment, and return workflows must continue operating if AI is unavailable.

---

# 21. Reporting and Financial Consistency

Reports must be based on authoritative records.

Examples:

- Total bookings.
- Confirmed bookings.
- Cancelled bookings.
- Active rentals.
- Completed rentals.
- Vehicle utilization.
- Revenue by period.
- Payment status.
- Outstanding payments.
- Refund totals.
- Maintenance history.

## 21.1 Revenue rules

Define what the business means by revenue.

Do not automatically treat:

- Booking value.
- Deposit collected.
- Successful payment.
- Refund.
- Additional fee.
- Net revenue.

as the same metric.

Reports must document their calculation rules.

## 21.2 Consistency

Financial reports should be reconcilable against payment and refund records.

Use decimal-safe arithmetic.

Avoid deriving financial truth from frontend totals or loosely related booking status fields.

## 21.3 Performance

Use appropriate aggregation queries.

For larger datasets, consider indexed reporting queries or scheduled summaries.

Do not introduce a separate analytics database before the application has a demonstrated need.

---

# 22. Testing Strategy

Testing must cover business correctness, authorization, concurrency, integrations, and operational behavior.

## 22.1 Unit tests

Test isolated business functions:

- Rental duration.
- Pricing calculations.
- Deposit calculations.
- Late fee calculations.
- Booking state transitions.
- Date overlap logic.
- Availability rules.
- Permission policies.
- Payment status mapping.
- Refund rules.

## 22.2 Integration tests

Test the actual Express, Prisma, and MySQL behavior.

Important cases:

- Customer registration.
- Login and logout.
- Role enforcement.
- Vehicle creation and update.
- Vehicle discovery.
- Availability search.
- Booking creation.
- Booking approval and rejection.
- Booking cancellation.
- Temporary hold expiry.
- Payment attempt creation.
- Payment verification.
- Duplicate payment callback.
- Pickup and return.
- Inspection creation.
- Maintenance blocks.
- Review eligibility.
- Report calculations.

## 22.3 Concurrency tests

A dedicated concurrency test is mandatory.

Scenario:

1. Two customers request the same vehicle.
2. Their requested rental periods overlap.
3. Requests execute at nearly the same time.
4. Both attempt booking creation.
5. Only the permitted reservation should succeed.
6. The database must not contain conflicting active reservations.

Also test:

- A hold expiring while a new request arrives.
- Payment arriving near hold expiration.
- Maintenance being created during a booking request.
- Repeated requests using the same idempotency key.

Run these tests against the same database engine and isolation configuration used in deployment.

## 22.4 Security tests

Test that:

- Customer cannot access Admin APIs.
- Customer cannot access another Customer's booking.
- Customer cannot access another Customer's documents.
- Staff cannot create Admin accounts.
- Client cannot change payment state.
- Client cannot change booking state.
- Client cannot change authoritative pricing.
- Invalid payment callbacks are rejected.
- Duplicate callbacks do not duplicate payments.
- Unauthorized file access is denied.
- Oversized or invalid uploads are rejected.
- Rate limits work.
- Sensitive values are not exposed in responses or logs.

## 22.5 End-to-end tests

The primary E2E workflow:

```text
Customer Registration
        |
        v
Customer Login
        |
        v
Browse Vehicles
        |
        v
Check Availability
        |
        v
Receive Server Quote
        |
        v
Create Booking Request
        |
        v
Admin Approval
        |
        v
Customer Payment
        |
        v
Server Payment Verification
        |
        v
Booking Confirmation
        |
        v
Staff Pickup
        |
        v
Staff Return
        |
        v
Booking Completion
        |
        v
Customer Review
```

The workflow must be tested in a deployed staging environment before release.

## 22.6 Test data

Use isolated test databases and controlled fixtures.

Never use real customer passwords, payment credentials, or identity documents in test fixtures.

---

# 23. Performance and Scalability

The initial target is a reliable single-operator application, not an unnecessarily distributed platform.

## 23.1 Query performance

- Select only required columns.
- Avoid unnecessary nested Prisma includes.
- Avoid N+1 query patterns.
- Paginate collection endpoints.
- Index frequently queried fields.
- Review slow queries.
- Use `EXPLAIN` for important queries.

## 23.2 Connection management

- Reuse Prisma connections.
- Configure pool limits.
- Monitor connection exhaustion.
- Avoid opening excessive concurrent transactions.
- Keep transactions short.

## 23.3 Caching

Use caching only where it provides measurable benefit.

Potential candidates:

- Public category lists.
- Published vehicle details.
- Static configuration.
- Non-sensitive reference data.

Do not use stale cache data as the authority for booking availability or payment status.

## 23.4 Resource limits

Set limits for:

- Request body size.
- File upload size.
- Pagination size.
- Search complexity.
- External API timeouts.
- Concurrent background jobs.

Unbounded resource usage can become a security and reliability problem.

## 23.5 Scaling path

If traffic grows:

1. Measure actual bottlenecks.
2. Optimize slow queries.
3. Tune database connections.
4. Add appropriate caching.
5. Scale API instances.
6. Separate worker processes.
7. Extract independently scalable services only when justified.

Do not start with microservices without a demonstrated need.

---

# 24. Deployment and DevOps Standards

## 24.1 Environments

Maintain separate environments:

| Environment | Purpose |
|---|---|
| Development | Local implementation and debugging |
| Staging | Integration, acceptance, and release testing |
| Production | Real users and operational data |

Never use production secrets in development.

## 24.2 Production deployment

A production deployment should include:

- Secure HTTPS.
- Managed or securely configured MySQL.
- Private database networking.
- Object storage.
- Background worker.
- Environment-specific secrets.
- Health checks.
- Logs and monitoring.
- Database backups.
- Restore documentation.

## 24.3 CI pipeline

Recommended CI sequence:

```text
Pull Request
    |
    v
Install Dependencies
    |
    v
Lint
    |
    v
Type Check
    |
    v
Unit Tests
    |
    v
Integration Tests
    |
    v
Build
    |
    v
Dependency / Security Checks
    |
    v
Review
    |
    v
Merge
```

Do not deploy code that fails required checks.

## 24.4 Database deployment

Before a production migration:

1. Review the migration.
2. Check compatibility with the current application version.
3. Back up the database when appropriate.
4. Test the migration in staging.
5. Confirm rollback or forward-fix strategy.
6. Apply the migration.
7. Verify application health.

For destructive schema changes, prefer an expand-and-contract migration strategy.

## 24.5 Rollback

Application rollback must not assume that database schema changes can always be reversed.

For risky schema changes:

- Preserve backward compatibility during rollout.
- Avoid immediate destructive column removal.
- Maintain a tested recovery strategy.
- Document the deployment and rollback sequence.

---

# 25. Observability and Operational Readiness

A production backend must be observable.

## 25.1 Health checks

Provide endpoints such as:

```text
GET /health
GET /ready
```

The health endpoint reports process health.

The readiness endpoint verifies that required dependencies are available for serving requests.

Do not expose secrets or detailed internal infrastructure information through public health responses.

## 25.2 Metrics

Monitor:

- Request count.
- Request latency.
- Error rate.
- Database connection usage.
- Slow queries.
- Booking creation failures.
- Payment verification failures.
- Pending payment attempts.
- Expired booking holds.
- Failed background jobs.
- Notification delivery failures.
- Storage errors.

## 25.3 Alerts

Create alerts for:

- Repeated payment verification failures.
- Abnormal booking conflict rates.
- Database connectivity problems.
- High API error rates.
- Background worker failure.
- Backup failure.
- Storage outage.
- Unusual authentication activity.

## 25.4 Recovery

Document how to:

- Restore a database backup.
- Rotate a compromised secret.
- Disable a failing external integration.
- Reconcile pending payments.
- Recover failed outbox events.
- Investigate a booking dispute.
- Investigate unauthorized access.

A system is not production-ready if only its normal successful path is documented.

---

# 26. Code Quality Rules

## 26.1 General rules

- Use TypeScript strict mode.
- Avoid `any`.
- Prefer inferred types from Zod schemas where practical.
- Keep functions focused.
- Keep controllers thin.
- Keep business rules inside services.
- Avoid deeply nested conditional logic.
- Use meaningful variable names.
- Handle rejected promises.
- Avoid silent catch blocks.
- Keep modules cohesive.
- Add comments for non-obvious business decisions, not obvious syntax.

## 26.2 Type safety

Avoid:

```ts
const user: any = req.user;
```

Use explicit request context types.

Validate external data before treating it as trusted internal data.

## 26.3 Error handling

Avoid:

```ts
try {
  // operation
} catch (error) {
  console.log(error);
}
```

This hides failures and prevents correct HTTP error handling.

Expected errors should be represented by controlled application errors.

Unexpected errors should be passed to the centralized error handler.

## 26.4 Avoid unnecessary abstractions

Do not introduce:

- Repository folders for every model without a concrete need.
- DTO folders duplicating Zod schemas.
- Generic base controllers.
- Complex factory systems.
- Multiple service layers that merely forward calls.
- Unnecessary microservices.
- Overengineered event systems.

Prefer simple, testable functions and clear module boundaries.

---

# 27. Implementation Examples

The following examples illustrate the intended style. They are patterns, not complete production modules.

## 27.1 Route example

```ts
import { Router } from "express";

import { authenticate } from "../../middlewares/authenticate";
import { authorize } from "../../middlewares/authorize";
import { validate } from "../../middlewares/validate";

import * as bookingController from "./bookings.controller";

import {
  createBookingSchema,
} from "./bookings.validation";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("CUSTOMER"),
  validate(createBookingSchema),
  bookingController.createBooking
);

export default router;
```

## 27.2 Controller example

```ts
import type {
  Request,
  Response,
  NextFunction,
} from "express";

import * as bookingService from "./bookings.service";

export const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await bookingService.createBooking({
      customerId: req.user.id,
      input: req.validated.body,
    });

    return res.status(201).json({
      success: true,
      message: "Booking request created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
```

## 27.3 Service example

```ts
type CreateBookingInput = {
  vehicleId: string;
  pickupAt: Date;
  returnAt: Date;
};

type CreateBookingParams = {
  customerId: string;
  input: CreateBookingInput;
};

export const createBooking = async ({
  customerId,
  input,
}: CreateBookingParams) => {
  // Validate the business rules.
  // Lock the vehicle or use another tested
  // concurrency-control strategy.
  // Recheck availability.
  // Calculate the authoritative quote.
  // Create the booking and history record.
  // Commit the transaction.

  // Return a safe application result.
};
```

The service must not trust any price or role sent by the browser.

## 27.4 Booking transition example

```ts
type BookingState =
  | "PENDING_APPROVAL"
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "ACTIVE"
  | "OVERDUE"
  | "COMPLETED"
  | "REJECTED"
  | "CANCELLED"
  | "EXPIRED";

export const canTransition = (
  current: BookingState,
  next: BookingState
): boolean => {
  const transitions: Record<
    BookingState,
    BookingState[]
  > = {
    PENDING_APPROVAL: [
      "PENDING_PAYMENT",
      "REJECTED",
      "CANCELLED",
    ],

    PENDING_PAYMENT: [
      "CONFIRMED",
      "EXPIRED",
      "CANCELLED",
    ],

    CONFIRMED: [
      "ACTIVE",
      "CANCELLED",
    ],

    ACTIVE: [
      "OVERDUE",
      "COMPLETED",
    ],

    OVERDUE: [
      "COMPLETED",
    ],

    COMPLETED: [],
    REJECTED: [],
    CANCELLED: [],
    EXPIRED: [],
  };

  return transitions[current].includes(next);
};
```

The final transition rules must be approved against the DriveNP business workflow.

---

# 28. AI Coding Assistant Rules

AI coding assistants may be used to implement DriveNP, but generated code must follow this document.

## 28.1 Before generating code

The assistant must inspect:

- Existing folder structure.
- Current Prisma schema.
- Existing middleware.
- Authentication implementation.
- API response conventions.
- Existing module patterns.
- Related PRD and TRD requirements.

It must not invent a new architecture when the repository already has an approved pattern.

## 28.2 During implementation

The assistant must:

1. Follow the existing architecture.
2. Keep route, controller, and service responsibilities separate.
3. Validate inputs with Zod.
4. Enforce role and object-level authorization.
5. Use Prisma safely.
6. Use transactions where required.
7. Handle errors centrally.
8. Avoid exposing secrets.
9. Add tests for business rules.
10. Update API documentation.

## 28.3 Prohibited AI-generated shortcuts

Do not accept code that:

- Trusts frontend prices.
- Trusts frontend roles.
- Directly marks payments successful from redirects.
- Uses unsafe booking availability checks.
- Omits object-level authorization.
- Stores passwords in plaintext.
- Logs tokens or personal documents.
- Uses arbitrary request-body spreading for database updates.
- Uses floating-point financial calculations.
- Ignores transaction failures.
- Creates fake success responses for external integrations.
- Uses simulated GPS data while labelling it live.
- Claims a feature is complete without testing.

## 28.4 Code review requirement

AI-generated code must be reviewed and tested like code written by a human developer.

A generated implementation is not automatically secure or production-ready.

---

# 29. Definition of Done

A backend feature is complete only when all applicable requirements below are satisfied.

## 29.1 Functional

- [ ] Requirement matches the approved PRD/TRD.
- [ ] Business rules are implemented.
- [ ] Invalid state transitions are rejected.
- [ ] Expected failure cases are handled.
- [ ] Data is persisted correctly.

## 29.2 Security

- [ ] Authentication is enforced where required.
- [ ] Authorization is enforced.
- [ ] Object ownership is checked.
- [ ] Input is validated.
- [ ] Sensitive fields cannot be mass-assigned.
- [ ] Secrets are not exposed.
- [ ] Sensitive information is not logged.

## 29.3 Database

- [ ] Correct transaction boundaries exist.
- [ ] Constraints and indexes are appropriate.
- [ ] Migrations are committed.
- [ ] Historical records are preserved.
- [ ] Concurrency risks are tested.

## 29.4 Quality

- [ ] TypeScript checks pass.
- [ ] Lint checks pass.
- [ ] Unit tests pass.
- [ ] Integration tests pass where required.
- [ ] API documentation is updated.
- [ ] Error responses follow the API contract.

## 29.5 Operational

- [ ] Logs are useful.
- [ ] Important operations are audited.
- [ ] Background processing is recoverable.
- [ ] External failures are handled.
- [ ] Monitoring requirements are considered.

---

# 30. Production Readiness Checklist

The following checklist is the minimum release gate for the DriveNP backend.

## Architecture and code

- [ ] Modular monolith implemented.
- [ ] Module responsibilities are clear.
- [ ] Route → controller → service → database flow followed.
- [ ] Configuration validated at startup.
- [ ] TypeScript strict checks enabled.
- [ ] Dependencies pinned.

## Authentication and authorization

- [ ] Secure password hashing.
- [ ] Session/token lifecycle implemented.
- [ ] Logout and revocation work.
- [ ] Password reset is secure.
- [ ] Role-based access is enforced.
- [ ] Object-level authorization is tested.
- [ ] Admin operations are protected.

## Database

- [ ] MySQL uses InnoDB.
- [ ] Migrations are committed.
- [ ] Foreign keys and unique constraints exist.
- [ ] Money uses decimal types.
- [ ] UTC timestamp policy is implemented.
- [ ] Important queries are indexed.
- [ ] Backup and restore have been tested.

## Booking

- [ ] Availability rules are implemented.
- [ ] Booking lifecycle is explicit.
- [ ] Concurrent booking tests pass.
- [ ] Temporary holds expire.
- [ ] Idempotency is implemented.
- [ ] Booking history is preserved.
- [ ] Price snapshots are immutable.

## Payment

- [ ] eSewa sandbox integration works.
- [ ] Signature verification is implemented.
- [ ] Server-side transaction verification works.
- [ ] Amount and reference matching are enforced.
- [ ] Duplicate callbacks are safe.
- [ ] Payment reconciliation is implemented.
- [ ] Refunds are represented separately.

## Files and privacy

- [ ] Upload validation exists.
- [ ] Private documents use private storage.
- [ ] Signed URL access is authorized.
- [ ] Retention policy is documented.
- [ ] Sensitive data is not exposed.

## Background jobs

- [ ] Booking expiry job works.
- [ ] Payment reconciliation job works.
- [ ] Notification events are persistent.
- [ ] Retries are bounded.
- [ ] Failed events can be investigated.

## Testing and operations

- [ ] Unit tests pass.
- [ ] Integration tests pass.
- [ ] E2E core workflow passes.
- [ ] Security tests pass.
- [ ] Health/readiness endpoints work.
- [ ] Logs and monitoring are configured.
- [ ] Production secrets are configured securely.
- [ ] Staging deployment is verified.
- [ ] Rollback and recovery procedures are documented.

---

# 31. Recommended Backend Implementation Sequence

Build the backend in a sequence that creates a working product early.

| Phase | Implementation | Exit condition |
|---|---|---|
| 1 | Project setup, Express, TypeScript, Prisma, MySQL, configuration | API starts and connects safely to the database. |
| 2 | Common middleware, validation, error handling, logging | Standard API behavior is established. |
| 3 | Authentication and users | Customer, Staff, and Admin access works securely. |
| 4 | Categories and vehicles | Admin can manage fleet records and customers can discover published vehicles. |
| 5 | Availability and pricing | Server returns correct availability and authoritative quotes. |
| 6 | Booking lifecycle | Booking requests, approval, cancellation, and expiry work. |
| 7 | Concurrency protection | Simultaneous conflicting booking tests pass. |
| 8 | eSewa payment | Sandbox payment verification and reconciliation work. |
| 9 | Rental operations | Pickup, return, and inspection records work. |
| 10 | Maintenance | Maintenance blocks prevent unavailable vehicles from being booked. |
| 11 | Notifications and reports | Operational notifications and report calculations work. |
| 12 | Security and production hardening | Security, deployment, backup, monitoring, and recovery gates pass. |
| 13 | Optional GPS/AI | One clearly scoped advanced feature is implemented and tested. |

**Important:** Do not postpone booking concurrency and payment verification until the end. These are architectural requirements that should be designed and tested as their modules are implemented.

---

# 32. Decisions That Require Business Approval

The engineering team must not invent business policies.

The following decisions must be confirmed by the project owner or rental operator:

| Decision | Why it matters |
|---|---|
| Single operator or multi-vendor marketplace | Changes data ownership, authorization, and tenant architecture. |
| Self-drive or chauffeur-driven | Changes vehicle and driver availability models. |
| 24-hour or calendar-day billing | Changes pricing and rental duration. |
| Booking approval before payment or payment before approval | Changes booking and payment state transitions. |
| Full payment or deposit | Changes payment and refund logic. |
| Cancellation and refund rules | Changes financial operations. |
| Late fee formula and cap | Changes return and financial calculations. |
| Minimum age and licence eligibility | Changes customer verification. |
| Cash/manual payment support | Changes reconciliation and audit workflows. |
| Licence document retention | Changes privacy and storage requirements. |
| GPS hardware/provider | Determines whether real tracking can be implemented. |
| Required AI feature | Determines whether additional infrastructure is necessary. |

Record approved decisions in the PRD and update the TRD and backend implementation accordingly.

---

# 33. Official Technical References

Use official documentation as the primary source when implementing libraries and external integrations.

## Node.js and TypeScript

- Node.js: https://nodejs.org/docs/
- TypeScript: https://www.typescriptlang.org/docs/
- Express: https://expressjs.com/

## Prisma and MySQL

- Prisma documentation: https://www.prisma.io/docs
- Prisma ORM: https://www.prisma.io/orm
- MySQL documentation: https://dev.mysql.com/doc/

## Validation and testing

- Zod: https://zod.dev/
- Vitest: https://vitest.dev/
- Jest: https://jestjs.io/
- Supertest: https://github.com/ladjs/supertest
- Playwright: https://playwright.dev/

## Security

- OWASP Top 10: https://owasp.org/www-project-top-ten/
- OWASP API Security Top 10: https://owasp.org/API-Security/
- OWASP Cheat Sheet Series: https://cheatsheetseries.owasp.org/
- OWASP ASVS: https://owasp.org/www-project-application-security-verification-standard/

## Payments

- eSewa Developer Documentation: https://developer.esewa.com.np/

Always verify the current merchant integration documentation, supported payment flow, signature format, callback behavior, and verification endpoint before implementing production payment processing.

Do not copy old payment examples without checking that they match the merchant integration actually enabled for DriveNP.

---

# 34. Final Engineering Standard

DriveNP must prioritize correctness and security over the speed of generating code.

The most important backend responsibilities are:

1. Protect customer and administrative accounts.
2. Enforce role and object-level authorization.
3. Prevent overlapping vehicle reservations.
4. Calculate prices on the server.
5. Verify eSewa payments independently.
6. Preserve booking and financial history.
7. Handle failures without losing important business events.
8. Protect identity documents and location data.
9. Provide reliable rental pickup and return operations.
10. Make the system testable, observable, and recoverable.

The backend should remain a straightforward modular monolith until real usage demonstrates the need for additional architectural complexity.

**Production readiness is demonstrated through tested business rules, secure access control, reliable transactions, verified integrations, operational monitoring, and recovery procedures—not merely successful deployment.**

---

**End of document**

**File name:** `DriveNP_Backend_Engineering_Guidelines_v1.0.md`  
**Version:** 1.0  
**Related baseline:** DriveNP PRD v1.0 and TRD v1.0