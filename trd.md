# DriveNP — Technical Requirements Document (TRD)

**Version:** 1.0  
**Date:** 30 December 2026  
**Status:** Engineering baseline derived from DriveNP PRD v1.0  
**Product:** DriveNP — AI-Powered and GPS-Based Vehicle Rental Management System  
**Architecture style:** Modular monolith with REST API  
**Primary stack:** React + TypeScript, Node.js + Express + TypeScript, MySQL 8, Prisma ORM 7  
**Deployment target:** Responsive web application

---

# 1. Purpose and relationship to the PRD

This Technical Requirements Document translates the DriveNP Product Requirements Document (PRD v1.0) into an implementation-level engineering specification.

The PRD defines what the product must do and why. This TRD defines:

- System architecture and module boundaries.
- Runtime components and their responsibilities.
- Database entities, relationships, constraints and indexes.
- API routes, request/response contracts, errors and authorization.
- Backend and frontend project structure.
- Booking concurrency and payment processing.
- Authentication, authorization, privacy and security standards.
- File storage, notifications, background jobs and integrations.
- Testing, deployment, observability and development workflow.

The TRD preserves the PRD's MVP boundary: a single rental operator, self-drive rentals, Customer/Staff/Admin roles, vehicle discovery, booking, eSewa payment, rental operations, maintenance and basic reporting. GPS and AI remain optional later modules unless an academic requirement explicitly promotes one into the MVP.

**Implementation rule:** if a requirement in this TRD conflicts with an approved business policy, update the PRD and TRD together. Do not silently implement a different business rule.

# 2. Technical decisions and assumptions

## 2.1 Architecture decisions

| Area | Decision | Reason |
|---|---|---|
| Frontend | React + TypeScript | Component-based responsive web UI and type safety |
| Frontend build | Vite | Simple SPA build and local development |
| Routing | React Router | Customer and protected admin routes |
| Server state | TanStack Query | API caching, invalidation and request lifecycle |
| Forms | React Hook Form + Zod | Consistent client validation; server still validates independently |
| Styling | Tailwind CSS + one component system | Consistent responsive design |
| Backend | Node.js LTS + Express + TypeScript | Matches PRD and supports REST API |
| API style | REST `/api/v1` | Straightforward contracts and testing |
| Database | MySQL 8.0/8.4, InnoDB | Relational data and transaction support |
| ORM | Prisma ORM 7 stable line | Typed database access and migrations; avoid Prisma 8 MySQL early-access dependency for this baseline |
| Authentication | Secure cookie-based session or access/refresh token design | Browser security and revocation |
| Password hashing | Argon2id | Modern password hashing |
| File storage | S3-compatible object storage or managed private storage | Avoid database blobs and local ephemeral disk |
| Payment | eSewa adapter, sandbox first | Nepal-focused payment flow |
| Maps | Leaflet + selected tile provider | Map rendering only; not GPS data collection |
| Background work | Database outbox + worker | Reliable notifications, expiry and reconciliation |
| AI | Optional Python FastAPI service after MVP | Isolate model dependencies from core rental workflow |
| Testing | Vitest/Jest, Supertest, Playwright | Unit, API integration and browser tests |
| Deployment | Separate frontend, API, MySQL and object storage | Independent configuration and backups |

Pin exact package versions in lockfiles. Do not use floating dependency versions in production builds. Select the supported Node.js LTS release at project setup and document it in `.nvmrc` and `package.json` engines.

## 2.2 MVP assumptions

1. One rental company operates the first release.
2. Vehicle rental is self-drive.
3. Roles are `CUSTOMER`, `STAFF`, `ADMIN`.
4. Admin controls privileged settings and staff accounts.
5. NPR is the currency.
6. Nepal local time is `Asia/Kathmandu`; store timestamps in UTC.
7. eSewa is the only online payment provider in MVP.
8. Booking approval occurs before customer payment, unless the operator explicitly selects another flow.
9. A booking is not confirmed until required approval and payment conditions are satisfied.
10. The MVP is a responsive web app; no native mobile application is required.
11. GPS can be simulated for demonstration only if no supported tracker is available. Simulated points must be labelled as simulated.
12. AI services must never be required for core booking, pricing, payment or return operations.

## 2.3 Decisions that must be made before production

- Rental day calculation: 24-hour period or calendar-day billing.
- Pickup/return grace period.
- Deposit amount and refund timing.
- Cancellation and refund policy.
- Late fee formula and cap.
- Minimum renter age and licence eligibility.
- Whether staff can record cash/bank payments.
- Whether licence upload is mandatory or optional.
- Actual eSewa merchant product/flow and credentials.
- Storage provider and retention policy.
- GPS hardware/provider, if real tracking is required.
- AI feature mandated by academic evaluation, if any.

# 3. System architecture

## 3.1 High-level architecture

```mermaid
flowchart TB
    C[Customer Browser]
    S[Staff Browser]
    A[Admin Browser]

    FE[React + TypeScript SPA]
    API[Express REST API /api/v1]

    subgraph Backend["Node.js Modular Monolith"]
      AUTH[Auth & Users]
      VEH[Vehicles & Categories]
      AV[Availability & Pricing]
      BOOK[Bookings]
      PAY[Payments]
      OPS[Rental Operations]
      MAINT[Maintenance]
      REP[Reports]
      NOTIF[Notifications]
      AUDIT[Audit]
      JOB[Background Worker]
    end

    DB[(MySQL 8 / InnoDB)]
    OBJ[(Private Object Storage)]
    ESEWA[eSewa Gateway]
    MAIL[Email Provider]
    MAP[Map Tile Provider]
    GPS[Optional GPS Provider]
    AI[Optional Python AI Service]

    C --> FE
    S --> FE
    A --> FE
    FE -->|HTTPS JSON| API
    API --> AUTH
    API --> VEH
    API --> AV
    API --> BOOK
    API --> PAY
    API --> OPS
    API --> MAINT
    API --> REP
    API --> AUDIT

    AUTH --> DB
    VEH --> DB
    AV --> DB
    BOOK --> DB
    PAY --> DB
    OPS --> DB
    MAINT --> DB
    REP --> DB
    AUDIT --> DB
    NOTIF --> DB
    JOB --> DB

    VEH --> OBJ
    OPS --> OBJ
    PAY --> ESEWA
    JOB --> MAIL
    FE --> MAP
    GPS -.-> API
    API -.-> AI
```

## 3.2 Component responsibilities

### React frontend

- Render public discovery and authenticated user screens.
- Collect user input and perform immediate usability validation.
- Call the REST API.
- Display authoritative server-side booking/payment state.
- Never calculate authoritative prices or authorize actions.
- Never contain database credentials, payment secrets or private API keys.
- Never trust a role or price supplied by local storage.

### Express API

- Authenticate requests.
- Authorize role and resource ownership.
- Validate request schemas.
- Execute application use cases.
- Enforce business rules and state transitions.
- Run database transactions.
- Integrate with eSewa and object storage through adapters.
- Return stable response/error contracts.
- Write audit and operational logs.

### MySQL

- Persist users, fleet, bookings, payment attempts, inspections and maintenance.
- Enforce primary keys, foreign keys, unique constraints and indexes.
- Provide transactional consistency.
- Preserve historical booking and pricing snapshots.

### Background worker

- Expire temporary booking holds.
- Reconcile payment attempts that remain pending.
- Send queued notifications.
- Run scheduled reminders.
- Retry transient failures with bounded exponential backoff.
- Ensure jobs are idempotent.

### Object storage

- Store vehicle photos and inspection images.
- Store private identity documents only if the project actually requires them.
- Keep object keys in MySQL, not binary file contents.
- Use private buckets for identity and inspection evidence.
- Use short-lived signed URLs for authorized private access.

## 3.3 Modular monolith rationale

Deploy one API service initially, but keep business modules isolated. Do not introduce microservices for each feature. Microservices add network failure modes, distributed transactions, deployment complexity and monitoring overhead without a demonstrated need at this scale.

A future AI service can be deployed separately because model runtimes and Python dependencies have different operational requirements. GPS ingestion can also be separated if device traffic grows significantly.

## 3.4 Trust boundaries

1. Browser input is untrusted.
2. Public REST API is an untrusted boundary.
3. Authenticated identity comes from verified server-side session/token state, never a request body.
4. Payment callbacks are untrusted until their signature and transaction status are verified.
5. Uploaded files are untrusted until validated.
6. AI responses are untrusted suggestions, not business decisions.
7. GPS points are untrusted until device identity and message authenticity are validated.

# 4. Runtime and deployment topology

## 4.1 Development environment

```text
Developer machine
├── frontend :5173
├── backend  :5000
├── MySQL    :3306
├── optional mail catcher
└── optional local object-storage emulator
```

Recommended local setup:

- Node.js LTS.
- npm or pnpm; choose one package manager and commit its lockfile.
- MySQL 8 with InnoDB.
- Git.
- Postman/Bruno or equivalent API client.
- Docker Compose is recommended for local MySQL and optional supporting services, but the app itself can run directly on the host.

## 4.2 Production topology

```text
Internet
   |
HTTPS reverse proxy / managed ingress
   |
   +---- Static frontend hosting / CDN
   |
   +---- Node.js API service
             |
             +---- Managed MySQL (private network)
             |
             +---- Object storage
             |
             +---- eSewa HTTPS endpoints
             |
             +---- Email provider
             |
             +---- Background worker
```

Requirements:

- HTTPS only.
- MySQL must not be publicly accessible.
- Frontend and API origins must be explicitly configured.
- Secrets must be configured in hosting secret storage.
- Use separate development, staging and production environments.
- Do not use production customer data in local development.
- Use a managed database backup feature or scheduled encrypted backups.
- Document database restore steps and test them before release.

# 5. Repository and folder structure

A monorepo is recommended for the initial project because frontend and backend contracts evolve together.

```text
drivenp/
├── apps/
│   ├── web/
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── router/
│   │   │   │   ├── providers/
│   │   │   │   └── query-client.ts
│   │   │   ├── assets/
│   │   │   ├── components/
│   │   │   │   ├── ui/
│   │   │   │   ├── common/
│   │   │   │   └── layouts/
│   │   │   ├── features/
│   │   │   │   ├── auth/
│   │   │   │   ├── vehicles/
│   │   │   │   ├── bookings/
│   │   │   │   ├── payments/
│   │   │   │   ├── profile/
│   │   │   │   └── admin/
│   │   │   ├── hooks/
│   │   │   ├── lib/
│   │   │   │   ├── api-client.ts
│   │   │   │   ├── formatters.ts
│   │   │   │   └── permissions.ts
│   │   │   ├── types/
│   │   │   ├── styles/
│   │   │   └── main.tsx
│   │   ├── .env.example
│   │   └── package.json
│   │
│   └── api/
│       ├── prisma/
│       │   ├── schema.prisma
│       │   ├── migrations/
│       │   └── seed.ts
│       ├── src/
│       │   ├── config/
│       │   ├── constants/
│       │   ├── middlewares/
│       │   ├── modules/
│       │   │   ├── auth/
│       │   │   ├── users/
│       │   │   ├── vehicles/
│       │   │   ├── categories/
│       │   │   ├── availability/
│       │   │   ├── pricing/
│       │   │   ├── bookings/
│       │   │   ├── payments/
│       │   │   │   └── providers/
│       │   │   │       └── esewa/
│       │   │   ├── inspections/
│       │   │   ├── maintenance/
│       │   │   ├── reviews/
│       │   │   ├── notifications/
│       │   │   ├── reports/
│       │   │   ├── audit/
│       │   │   └── gps/
│       │   ├── jobs/
│       │   ├── integrations/
│       │   ├── lib/
│       │   ├── utils/
│       │   ├── app.ts
│       │   └── server.ts
│       ├── tests/
│       │   ├── unit/
│       │   ├── integration/
│       │   └── fixtures/
│       ├── .env.example
│       └── package.json
│
├── packages/
│   └── contracts/
│       ├── src/
│       │   ├── auth.ts
│       │   ├── vehicle.ts
│       │   ├── booking.ts
│       │   └── common.ts
│       └── package.json
│
├── docs/
│   ├── PRD.md
│   ├── TRD.md
│   ├── API.md
│   ├── ERD.md
│   ├── SECURITY.md
│   └── RUNBOOK.md
├── .github/
│   └── workflows/
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 5.1 Backend module pattern

Each module follows the required simple flow:

```text
module/
├── module.routes.ts
├── module.controller.ts
├── module.service.ts
├── module.validation.ts
├── module.types.ts
└── module.test.ts
```

Responsibilities:

- **Route:** HTTP method/path, middleware chain and controller mapping.
- **Controller:** read validated input, call service, map result to HTTP response.
- **Service:** business rules, transaction boundaries and orchestration.
- **Validation:** Zod schemas for params, query and body.
- **Types:** module-specific types when not inferred from schemas.
- **Tests:** unit or module-level tests.

Do not put business logic in routes or controllers. Do not put authorization only in the frontend. Avoid unnecessary repository/DTO layers for this project; add a separate data-access abstraction only when there is a real need.

## 5.2 Example module flow

```text
POST /api/v1/bookings
        |
booking.routes.ts
        |
authenticate + authorize + validate
        |
booking.controller.ts
        |
booking.service.ts
        |
Prisma transaction
        |
MySQL
```

# 6. Database design

## 6.1 Database standards

- MySQL 8.0/8.4, InnoDB.
- Use `utf8mb4` character set and a suitable Unicode collation.
- Use `BIGINT` or UUID strategy consistently. This design uses `CHAR(36)` UUID strings for application-generated IDs to keep the logical schema portable. If using MySQL `BINARY(16)`, implement a consistent conversion layer.
- Store money as `DECIMAL(12,2)`, never JavaScript floating-point totals.
- Store timestamps in UTC using `DATETIME(3)` by convention and convert at the API boundary.
- Store dates/times as UTC instants; do not store ambiguous local timestamp strings.
- Use foreign keys for relational integrity.
- Use soft archive/status for business records that have historical references.
- Never store password plaintext, payment secrets or raw licence image bytes in relational tables.
- Add indexes based on query patterns and verify with `EXPLAIN`.
- Migrations are committed and reviewed; do not use schema push as the production deployment strategy.

## 6.2 ER diagram

```mermaid
erDiagram
    USERS ||--o{ BOOKINGS : places
    USERS ||--o{ BOOKING_STATUS_HISTORY : performs
    USERS ||--o{ RENTAL_INSPECTIONS : records
    USERS ||--o{ MAINTENANCE_RECORDS : creates
    USERS ||--o{ REVIEWS : writes
    USERS ||--o{ AUDIT_LOGS : performs
    USERS ||--o{ NOTIFICATIONS : receives
    CATEGORIES ||--o{ VEHICLES : classifies
    LOCATIONS ||--o{ VEHICLES : stores
    VEHICLES ||--o{ VEHICLE_IMAGES : has
    VEHICLES ||--o{ BOOKINGS : reserved_for
    VEHICLES ||--o{ VEHICLE_BLOCKS : blocked_by
    VEHICLES ||--o{ MAINTENANCE_RECORDS : requires
    BOOKINGS ||--o{ BOOKING_STATUS_HISTORY : has
    BOOKINGS ||--o{ PAYMENT_ATTEMPTS : paid_by
    PAYMENT_ATTEMPTS ||--o{ PAYMENT_EVENTS : receives
    PAYMENT_ATTEMPTS ||--o{ REFUNDS : may_have
    BOOKINGS ||--o{ RENTAL_INSPECTIONS : inspected
    RENTAL_INSPECTIONS ||--o{ INSPECTION_PHOTOS : includes
    BOOKINGS ||--o| REVIEWS : may_receive
    VEHICLES ||--o{ GPS_DEVICES : monitored_by
    GPS_DEVICES ||--o{ GPS_POINTS : emits
    GPS_DEVICES ||--o{ GEOFENCE_EVENTS : triggers
    GEOFENCES ||--o{ GEOFENCE_EVENTS : receives
    USERS ||--o{ DRIVER_LICENSE_DOCUMENTS : uploads

    USERS {
      char id PK
      varchar name
      varchar email UK
      varchar phone
      varchar password_hash
      enum role
      enum account_status
      datetime created_at
    }
    CATEGORIES {
      char id PK
      varchar name UK
      boolean is_active
    }
    LOCATIONS {
      char id PK
      varchar name
      varchar address
      decimal latitude
      decimal longitude
    }
    VEHICLES {
      char id PK
      char category_id FK
      char location_id FK
      varchar make
      varchar model
      varchar registration_number UK
      decimal daily_rate
      decimal deposit_amount
      enum status
    }
    BOOKINGS {
      char id PK
      varchar booking_code UK
      char customer_id FK
      char vehicle_id FK
      datetime pickup_at
      datetime return_at
      enum status
      decimal total_due
      datetime hold_expires_at
    }
    PAYMENT_ATTEMPTS {
      char id PK
      char booking_id FK
      varchar provider_reference UK
      decimal amount
      enum status
    }
```

The Mermaid diagram shows the core relationships. The complete schema below adds the fields and constraints required for implementation. Advanced GPS and licence entities are not required for the MVP unless those features are activated.

## 6.3 Entity definitions

### users

| Column | Type | Rules |
|---|---|---|
| id | CHAR(36) | PK |
| name | VARCHAR(120) | Required |
| email | VARCHAR(191) | Required, normalized, unique |
| phone | VARCHAR(30) | Required or optional per policy |
| password_hash | VARCHAR(255) | Required |
| role | ENUM | CUSTOMER, STAFF, ADMIN |
| account_status | ENUM | ACTIVE, PENDING_VERIFICATION, SUSPENDED, DEACTIVATED |
| email_verified_at | DATETIME(3) | Nullable |
| last_login_at | DATETIME(3) | Nullable |
| created_at | DATETIME(3) | Required |
| updated_at | DATETIME(3) | Required |

Do not allow customers to set their own role. Staff creation and role changes are Admin-only.

### categories

`id`, `name`, `slug`, `description`, `is_active`, `created_at`, `updated_at`.

Unique constraints: `name`, `slug`.

### locations

`id`, `name`, `address`, `latitude`, `longitude`, `is_active`, timestamps.

Latitude and longitude are nullable for locations without a verified map position.

### vehicles

`id`, `category_id`, `location_id`, `make`, `model`, `year`, `registration_number`, `public_name`, `description`, `seats`, `transmission`, `fuel_type`, `vehicle_type`, `daily_rate`, `deposit_amount`, `status`, `published_at`, timestamps.

- `category_id` references categories.
- `location_id` references locations.
- `registration_number` must be unique and is private/internal by default.
- `daily_rate` and `deposit_amount` are `DECIMAL(12,2)`.
- Vehicle status: `DRAFT`, `AVAILABLE`, `UNAVAILABLE`, `MAINTENANCE`, `ARCHIVED`.
- A vehicle in maintenance or archived status cannot be booked.

### vehicle_images

`id`, `vehicle_id`, `storage_key`, `mime_type`, `file_size`, `sort_order`, `alt_text`, `created_at`.

The actual image bytes live in object storage.

### pricing_policies

`id`, `name`, `currency`, `billing_unit`, `grace_minutes`, `late_fee_type`, `late_fee_value`, `cancellation_policy_json`, `deposit_policy_json`, `version`, `is_active`, `effective_from`, `effective_to`, timestamps.

Policy changes must not rewrite the price/policy snapshot on existing bookings.

### bookings

`id`, `booking_code`, `customer_id`, `vehicle_id`, `pickup_location_id`, `pickup_at`, `return_at`, `actual_pickup_at`, `actual_return_at`, `status`, `source`, `currency`, `rental_subtotal`, `discount_amount`, `tax_amount`, `deposit_amount`, `extra_charges`, `total_due`, `price_snapshot_json`, `policy_version`, `hold_expires_at`, `approved_by`, `approved_at`, `rejection_reason`, `cancelled_at`, `completed_at`, timestamps.

- `booking_code` is unique and human-readable.
- `customer_id` references users.
- `vehicle_id` references vehicles.
- All monetary fields use decimal.
- Price snapshot contains rate, duration, line items, deposit, fees, discounts and currency.
- Do not calculate historical booking totals from current vehicle rates.

### booking_status_history

`id`, `booking_id`, `from_status`, `to_status`, `reason`, `actor_user_id`, `created_at`.

Append-only from the application perspective. Every state change creates a history row in the same transaction as the booking update.

### vehicle_blocks

`id`, `vehicle_id`, `start_at`, `end_at`, `reason`, `status`, `created_by`, timestamps.

Used for maintenance and manual operational unavailability. Require `end_at > start_at`.

### payment_attempts

`id`, `booking_id`, `provider`, `merchant_reference`, `provider_booking_id`, `provider_transaction_id`, `provider_reference_code`, `amount`, `currency`, `status`, `idempotency_key`, `checkout_url`, `initiated_at`, `verified_at`, `failure_code`, `failure_message_safe`, timestamps.

- Unique `merchant_reference`.
- Unique provider transaction/reference fields where provider semantics allow.
- Status: `INITIATED`, `PENDING`, `SUCCESS`, `FAILED`, `CANCELLED`, `EXPIRED`, `REFUNDED`, `PARTIALLY_REFUNDED`.
- Do not store payment credentials.

### payment_events

`id`, `payment_attempt_id`, `provider_event_id`, `event_type`, `signature_valid`, `payload_safe_json`, `received_at`, `processed_at`, `processing_status`.

Use unique provider event ID where available. If the provider does not supply a unique event ID, derive an idempotency fingerprint from verified stable identifiers and event fields. Do not use an unverified callback payload to fulfil a booking.

### refunds

`id`, `payment_attempt_id`, `amount`, `currency`, `reason`, `provider_reference`, `status`, `requested_by`, `processed_at`, timestamps.

Refund status: `REQUESTED`, `PROCESSING`, `SUCCESS`, `FAILED`, `CANCELLED`.

### rental_inspections

`id`, `booking_id`, `inspection_type`, `inspected_at`, `odometer`, `fuel_level`, `notes`, `created_by`, timestamps.

Inspection type: `PICKUP`, `RETURN`.

### inspection_photos

`id`, `inspection_id`, `storage_key`, `mime_type`, `file_size`, `caption`, `created_at`.

### maintenance_records

`id`, `vehicle_id`, `description`, `scheduled_at`, `started_at`, `completed_at`, `odometer`, `cost`, `status`, `created_by`, timestamps.

Status: `SCHEDULED`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`.

### reviews

`id`, `booking_id`, `customer_id`, `vehicle_id`, `rating`, `comment`, `moderation_status`, `created_at`, `updated_at`.

Unique `booking_id` for one review per completed rental. Rating range 1–5.

### notifications

`id`, `user_id`, `channel`, `event_type`, `payload_safe_json`, `status`, `attempt_count`, `next_attempt_at`, `sent_at`, `failure_reason`, timestamps.

Status: `PENDING`, `PROCESSING`, `SENT`, `FAILED`.

### audit_logs

`id`, `actor_user_id`, `action`, `entity_type`, `entity_id`, `metadata_safe_json`, `ip_hash_or_safe_value`, `created_at`.

Do not log passwords, access tokens, payment secrets, licence contents or full sensitive documents.

## 6.4 Advanced tables

Create these only when GPS/licence functionality is approved:

- `driver_license_documents`: `id`, `user_id`, `storage_key`, `document_type`, `extracted_fields_json`, `review_status`, `reviewed_by`, `reviewed_at`, `retention_until`, timestamps.
- `gps_devices`: `id`, `vehicle_id`, `provider`, `device_identifier`, `credential_secret_reference`, `status`, `last_seen_at`, timestamps.
- `gps_points`: `id`, `gps_device_id`, `recorded_at`, `latitude`, `longitude`, `speed`, `heading`, `accuracy`, `source`.
- `geofences`: `id`, `name`, `geometry_json`, `is_active`, `created_by`, timestamps.
- `geofence_events`: `id`, `gps_device_id`, `geofence_id`, `event_type`, `recorded_at`, `processed_at`.
- `ai_chat_sessions` and `ai_chat_messages`: only if conversation retention is approved; avoid storing unnecessary personal or identity data.

## 6.5 Critical indexes and constraints

At minimum:

```sql
CREATE UNIQUE INDEX uq_users_email ON users(email);
CREATE UNIQUE INDEX uq_categories_slug ON categories(slug);
CREATE UNIQUE INDEX uq_vehicles_registration ON vehicles(registration_number);
CREATE UNIQUE INDEX uq_bookings_code ON bookings(booking_code);

CREATE INDEX idx_bookings_vehicle_status_dates
  ON bookings(vehicle_id, status, pickup_at, return_at);

CREATE INDEX idx_bookings_customer_created
  ON bookings(customer_id, created_at);

CREATE INDEX idx_vehicles_status_category_location
  ON vehicles(status, category_id, location_id);

CREATE INDEX idx_payment_booking_status
  ON payment_attempts(booking_id, status);

CREATE INDEX idx_maintenance_vehicle_dates
  ON maintenance_records(vehicle_id, scheduled_at, status);

CREATE INDEX idx_audit_entity_created
  ON audit_logs(entity_type, entity_id, created_at);
```

The exact index definitions should be adapted to the actual Prisma-generated table names and migration. Do not create a second duplicate unique index if Prisma already creates one from `@unique`.

## 6.6 Booking overlap rule

Treat rental intervals as half-open intervals:

`[pickup_at, return_at)`

Two intervals overlap when:

```text
existing.pickup_at < requested.return_at
AND existing.return_at > requested.pickup_at
```

An active conflict exists if the overlapping booking is in one of:

- `PENDING_APPROVAL` while its hold is valid.
- `AWAITING_PAYMENT` while its hold is valid.
- `CONFIRMED`.
- `PICKED_UP`.
- `RETURN_PENDING_INSPECTION`.

Expired, rejected, cancelled and completed bookings do not block future dates. Maintenance/manual vehicle blocks are checked separately.

### Required concurrency-safe creation algorithm

1. Begin a database transaction.
2. Lock the selected vehicle row using a supported MySQL locking read (`SELECT ... FOR UPDATE`) through a parameterized query on the transaction connection.
3. Confirm vehicle is published and operational.
4. Check overlapping active bookings and vehicle blocks.
5. Recalculate price on the server.
6. Insert booking with a short configurable hold expiry.
7. Insert booking status history.
8. Commit.
9. If a conflict is found, return HTTP `409 VEHICLE_NOT_AVAILABLE`.

All booking creation paths—including staff-created bookings—must use the same service and lock strategy. Do not run the availability check outside the transaction. Keep the transaction short and do not call eSewa, email, storage or AI while holding the lock.

**Prisma implementation note:** use Prisma interactive transactions and parameterized raw SQL for the MySQL row lock if the selected Prisma version does not expose the required locking primitive. Verify the exact raw-query API for the pinned Prisma 7 release. Do not copy Prisma 8 APIs into a Prisma 7 project.

# 7. Prisma schema and migration requirements

Use Prisma ORM 7 stable line for this MySQL baseline. Pin exact versions in package lock. Confirm the selected Prisma 7 release supports the MySQL server version and features used by the application.

The following is a representative schema excerpt. The implementation must include all entities from Section 6; this excerpt establishes naming, relations and data conventions.

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

enum UserRole {
  CUSTOMER
  STAFF
  ADMIN
}

enum AccountStatus {
  ACTIVE
  PENDING_VERIFICATION
  SUSPENDED
  DEACTIVATED
}

enum VehicleStatus {
  DRAFT
  AVAILABLE
  UNAVAILABLE
  MAINTENANCE
  ARCHIVED
}

enum BookingStatus {
  PENDING_APPROVAL
  AWAITING_PAYMENT
  CONFIRMED
  PICKED_UP
  RETURN_PENDING_INSPECTION
  COMPLETED
  REJECTED
  CANCELLED
  EXPIRED
}

enum PaymentStatus {
  INITIATED
  PENDING
  SUCCESS
  FAILED
  CANCELLED
  EXPIRED
  REFUNDED
  PARTIALLY_REFUNDED
}

model User {
  id             String        @id @default(uuid()) @db.Char(36)
  name           String        @db.VarChar(120)
  email          String        @unique @db.VarChar(191)
  phone          String?       @db.VarChar(30)
  passwordHash   String        @map("password_hash") @db.VarChar(255)
  role           UserRole      @default(CUSTOMER)
  accountStatus  AccountStatus @default(ACTIVE) @map("account_status")
  emailVerifiedAt DateTime?    @map("email_verified_at") @db.DateTime(3)
  lastLoginAt    DateTime?     @map("last_login_at") @db.DateTime(3)
  createdAt      DateTime      @default(now()) @map("created_at") @db.DateTime(3)
  updatedAt      DateTime      @updatedAt @map("updated_at") @db.DateTime(3)

  bookings       Booking[]
  statusActions  BookingStatusHistory[]
  auditLogs      AuditLog[]

  @@map("users")
}

model Category {
  id          String    @id @default(uuid()) @db.Char(36)
  name        String    @unique @db.VarChar(100)
  slug        String    @unique @db.VarChar(120)
  description String?   @db.Text
  isActive    Boolean   @default(true) @map("is_active")
  createdAt   DateTime  @default(now()) @map("created_at") @db.DateTime(3)
  updatedAt   DateTime  @updatedAt @map("updated_at") @db.DateTime(3)

  vehicles    Vehicle[]

  @@map("categories")
}

model Location {
  id        String    @id @default(uuid()) @db.Char(36)
  name      String    @db.VarChar(120)
  address   String    @db.VarChar(500)
  latitude  Decimal?  @db.Decimal(10, 7)
  longitude Decimal?  @db.Decimal(10, 7)
  isActive  Boolean   @default(true) @map("is_active")
  createdAt DateTime  @default(now()) @map("created_at") @db.DateTime(3)
  updatedAt DateTime  @updatedAt @map("updated_at") @db.DateTime(3)

  vehicles  Vehicle[]

  @@map("locations")
}

model Vehicle {
  id                 String        @id @default(uuid()) @db.Char(36)
  categoryId         String        @map("category_id") @db.Char(36)
  locationId         String        @map("location_id") @db.Char(36)
  make               String        @db.VarChar(80)
  model              String        @db.VarChar(100)
  year               Int?
  registrationNumber String        @unique @map("registration_number") @db.VarChar(40)
  publicName         String        @map("public_name") @db.VarChar(160)
  description        String?       @db.Text
  seats              Int?
  transmission       String?       @db.VarChar(30)
  fuelType           String?       @map("fuel_type") @db.VarChar(30)
  dailyRate          Decimal       @map("daily_rate") @db.Decimal(12, 2)
  depositAmount      Decimal       @default(0) @map("deposit_amount") @db.Decimal(12, 2)
  status             VehicleStatus @default(DRAFT)
  publishedAt        DateTime?     @map("published_at") @db.DateTime(3)
  createdAt          DateTime      @default(now()) @map("created_at") @db.DateTime(3)
  updatedAt          DateTime      @updatedAt @map("updated_at") @db.DateTime(3)

  category           Category      @relation(fields: [categoryId], references: [id])
  location           Location      @relation(fields: [locationId], references: [id])
  images             VehicleImage[]
  bookings           Booking[]

  @@index([status, categoryId, locationId])
  @@map("vehicles")
}

model VehicleImage {
  id        String   @id @default(uuid()) @db.Char(36)
  vehicleId String   @map("vehicle_id") @db.Char(36)
  storageKey String  @map("storage_key") @db.VarChar(500)
  mimeType  String   @map("mime_type") @db.VarChar(100)
  fileSize  Int      @map("file_size")
  sortOrder Int      @default(0) @map("sort_order")
  altText   String?  @map("alt_text") @db.VarChar(255)
  createdAt DateTime @default(now()) @map("created_at") @db.DateTime(3)

  vehicle   Vehicle  @relation(fields: [vehicleId], references: [id])

  @@index([vehicleId, sortOrder])
  @@map("vehicle_images")
}

model Booking {
  id             String        @id @default(uuid()) @db.Char(36)
  bookingCode    String        @unique @map("booking_code") @db.VarChar(30)
  customerId     String        @map("customer_id") @db.Char(36)
  vehicleId      String        @map("vehicle_id") @db.Char(36)
  pickupAt       DateTime      @map("pickup_at") @db.DateTime(3)
  returnAt       DateTime      @map("return_at") @db.DateTime(3)
  status         BookingStatus @default(PENDING_APPROVAL)
  currency       String        @default("NPR") @db.Char(3)
  rentalSubtotal Decimal       @map("rental_subtotal") @db.Decimal(12, 2)
  depositAmount Decimal       @map("deposit_amount") @db.Decimal(12, 2)
  totalDue       Decimal       @map("total_due") @db.Decimal(12, 2)
  priceSnapshot  Json          @map("price_snapshot_json")
  holdExpiresAt DateTime?     @map("hold_expires_at") @db.DateTime(3)
  approvedBy     String?       @map("approved_by") @db.Char(36)
  approvedAt     DateTime?     @map("approved_at") @db.DateTime(3)
  createdAt      DateTime      @default(now()) @map("created_at") @db.DateTime(3)
  updatedAt      DateTime      @updatedAt @map("updated_at") @db.DateTime(3)

  customer       User          @relation(fields: [customerId], references: [id])
  vehicle        Vehicle       @relation(fields: [vehicleId], references: [id])
  statusHistory  BookingStatusHistory[]
  payments       PaymentAttempt[]

  @@index([vehicleId, status, pickupAt, returnAt])
  @@index([customerId, createdAt])
  @@map("bookings")
}

model BookingStatusHistory {
  id          String        @id @default(uuid()) @db.Char(36)
  bookingId   String        @map("booking_id") @db.Char(36)
  fromStatus  BookingStatus? @map("from_status")
  toStatus    BookingStatus @map("to_status")
  reason      String?       @db.VarChar(500)
  actorUserId String?       @map("actor_user_id") @db.Char(36)
  createdAt   DateTime      @default(now()) @map("created_at") @db.DateTime(3)

  booking     Booking       @relation(fields: [bookingId], references: [id])
  actor       User?         @relation(fields: [actorUserId], references: [id])

  @@index([bookingId, createdAt])
  @@map("booking_status_history")
}

model PaymentAttempt {
  id                   String        @id @default(uuid()) @db.Char(36)
  bookingId            String        @map("booking_id") @db.Char(36)
  provider             String        @db.VarChar(30)
  merchantReference    String        @unique @map("merchant_reference") @db.VarChar(100)
  providerTransactionId String?      @unique @map("provider_transaction_id") @db.VarChar(150)
  amount               Decimal       @db.Decimal(12, 2)
  currency             String        @default("NPR") @db.Char(3)
  status               PaymentStatus @default(INITIATED)
  idempotencyKey       String        @unique @map("idempotency_key") @db.VarChar(100)
  initiatedAt          DateTime      @default(now()) @map("initiated_at") @db.DateTime(3)
  verifiedAt           DateTime?     @map("verified_at") @db.DateTime(3)
  createdAt            DateTime      @default(now()) @map("created_at") @db.DateTime(3)
  updatedAt            DateTime      @updatedAt @map("updated_at") @db.DateTime(3)

  booking              Booking       @relation(fields: [bookingId], references: [id])

  @@index([bookingId, status])
  @@map("payment_attempts")
}

model AuditLog {
  id          String   @id @default(uuid()) @db.Char(36)
  actorUserId String?  @map("actor_user_id") @db.Char(36)
  action      String   @db.VarChar(100)
  entityType  String   @map("entity_type") @db.VarChar(80)
  entityId    String?  @map("entity_id") @db.VarChar(100)
  metadata    Json?    @map("metadata_safe_json")
  createdAt   DateTime @default(now()) @map("created_at") @db.DateTime(3)

  actor       User?    @relation(fields: [actorUserId], references: [id])

  @@index([entityType, entityId, createdAt])
  @@map("audit_logs")
}
```

This is a starting schema excerpt, not the complete migration. Before implementation, add all remaining models and validate relation names, enum mapping and migration output against the pinned Prisma 7 version. The schema excerpt intentionally avoids claiming that it is a drop-in complete schema.

## 7. Authentication and authorization

## 7.1 Authentication choice

For a browser-based application, prefer a server-managed session or short-lived access token in a `Secure`, `HttpOnly`, `SameSite` cookie. Avoid storing long-lived JWTs in `localStorage`.

Recommended session model:

- Login verifies password hash.
- Server creates a cryptographically random opaque session identifier.
- Browser receives it in an HttpOnly cookie.
- Server stores only a hash of the session token in the database or session store.
- Logout revokes the session.
- Password reset and account suspension revoke active sessions.
- Rotate session identifier after login and privilege changes.

If JWT access/refresh tokens are selected instead, define token rotation, refresh reuse detection, revocation and cookie/CSRF controls before implementation. Do not implement a permanent JWT.

## 7.2 Password policy

- Hash with Argon2id using current OWASP-recommended parameters appropriate to server capacity.
- Never encrypt passwords for later recovery.
- Never log passwords or reset tokens.
- Use generic login failure messages.
- Rate-limit login, registration, password reset and verification endpoints.
- Require re-authentication for sensitive account/security changes.
- Password reset token must be random, single-use, stored hashed and time-limited.

## 7.3 Role-based access control

| Capability | Customer | Staff | Admin |
|---|---:|---:|---:|
| Browse published vehicles | Yes | Yes | Yes |
| Manage own profile | Yes | Yes | Yes |
| View own bookings | Yes | Yes | Yes |
| Create booking | Yes | Optional walk-in | Yes |
| Manage vehicles | No | Permission-limited | Yes |
| Approve/reject booking | No | Yes | Yes |
| Record pickup/return | No | Yes | Yes |
| Manage maintenance | No | Yes | Yes |
| View all customers | No | Limited | Yes |
| View all payments | Own only | Operational | Yes |
| Reconcile payments | No | No by default | Yes |
| Manage staff accounts | No | No | Yes |
| Change payment secrets | No | No | Deployment/admin operator only |
| View audit logs | No | No by default | Yes |
| Change global policies | No | No | Yes |

Enforce authorization at service/API level. Use both role checks and resource ownership checks.

Example:
- `GET /bookings/:id` must verify the authenticated user owns the booking or has a permitted staff/admin role.
- `PATCH /users/:id` must not allow a customer to change `role`, `accountStatus` or other privileged properties.
- Staff should not be able to grant themselves Admin.

# 8. API standards

## 8.1 API conventions

Base URL:

```text
/api/v1
```

- HTTPS in all deployed environments.
- JSON request and response bodies.
- `Content-Type: application/json`.
- Dates in ISO 8601 UTC format, for example `2026-12-30T04:15:00.000Z`.
- Currency amounts represented as decimal strings in JSON to avoid floating-point loss, e.g. `"12500.00"`.
- Pagination uses `page` and `limit`.
- Maximum page size: 100.
- Search and filters are allowlisted.
- Use stable machine-readable error codes.
- Never return password hashes, session tokens, provider secrets or private document storage keys.
- Use request IDs for tracing.

## 8.2 Success response

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "status": "CONFIRMED"
  },
  "meta": {
    "requestId": "req_abc123"
  }
}
```

Paginated response:

```json
{
  "success": true,
  "data": [],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 87,
    "totalPages": 5,
    "requestId": "req_abc123"
  }
}
```

## 8.3 Error response

```json
{
  "success": false,
  "error": {
    "code": "VEHICLE_NOT_AVAILABLE",
    "message": "This vehicle is not available for the selected dates.",
    "details": null
  },
  "meta": {
    "requestId": "req_abc123"
  }
}
```

Do not expose stack traces, SQL errors, filesystem paths or internal provider credentials in API errors.

## 8.4 HTTP status conventions

| Status | Meaning |
|---|---|
| 200 | Successful read/update/action |
| 201 | Resource created |
| 202 | Asynchronous action accepted |
| 204 | Successful operation with no body |
| 400 | Malformed request |
| 401 | Not authenticated |
| 403 | Authenticated but not allowed |
| 404 | Not found or not visible to this user |
| 409 | State conflict or unavailable vehicle |
| 422 | Business-rule or field validation failure |
| 429 | Rate limit exceeded |
| 500 | Unexpected server error |
| 502/503 | External integration unavailable |

## 8.5 Authentication API contracts

### POST `/auth/register`

Request:

```json
{
  "name": "Example Customer",
  "email": "customer@example.com",
  "phone": "+9779800000000",
  "password": "a-strong-password"
}
```

Validation:
- Name 2–120 characters.
- Email normalized and valid.
- Phone validated according to supported formats.
- Password meets configured policy.
- Role is never accepted from request.

Response `201`:

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "name": "Example Customer",
      "email": "customer@example.com",
      "role": "CUSTOMER"
    }
  }
}
```

### POST `/auth/login`

Request:

```json
{
  "email": "customer@example.com",
  "password": "a-strong-password"
}
```

Response `200`: user summary; session cookie is set through `Set-Cookie`. Do not return the password or session secret in JSON.

### POST `/auth/logout`

Authenticated. Revokes current session and clears cookie. Returns `204`.

### GET `/auth/me`

Authenticated. Returns current user summary and permissions needed by the UI. Never use this response as a substitute for API authorization.

### POST `/auth/forgot-password` (P1)

Request: `{ "email": "customer@example.com" }`

Always return a generic response to avoid account enumeration.

### POST `/auth/reset-password` (P1)

Request:

```json
{
  "token": "single-use-reset-token",
  "newPassword": "new-strong-password"
}
```

Reset token is single-use and expires. Revoke active sessions after a successful password reset.

## 8.6 Public vehicle API contracts

### GET `/vehicles`

Query:

```text
pickupAt=2026-12-31T03:15:00.000Z
returnAt=2027-01-02T03:15:00.000Z
categoryId=uuid
locationId=uuid
minPrice=1000
maxPrice=10000
seats=5
page=1
limit=20
sort=price_asc
```

Response:

```json
{
  "success": true,
  "data": [
    {
      "id": "vehicle-uuid",
      "publicName": "Toyota Corolla",
      "make": "Toyota",
      "model": "Corolla",
      "year": 2022,
      "seats": 5,
      "transmission": "AUTOMATIC",
      "fuelType": "PETROL",
      "dailyRate": "4500.00",
      "depositAmount": "10000.00",
      "currency": "NPR",
      "thumbnailUrl": "https://temporary-or-public-image-url",
      "location": {
        "id": "location-uuid",
        "name": "Main Branch"
      }
    }
  ],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 1,
    "totalPages": 1
  }
}
```

The sample image URL is illustrative. Private files must use short-lived signed URLs; public vehicle images may use CDN URLs.

### GET `/vehicles/:vehicleId`

Returns public vehicle information, images, rental rules and public reviews. Must not expose registration details or internal notes.

### GET `/vehicles/:vehicleId/availability`

Query: `pickupAt`, `returnAt`.

Response:

```json
{
  "success": true,
  "data": {
    "vehicleId": "vehicle-uuid",
    "available": true,
    "pickupAt": "2026-12-31T03:15:00.000Z",
    "returnAt": "2027-01-02T03:15:00.000Z"
  }
}
```

This endpoint is an advisory read. Booking creation must recheck availability transactionally.

## 8.7 Quote API

### POST `/quotes`

Request:

```json
{
  "vehicleId": "vehicle-uuid",
  "pickupAt": "2026-12-31T03:15:00.000Z",
  "returnAt": "2027-01-02T03:15:00.000Z"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "quoteId": "quote-uuid",
    "currency": "NPR",
    "billingUnit": "24_HOURS",
    "billableUnits": 2,
    "lineItems": [
      {
        "code": "RENTAL",
        "label": "Vehicle rental",
        "amount": "9000.00"
      },
      {
        "code": "DEPOSIT",
        "label": "Refundable deposit",
        "amount": "10000.00"
      }
    ],
    "rentalSubtotal": "9000.00",
    "depositAmount": "10000.00",
    "totalDue": "19000.00",
    "expiresAt": "2026-12-30T05:00:00.000Z"
  }
}
```

Quote is not a reservation. Recalculate on booking creation. If a quote token is used, sign it and bind it to user/vehicle/date/policy version and expiry; never trust client totals.

## 8.8 Booking API contracts

### POST `/bookings`

Authenticated Customer.

Request:

```json
{
  "vehicleId": "vehicle-uuid",
  "pickupAt": "2026-12-31T03:15:00.000Z",
  "returnAt": "2027-01-02T03:15:00.000Z",
  "pickupLocationId": "location-uuid",
  "customerNote": "I will arrive at the branch."
}
```

Headers:

```text
Idempotency-Key: client-generated-random-key
```

Response `201`:

```json
{
  "success": true,
  "data": {
    "id": "booking-uuid",
    "bookingCode": "DNP-2026-000123",
    "status": "PENDING_APPROVAL",
    "pickupAt": "2026-12-31T03:15:00.000Z",
    "returnAt": "2027-01-02T03:15:00.000Z",
    "currency": "NPR",
    "totalDue": "19000.00",
    "holdExpiresAt": "2026-12-30T05:00:00.000Z"
  }
}
```

The API must:
- Derive customer identity from session.
- Validate date range and rental policy.
- Lock vehicle row and check conflicts.
- Calculate price server-side.
- Insert booking and status history atomically.
- Return 409 if unavailable.
- Return the same logical result for a repeated idempotency key.

### GET `/bookings/me`

Returns only authenticated customer's bookings. Supports status/date pagination filters.

### GET `/bookings/:bookingId`

Returns booking details only if caller owns it or is authorized Staff/Admin.

### POST `/bookings/:bookingId/cancel`

Customer cancellation request. Body:

```json
{
  "reason": "Change of plans"
}
```

Service evaluates cancellation policy and current status. It must not blindly set status to `CANCELLED` if a refund or staff action is required.

### GET `/admin/bookings`

Admin/Staff only. Query filters: status, date range, vehicle, customer, page, limit.

### POST `/admin/bookings/:bookingId/approve`

Admin/Staff. Body: optional approval note. Valid only from `PENDING_APPROVAL`. Moves to `AWAITING_PAYMENT` if payment is due.

### POST `/admin/bookings/:bookingId/reject`

Admin/Staff. Body:

```json
{
  "reason": "Vehicle unavailable due to operational issue"
}
```

Valid only from an eligible pending state. Release hold and notify customer.

### POST `/admin/bookings/:bookingId/pickup`

Admin/Staff. Body:

```json
{
  "odometer": 35210,
  "fuelLevel": "FULL",
  "notes": "Existing scratch on rear bumper",
  "photoIds": ["uploaded-photo-id"]
}
```

Requires booking `CONFIRMED`. Create pickup inspection and transition to `PICKED_UP` in one transaction.

### POST `/admin/bookings/:bookingId/return`

Admin/Staff. Body:

```json
{
  "odometer": 35640,
  "fuelLevel": "THREE_QUARTERS",
  "notes": "Returned with additional fuel charge review",
  "photoIds": ["uploaded-photo-id"]
}
```

Requires `PICKED_UP`. Record return inspection, actual return time and transition to `RETURN_PENDING_INSPECTION` or `COMPLETED` according to charge/dispute workflow.

Do not allow client to submit arbitrary extra charges without staff authorization and a reason.

## 8.9 Payment API contracts

### POST `/bookings/:bookingId/payment-attempts`

Authenticated owner of booking.

Request:

```json
{
  "provider": "ESEWA",
  "paymentType": "BOOKING_AMOUNT"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "paymentId": "payment-uuid",
    "provider": "ESEWA",
    "status": "INITIATED",
    "amount": "19000.00",
    "currency": "NPR",
    "checkoutUrl": "https://provider-checkout-url"
  }
}
```

`checkoutUrl` must come from the provider adapter and be validated against the expected provider host. Do not accept arbitrary redirect URLs from the browser.

### GET `/payments/:paymentId`

Authenticated owner or authorized Staff/Admin. Returns status and safe transaction references only.

### POST `/payments/esewa/callback`

Public provider callback endpoint, but callback data is untrusted until verified.

Processing:
1. Parse and validate callback schema.
2. Find local payment attempt by stable merchant/provider reference.
3. Verify HMAC/signature according to the exact selected eSewa product flow.
4. Verify transaction status server-to-server when required.
5. Verify amount, currency, product/merchant code and reference against local record.
6. Insert payment event with idempotency protection.
7. Update payment attempt and booking in a transaction.
8. Return provider-required acknowledgement.
9. If status cannot be confirmed, leave payment pending and enqueue reconciliation.

Never mark a payment successful only because callback JSON says `SUCCESS`.

### POST `/admin/payments/:paymentId/reconcile`

Admin only. Triggers a provider status check or records an authorized manual reconciliation note. Does not permit arbitrary manual `SUCCESS` without evidence.

### Payment status rules

- `INITIATED`: local attempt created.
- `PENDING`: provider accepted or outcome not yet known.
- `SUCCESS`: verified provider result and matching amount/reference.
- `FAILED`: provider confirms failure.
- `CANCELLED`: confirmed cancellation.
- `EXPIRED`: no longer payable after provider/local expiry policy.
- `REFUNDED` or `PARTIALLY_REFUNDED`: only after refund result is verified/recorded.

## 8.10 Vehicle and category admin API

- `POST /admin/vehicles`
- `GET /admin/vehicles`
- `GET /admin/vehicles/:id`
- `PATCH /admin/vehicles/:id`
- `POST /admin/vehicles/:id/archive`
- `POST /admin/categories`
- `PATCH /admin/categories/:id`
- `GET /admin/categories`

Only allowlisted fields may be updated. Do not accept `id`, `createdAt`, `status`, role-like fields or hidden operational properties unless the endpoint explicitly supports them.

## 8.11 Upload API

Recommended two-step upload:

1. `POST /uploads/presign` returns a short-lived signed upload URL for an authorized file category.
2. Browser uploads directly to object storage.
3. `POST /uploads/complete` validates the object metadata and associates it with a vehicle or inspection.

Alternative: upload through API with streaming and strict limits.

Requirements:
- Allowlist image formats (JPEG, PNG, WebP).
- Validate MIME and file signature; do not trust extension.
- Limit file size and dimensions.
- Generate random storage keys.
- Keep inspection and identity files private.
- Do not expose raw bucket credentials to browser.
- Remove orphaned uploads through a cleanup job.
- Consider malware scanning for identity documents and arbitrary uploads.

## 8.12 Maintenance and reports API

- `GET /admin/vehicles/:vehicleId/maintenance`
- `POST /admin/vehicles/:vehicleId/maintenance`
- `PATCH /admin/maintenance/:maintenanceId`
- `GET /admin/dashboard`
- `GET /admin/reports/bookings`
- `GET /admin/reports/revenue`
- `GET /admin/reports/vehicle-utilization`
- `GET /admin/audit-logs`

Revenue reports must distinguish collected rental revenue, deposits, refunds, unpaid balances and extra charges. A booking's total value is not the same as collected revenue.

## 8.13 API contract documentation

Maintain an OpenAPI 3.1 specification. Every endpoint must document:
- Summary and operation ID.
- Authentication requirement.
- Role/permission.
- Path/query/body schemas.
- Success response.
- Error responses.
- Idempotency behaviour.
- Rate-limit policy where relevant.
- Example payloads.
- Whether data is private or public.

Generate a browsable API reference from the OpenAPI file and keep it in `docs/API.md` or a published internal docs page.

# 9. Booking state machine

## 9.1 State diagram

```mermaid
stateDiagram-v2
    [*] --> PENDING_APPROVAL
    PENDING_APPROVAL --> AWAITING_PAYMENT: staff approves
    PENDING_APPROVAL --> REJECTED: staff rejects
    PENDING_APPROVAL --> CANCELLED: eligible cancellation
    PENDING_APPROVAL --> EXPIRED: hold expires

    AWAITING_PAYMENT --> CONFIRMED: verified payment
    AWAITING_PAYMENT --> EXPIRED: payment window expires
    AWAITING_PAYMENT --> CANCELLED: eligible cancellation

    CONFIRMED --> PICKED_UP: staff records handover
    CONFIRMED --> CANCELLED: policy allows

    PICKED_UP --> RETURN_PENDING_INSPECTION: staff records return
    RETURN_PENDING_INSPECTION --> COMPLETED: inspection/charges resolved

    REJECTED --> [*]
    CANCELLED --> [*]
    EXPIRED --> [*]
    COMPLETED --> [*]
```

If a deposit is not the full booking amount, payment state and booking state must remain separate. For example, a booking can be confirmed with a required deposit paid while a remaining balance is due later. The PRD's exact payment policy must define this before implementation.

## 9.2 State transition rules

- Only service methods may transition state.
- Every transition is validated against an explicit transition map.
- Every transition writes status history.
- Every privileged transition records actor and reason.
- A generic booking update endpoint must not accept `status`.
- A payment callback can cause a booking transition only after verified payment and policy checks.
- Background expiry job must use conditional updates so it cannot expire a booking that was paid/confirmed concurrently.

# 10. Payment integration architecture

## 10.1 Provider adapter

Keep payment provider-specific code under:

```text
modules/payments/
├── payments.routes.ts
├── payments.controller.ts
├── payments.service.ts
├── payments.validation.ts
├── payment-provider.interface.ts
└── providers/
    └── esewa/
        ├── esewa.client.ts
        ├── esewa.signature.ts
        ├── esewa.mapper.ts
        └── esewa.types.ts
```

Example interface:

```ts
export interface PaymentProvider {
  initiate(input: InitiatePaymentInput): Promise<InitiatePaymentResult>;
  verify(input: VerifyPaymentInput): Promise<VerifiedPaymentResult>;
  parseCallback(input: unknown): Promise<NormalizedPaymentEvent>;
}
```

The booking service must not know eSewa's raw payload format.

## 10.2 eSewa implementation requirements

- Confirm which current eSewa product is available for the merchant: web ePay or Intent Payment.
- Use sandbox credentials for development.
- Keep secret/access key and merchant credentials on backend only.
- Generate required signatures on the server.
- Validate signature using the exact documented signed fields and ordering/format for the chosen product.
- Verify transaction status through the official status-check mechanism.
- Match transaction reference, amount, merchant/product code and local payment attempt.
- Use callback plus status reconciliation; callback delivery alone is not sufficient.
- Handle callback replay and duplicate delivery.
- Handle delayed callback and network timeout.
- Do not assume browser success redirect means money has been received.
- Do not mix fields/endpoints from ePay and Intent Payment. They are distinct flows.
- Confirm production endpoint, callback contract, signing rules and credentials with current official merchant documentation before release.

## 10.3 Payment sequence

```mermaid
sequenceDiagram
    participant U as Customer
    participant W as Web App
    participant A as DriveNP API
    participant DB as MySQL
    participant E as eSewa

    U->>W: Click Pay
    W->>A: Create payment attempt
    A->>DB: Store INITIATED attempt
    A->>E: Initiate transaction
    E-->>A: Provider checkout/deep link
    A-->>W: Checkout URL
    W->>E: Redirect to eSewa
    U->>E: Authorize payment
    E-->>A: Signed callback
    A->>A: Verify signature and transaction
    A->>E: Status check if required
    E-->>A: Verified status
    A->>DB: Idempotently update payment + booking
    A-->>W: Booking status available
```

## 10.4 Reconciliation job

Run a worker for payment attempts that remain `INITIATED` or `PENDING` beyond a configured threshold:
- Query provider status.
- Update only if response is authenticated and matches local transaction.
- Record reconciliation attempt.
- Retry transient provider errors with exponential backoff and maximum attempts.
- Escalate unresolved payments to Admin dashboard.
- Never create a new payment attempt automatically if the prior provider transaction may have succeeded.

# 11. Background jobs and event processing

## 11.1 Required jobs

| Job | Trigger | Idempotency key |
|---|---|---|
| Expire booking holds | Every minute | `booking-expire:{bookingId}` |
| Reconcile pending payment | Scheduled | `payment-reconcile:{paymentId}:{attempt}` |
| Send notification | Outbox event | `notification:{eventId}` |
| Pickup reminder | Scheduled | `pickup-reminder:{bookingId}:{schedule}` |
| Return reminder | Scheduled | `return-reminder:{bookingId}:{schedule}` |
| Cleanup orphan uploads | Daily | `orphan-cleanup:{objectKey}` |

## 11.2 Outbox pattern

When a booking state changes:
1. Update booking and status history in a database transaction.
2. Insert an outbox event in the same transaction.
3. Worker claims pending events.
4. Worker sends email/SMS or triggers internal processing.
5. Worker marks event processed or schedules retry.

This avoids losing notifications if the API process crashes after committing a booking.

## 11.3 Job reliability

- Jobs must be safe to retry.
- Use bounded exponential backoff with jitter.
- Record attempts and last error.
- Avoid duplicate messages.
- Use a lease/lock or atomic claim operation so two workers do not process the same event simultaneously.
- Dead-letter repeatedly failing jobs for operator review.

# 12. File storage and document handling

## 12.1 Vehicle images

- Public vehicle images can be served through CDN/object storage.
- Store object key, MIME type, file size, sort order and alt text.
- Validate file signature and image dimensions.
- Resize/compress images to appropriate variants.
- Do not store image binaries in MySQL.

## 12.2 Inspection photos

- Private by default.
- Access only by customer associated with booking and authorized Staff/Admin according to policy.
- Use short-lived signed read URLs.
- Record uploader, inspection, timestamp and object key.
- Apply retention and dispute policy.

## 12.3 Driving licence documents

Only implement if required by operator policy or academic assessment:
- Store in private encrypted object storage.
- Restrict access to explicitly authorized staff.
- Keep OCR extraction results separate from original file.
- OCR output is unverified data and must be reviewed.
- Do not send documents to external AI providers without a documented legal basis, consent and data-processing review.
- Define retention and deletion.
- Do not display licence numbers in logs or ordinary admin lists.

# 13. Frontend technical requirements

## 13.1 Feature-based frontend architecture

- Keep components grouped by business feature.
- Shared UI components must not contain business-specific booking rules.
- API calls live in feature API modules, not inside large page components.
- Use React Query for server state.
- Use local component state for ephemeral UI state.
- Use Zod/React Hook Form for forms.
- Do not duplicate authoritative backend state in Redux/local storage.
- Avoid global state unless a genuine cross-feature need exists.

## 13.2 API client

One centralized API client must:
- Set base URL from environment.
- Include credentials when cookie sessions are used.
- Attach request/correlation headers if applicable.
- Normalize API errors.
- Handle session expiry consistently.
- Avoid logging passwords, tokens or sensitive payloads.
- Not automatically retry non-idempotent mutations without idempotency protection.

## 13.3 Route protection

Protected routes improve UX but are not security boundaries. Backend authorization is mandatory.

Example route groups:

```text
/
 /vehicles
 /vehicles/:vehicleId
 /login
 /register
 /my-bookings
 /my-bookings/:bookingId
 /profile

/admin
/admin/bookings
/admin/vehicles
/admin/categories
/admin/customers
/admin/payments
/admin/maintenance
/admin/reports
/admin/staff
/admin/settings
```

Staff and Admin screens should be permission-aware, not simply hidden based on a client-side role string.

## 13.4 UI states

All server-driven screens require:
- Loading state.
- Empty state.
- Error state with retry.
- Success feedback.
- Disabled/submitting state.
- Field-level validation.
- Session expiry handling.
- Permission-denied state.
- Responsive mobile layout.
- Confirmation before destructive actions.

## 13.5 Accessibility

- Semantic HTML.
- Labels associated with inputs.
- Keyboard navigation.
- Visible focus indicators.
- Sufficient colour contrast.
- Status labels not communicated by colour alone.
- Accessible modal focus management.
- Useful alt text for meaningful images.
- Form errors announced and associated with fields.

# 14. Security standards

## 14.1 Minimum security baseline

| Area | Standard |
|---|---|
| Transport | HTTPS/TLS for all deployed traffic |
| Passwords | Argon2id password hashing |
| Sessions | HttpOnly, Secure, SameSite cookies; session rotation and revocation |
| Authorization | RBAC + object-level ownership checks |
| Validation | Server-side Zod/schema validation |
| SQL | Prisma parameterization; no unsafe string-concatenated SQL |
| CSRF | CSRF protection for cookie-authenticated state-changing requests |
| CORS | Explicit allowlist of trusted frontend origins |
| Headers | Helmet/security headers and suitable CSP |
| Rate limiting | Login, password reset, booking creation, upload and payment endpoints |
| Uploads | Type/size/signature validation; private storage |
| Payments | Signature and server-side status verification; idempotency |
| Secrets | Environment/secret manager; never commit secrets |
| Logs | Redact credentials, tokens, identity data and payment details |
| Audit | Log privileged state changes and payment reconciliation |
| Backups | Encrypted backups and tested restore |
| Dependencies | Lockfile, automated vulnerability scanning and patch process |

## 14.2 OWASP risks to address

- Broken Object Level Authorization (BOLA): customer changes booking ID to access another customer's data.
- Broken Authentication: weak session lifecycle, token theft or brute force.
- Broken Object Property Level Authorization: mass assignment of role, price or status.
- Unrestricted Resource Consumption: expensive search, uploads, login abuse or chatbot calls.
- Broken Function Level Authorization: customer calls Admin routes.
- Security Misconfiguration: permissive CORS, debug mode or exposed database.
- Injection: unsafe SQL or command execution.
- SSRF: server-side requests to arbitrary URLs if URL-fetch features are added.
- Unsafe third-party API consumption: trust in unverified payment/GPS responses.

## 14.3 Authorization test matrix

| Test | Expected |
|---|---|
| Customer requests own booking | 200 |
| Customer requests another user's booking | 404 or 403, consistently |
| Customer calls vehicle create endpoint | 403 |
| Staff creates Admin user | 403 |
| Staff records pickup for confirmed booking | 200 |
| Staff records pickup for pending booking | 409 |
| Customer changes booking status through request body | 400/422; no state change |
| Customer reads private inspection photo from another booking | 404/403 |
| Unauthenticated request to `/admin/*` | 401 |

## 14.4 Data privacy

- Collect only necessary customer data.
- Explain why licence and location data are collected.
- Obtain consent where required.
- Restrict access to identity and GPS records.
- Define retention and deletion policies.
- Do not use real customer data in test fixtures.
- Do not expose personal details in URLs or logs.
- Do not send sensitive documents to AI services without approval and safeguards.
- Review Nepal's applicable privacy and electronic transaction requirements before production use. This TRD is a technical specification, not legal advice.

## 14.5 Security headers and CORS

- Use Helmet or equivalent.
- Set a restrictive Content Security Policy compatible with selected payment redirects and image hosts.
- Set `X-Content-Type-Options: nosniff`.
- Set frame protections appropriate to payment redirect flow.
- Set `Referrer-Policy`.
- Set HSTS after HTTPS is correctly configured.
- Allow only known frontend origins.
- Never use wildcard origin with credentialed cookies.
- Do not rely on CORS as authentication or authorization.

# 15. Validation and business logic standards

## 15.1 Validation boundaries

Validate:
- Route parameters.
- Query parameters.
- Request bodies.
- Uploaded file metadata.
- Provider callback schemas.
- External provider responses.

The frontend validation is for user experience. Backend validation is authoritative.

## 15.2 Money

- Use Prisma Decimal/decimal.js or another decimal-safe approach.
- Do not use `parseFloat` and binary floating-point arithmetic for authoritative prices.
- Serialize money as strings.
- Store currency code with every monetary record.
- Round only according to an explicit business rule.
- Keep deposits separate from revenue.

## 15.3 Date/time

- Require ISO 8601 timestamps with timezone.
- Convert to UTC at API boundary.
- Display in `Asia/Kathmandu`.
- Reject invalid or ambiguous timestamps.
- Require `returnAt > pickupAt`.
- Define billing-day and grace-period logic centrally in pricing service.
- Test daylight/timezone conversion even though Nepal currently does not use seasonal clock changes.

## 15.4 State transitions

Use explicit transition functions, for example:

```ts
const allowedTransitions = {
  PENDING_APPROVAL: ["AWAITING_PAYMENT", "REJECTED", "CANCELLED", "EXPIRED"],
  AWAITING_PAYMENT: ["CONFIRMED", "CANCELLED", "EXPIRED"],
  CONFIRMED: ["PICKED_UP", "CANCELLED"],
  PICKED_UP: ["RETURN_PENDING_INSPECTION"],
  RETURN_PENDING_INSPECTION: ["COMPLETED"],
  REJECTED: [],
  CANCELLED: [],
  EXPIRED: [],
  COMPLETED: []
} as const;
```

The transition list must be aligned with actual deposit, refund and operator policies before coding.

# 16. Observability and operational requirements

## 16.1 Logging

Use structured JSON logs with:
- Timestamp.
- Level.
- Environment.
- Request ID.
- Route/operation.
- Actor ID where safe.
- Duration.
- Result/status.
- Error code.

Do not log:
- Passwords.
- Cookies or authorization headers.
- Full payment signatures/secrets.
- Full licence documents or numbers.
- Unnecessary location histories.
- Raw private customer notes.

## 16.2 Monitoring

Monitor:
- API error rate.
- API latency.
- Database connection pool and query latency.
- Failed background jobs.
- Payment attempts stuck pending.
- Payment callback verification failures.
- Booking conflict rate.
- Object storage upload failures.
- Disk/memory/CPU and service availability.

## 16.3 Health endpoints

- `GET /health/live`: process is running.
- `GET /health/ready`: API can access required dependencies.
- Do not expose internal secrets or detailed infrastructure information in public health output.

## 16.4 Backups

- Daily database backup at minimum for MVP.
- Encrypt backup at rest and during transfer.
- Restrict backup access.
- Retain according to a documented policy.
- Test restore into a separate environment.
- Document recovery point objective (RPO) and recovery time objective (RTO) appropriate to project scale.

# 17. Testing requirements

## 17.1 Unit tests

Required:
- Price calculation.
- Billing unit rounding.
- Date overlap calculation.
- Hold expiry.
- Booking transition policy.
- Cancellation/refund calculation.
- Payment status mapping.
- Permission policies.
- File validation.
- Notification deduplication.

## 17.2 Integration tests

Required:
- Registration/login/logout.
- Profile ownership.
- Vehicle CRUD.
- Vehicle search and availability.
- Booking creation transaction.
- Concurrent booking attempts.
- Booking approval/rejection/cancellation/expiry.
- eSewa signature and status verification using sandbox/mocks.
- Duplicate callback processing.
- Pickup/return inspection.
- Maintenance availability block.
- Report totals and revenue reconciliation.
- Upload authorization.

## 17.3 Concurrency test

Test at least 20 concurrent requests attempting to reserve the same vehicle and overlapping interval.

Acceptance:
- At most one active booking/hold is created for the interval.
- All other conflicting requests receive a conflict response.
- No partial booking/history rows remain after rollback.
- Database remains consistent.

## 17.4 End-to-end tests

1. Customer registers.
2. Customer logs in.
3. Customer searches by dates.
4. Customer opens a vehicle.
5. Customer receives quote.
6. Customer requests booking.
7. Staff approves booking.
8. Customer completes sandbox payment.
9. Server verifies payment.
10. Booking becomes confirmed.
11. Staff records pickup.
12. Staff records return.
13. Booking is completed.
14. Customer submits review.
15. Admin sees correct booking/payment/revenue report.

## 17.5 Security tests

- IDOR/BOLA tests.
- Role escalation/mass assignment.
- Session expiry and logout.
- CSRF where cookie auth is used.
- CORS allowlist.
- Rate limiting.
- File upload validation.
- Callback replay.
- Secrets scan.
- Dependency audit.
- SQL injection checks.
- XSS checks.
- Admin action audit trail.

## 17.6 Test data

Use synthetic seed data:
- One Admin.
- Two Staff.
- Several Customers.
- 10–20 vehicles across categories.
- Different booking states.
- Successful, failed and pending payment attempts.
- Maintenance blocks.
- Pickup/return inspections.

Seed credentials must be development-only and documented. Never ship a known default Admin password to production.

# 18. Deployment and CI/CD

## 18.1 Environments

| Environment | Purpose | Data |
|---|---|---|
| Local | Development | Synthetic |
| Test/CI | Automated tests | Synthetic disposable |
| Staging | End-to-end and integration testing | Synthetic or masked |
| Production | Real operation | Real, protected |

## 18.2 CI pipeline

On every pull request:
1. Install dependencies from lockfile.
2. Run formatting/lint.
3. Run TypeScript type check.
4. Validate Prisma schema.
5. Run unit tests.
6. Run integration tests against disposable MySQL.
7. Build frontend and backend.
8. Run dependency and secret scans.
9. Require review before merge.

On release:
1. Build immutable artifacts.
2. Apply reviewed database migrations.
3. Deploy API and worker.
4. Deploy frontend.
5. Run health checks and smoke tests.
6. Verify payment sandbox/production configuration.
7. Monitor errors and rollback if required.

## 18.3 Environment variables

Backend `.env.example`:

```env
NODE_ENV=development
PORT=5000
APP_URL=http://localhost:5173
API_URL=http://localhost:5000
DATABASE_URL=mysql://user:password@localhost:3306/drivenp

SESSION_SECRET=replace-with-long-random-secret
SESSION_COOKIE_NAME=drivenp_session
SESSION_MAX_AGE_SECONDS=604800

STORAGE_ENDPOINT=
STORAGE_BUCKET=
STORAGE_REGION=
STORAGE_ACCESS_KEY_ID=
STORAGE_SECRET_ACCESS_KEY=

ESEWA_ENV=sandbox
ESEWA_PRODUCT_CODE=
ESEWA_SECRET_KEY=
ESEWA_SUCCESS_URL=http://localhost:5173/payment/success
ESEWA_FAILURE_URL=http://localhost:5173/payment/failure
ESEWA_CALLBACK_URL=http://localhost:5000/api/v1/payments/esewa/callback

EMAIL_PROVIDER=
EMAIL_FROM=
EMAIL_API_KEY=

FRONTEND_ORIGINS=http://localhost:5173
```

Frontend `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
VITE_MAP_TILE_URL=
VITE_APP_NAME=DriveNP
```

Never commit real `.env` files. Frontend variables are public at build time; never put secrets in `VITE_` variables.

## 18.4 Migration policy

- Create migration for every schema change.
- Review generated SQL before applying.
- Back up production before destructive migration.
- Prefer additive migration, backfill, then removal in separate releases.
- Do not edit an already-applied production migration.
- Test migration against a copy of realistic schema/data.
- Never run destructive reset commands in production.

# 19. Performance and scalability requirements

MVP targets:
- Common read endpoints: p95 under 2.5 seconds under agreed test load, excluding external provider latency.
- Paginated results for lists.
- Maximum API page size 100.
- Avoid N+1 database queries.
- Add indexes based on query plans.
- Resize images and serve via CDN/object storage.
- Use bounded connection pools.
- Add rate limits to expensive endpoints.
- Cache public category data and other low-change public content where useful.
- Do not cache private booking/payment responses across users.
- Use database-backed worker/outbox for slow external calls.

Do not add Redis, Elasticsearch, Kafka or microservices unless measured requirements justify them. They are not MVP dependencies.

# 20. GPS and AI extension architecture

## 20.1 GPS extension

GPS integration requires:
- Identified tracker hardware.
- Device/provider protocol.
- Authenticated ingestion endpoint or provider webhook.
- Device-to-vehicle mapping.
- Timestamp and coordinate validation.
- Replay protection.
- Stale-data detection.
- Retention policy.
- Access controls.
- Map tile provider and licensing review.

Leaflet renders map data; it does not produce GPS coordinates. If no tracker is available, build a simulator that sends clearly marked test points.

Suggested later API:
- `POST /integrations/gps/:provider/events`
- `GET /admin/vehicles/:vehicleId/location`
- `GET /admin/vehicles/:vehicleId/trips`
- `POST /admin/geofences`
- `GET /admin/geofence-events`

## 20.2 AI extension

Keep AI outside the critical booking/payment path.

Possible architecture:

```text
DriveNP API
   |
AI adapter
   |
Python FastAPI service
   |
Recommendation / OCR / chatbot modules
```

Rules:
- AI service receives only necessary data.
- No payment credentials or session tokens are sent.
- AI cannot change booking/payment state.
- AI recommendations are advisory.
- Chatbot must retrieve current availability/prices from core API tools, not invent them.
- OCR results require human review.
- Fraud alerts must be explainable and reviewed by staff.
- Demand forecasting requires sufficient historical data.
- Dynamic pricing suggestions require Admin approval and caps.

# 21. Implementation sequence and technical milestones

| Phase | Backend | Frontend | Exit criteria |
|---|---|---|---|
| 0. Foundation | Express, config, MySQL, Prisma, logging, validation | Vite, router, design system, API client | Local environment and CI pass |
| 1. Auth | Registration, login, sessions, RBAC | Login/register/profile | Role and ownership tests pass |
| 2. Fleet | Category/vehicle CRUD, image storage | Public listing, filters, vehicle detail, admin fleet | Vehicle workflow works |
| 3. Availability | Availability service, pricing engine, quote API | Date search and quote UI | Correct overlap and price tests |
| 4. Booking | Transactional create, state machine, cancellation, expiry | Booking request/history/detail | Concurrent booking tests pass |
| 5. Payment | eSewa adapter, callback verification, reconciliation | Checkout and payment result | Sandbox payment verified end-to-end |
| 6. Operations | Pickup/return, inspection, maintenance | Staff booking and inspection screens | Full rental lifecycle works |
| 7. Admin | Dashboard, reports, audit, notifications | Admin dashboard and reports | Totals reconcile |
| 8. Advanced | Optional one GPS or AI feature | Corresponding screen | Bounded feature demonstrated |
| 9. Release | Hardening, backups, monitoring | Responsive/accessibility QA | Release checklist passes |

## 21.1 Recommended first vertical slice

Build one complete journey before broadening:
- Seed one vehicle.
- Customer logs in.
- Customer selects dates.
- API calculates quote.
- Customer creates booking.
- Staff approves.
- Payment sandbox flow completes.
- Staff records pickup and return.
- Admin sees the completed booking.

This validates the architecture and data model early.

# 22. Definition of technical completion

A feature is technically complete only when:
- API contract is documented.
- Request validation is implemented.
- Role and resource ownership are enforced.
- Business logic is in service layer.
- Database constraints/migrations are committed.
- Important unit and integration tests pass.
- Loading, empty, error and success UI states exist.
- Sensitive data is not logged or exposed.
- Audit events are present for privileged actions.
- Mobile and desktop layouts are tested.
- Deployment configuration is updated.
- Feature works in staging.

# 23. Open technical decisions

The following need confirmation before implementation begins:

1. Confirm the exact frontend setup: React + Vite or another existing React framework.
2. Confirm Prisma ORM 7 version and MySQL server version.
3. Confirm session-cookie implementation and hosting domain topology.
4. Confirm eSewa product: ePay web checkout or Intent Payment, including merchant test credentials.
5. Confirm object storage provider.
6. Confirm whether licence documents are required for MVP.
7. Confirm whether real GPS hardware exists.
8. Confirm whether an AI feature is mandatory for academic grading.
9. Confirm deployment provider and database backup capability.
10. Confirm booking approval/payment policy and pricing rules with the operator.

# 24. Official technical references

These references should be checked again when implementation begins because provider APIs and software versions can change.

1. **eSewa Developer Documentation — Intent Payment:** payment initiation, callback and transaction status verification.  
   https://developer.esewa.com.np/pages/Intent
2. **eSewa Developer Documentation — Introduction:** merchant integration overview.  
   https://developer.esewa.com.np/pages/Introduction
3. **Prisma ORM documentation:** typed data access and migration concepts.  
   https://www.prisma.io/docs/orm
4. **Prisma transactions documentation:** transaction design and retry considerations.  
   https://www.prisma.io/docs/orm/fundamentals/transactions
5. **Prisma MySQL connector/version notes:** confirm compatibility and feature support for the selected release.  
   https://www.prisma.io/docs/orm/v6/overview/databases/mysql
6. **OWASP API Security Top 10 (2023):** API authorization and resource-consumption risks.  
   https://owasp.org/API-Security/editions/2023/en/0x00-header/
7. **OWASP Password Storage Cheat Sheet:** password hashing guidance.  
   https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
8. **OWASP File Upload Cheat Sheet:** safe upload handling.  
   https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
9. **OWASP Session Management Cheat Sheet:** secure session lifecycle.  
   https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
10. **OWASP CSRF Prevention Cheat Sheet:** CSRF controls for cookie-authenticated applications.  
    https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html

---

# Final engineering recommendation

Build DriveNP as a modular monolith with React + TypeScript, Express + TypeScript, MySQL and Prisma ORM 7. Implement the rental lifecycle first. Keep eSewa behind a payment adapter, use transactional booking creation with a vehicle-row lock, and make all role and ownership checks on the server.

Do not begin with GPS, OCR, forecasting or a chatbot. First prove that a customer can reserve a vehicle without double booking, pay safely, receive the vehicle, return it and obtain an accurate record. That is the core product. Advanced features should be added only after this workflow is reliable.

**Document status:** Ready to guide architecture and initial implementation. The complete Prisma schema, exact eSewa payload contract, hosting topology and business-policy constants must be finalized against the selected provider accounts and confirmed operating rules before production deployment.