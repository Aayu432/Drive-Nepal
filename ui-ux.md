# DriveNP — UI/UX Design & Frontend Experience Specification

**Document:** `DriveNP_UI_UX_Specification_v1.0.md`  
**Version:** 1.0  
**Date:** 30 December 2026  
**Status:** Design and frontend implementation baseline  
**Product:** DriveNP — AI-Powered and GPS-Based Vehicle Rental Management System  
**Platform:** Responsive web application  
**Primary market:** Nepal  
**Primary currency:** NPR  
**Design approach:** Professional, conversion-focused, operationally efficient, accessible and production-ready

---

# 1. Purpose

This document defines the complete user experience, visual design system, responsive layouts, interactions, animation standards, frontend architecture and quality requirements for DriveNP.

It is intended for:

- UI/UX designers creating the complete Figma design.
- Frontend developers implementing the approved screens.
- Developers using AI coding tools to generate or refine frontend code.
- Reviewers checking whether the implementation meets professional product standards.

The goal is not simply to create attractive screens. The goal is to create a reliable vehicle-rental product that customers can understand and use confidently, while allowing rental staff and administrators to operate the business efficiently.

**Design quality principle:** Every screen must look intentionally designed, behave consistently, communicate its state clearly and solve a real user problem.

A page is not complete just because its default state looks good in a screenshot.

# 2. Product understanding and design constraints

## 2.1 Product scope

DriveNP is a web-based vehicle rental platform for one rental operator in its initial release.

The product has three user roles:

| Role | Primary responsibility |
|---|---|
| Customer | Discover vehicles, request bookings, pay and manage rentals |
| Staff | Handle bookings, vehicle handovers, returns and inspections |
| Admin | Manage the fleet, staff, pricing, payments, settings and reports |

The first release focuses on self-drive rentals.

The application must support:

- Vehicle discovery and search.
- Availability based on pickup and return date/time.
- Vehicle detail and specifications.
- Server-generated rental price quotations.
- Customer registration and authentication.
- Driving licence document submission where required.
- Booking requests and booking status tracking.
- eSewa payment.
- Customer booking history and cancellation according to policy.
- Staff booking approval and operational management.
- Vehicle pickup and return.
- Vehicle condition inspections with photos and notes.
- Maintenance management.
- Reviews after eligible completed rentals.
- Revenue and operational reports.
- Notifications and audit-related operational visibility.

## 2.2 Features that must not distort the MVP design

The following features are extensions, not reasons to complicate the primary booking journey:

- Live GPS tracking.
- Geofencing.
- AI recommendations.
- AI-based pricing.
- Demand forecasting.
- Driving licence OCR.
- Fraud detection.
- AI chatbot.
- Advanced telematics.

Design the architecture so these can be added later.

For example, the vehicle detail page may eventually display a recommendation section, but vehicle discovery must remain useful without AI.

GPS screens must distinguish real device data from simulated demonstration data. Never display a simulated location as genuine live tracking.

## 2.3 Important product assumptions

The UI must reflect these current assumptions:

1. DriveNP is a single-operator rental system, not a multi-vendor marketplace.
2. Rental prices are displayed in NPR.
3. English is the required MVP language.
4. The first payment integration is eSewa.
5. Customers submit booking requests; operator approval and payment follow the approved booking policy.
6. The system must not promise instant confirmation unless the backend confirms that state.
7. The customer sees only their own bookings, payments and documents.
8. Staff and Admin have separate permissions.
9. The application is responsive web, not a native mobile application.

Business rules such as deposit amount, cancellation charges, minimum renter age, mileage limits and late fees must be supplied by the operator. Designers must not invent them.

# 3. Design research and reference direction

Use established rental experiences as references for interaction patterns, not as templates to copy.

## 3.1 Reference platforms

### A. SIXT — Booking structure and premium vehicle presentation

Reference: https://www.sixt.com/

Useful patterns:

- Search form prominently placed.
- Pickup and return dates clearly separated.
- Clear vehicle-selection process.
- Strong vehicle imagery.
- Distinct pricing and rental options.
- Booking details presented in a structured sequence.
- Clear confirmation and booking management.

Apply to DriveNP:

- Keep the search experience immediately understandable.
- Show pickup and return information consistently.
- Make vehicle comparison straightforward.
- Display the complete price before the user commits.
- Avoid hiding important conditions behind small links.

Do not copy:

- International airport-focused assumptions.
- Membership pricing complexity.
- Features not supported by DriveNP's operator.
- Unnecessary premium marketing sections.

### B. Turo — Vehicle discovery and trust

Reference: https://turo.com/

Useful patterns:

- Image-led vehicle cards.
- Vehicle-specific information.
- Reviews and ratings.
- Clear rental information.
- Strong visual hierarchy.
- Search and filtering.

Apply to DriveNP:

- Use high-quality, consistent vehicle photography.
- Make vehicle specifications easy to scan.
- Present reviews only when genuine reviews exist.
- Show clear rental policies and operator information.
- Make the exact vehicle and availability information understandable.

Do not copy:

- Multi-host marketplace workflows.
- Host onboarding.
- Delivery and marketplace features unless separately approved.

### C. SIXT redesign case study

Reference: https://www.netbramha.com/work/sixt-redesign-case-study

Useful design lessons:

- Responsive experiences should feel coherent across screen sizes.
- Vehicle imagery should support selection, not overwhelm the information.
- Pickup and booking interactions deserve careful UX attention.
- A consistent component system is necessary for scaling the experience.

## 3.2 Reference review rules

Before designing a major screen:

1. Review at least two relevant products or established interfaces.
2. Identify the user problem each reference solves.
3. Separate useful interaction patterns from visual styling.
4. Compare the reference with DriveNP's actual business rules.
5. Create an original design that fits DriveNP.
6. Record the reason for important design decisions.

Never reproduce another company's exact page, branding, illustrations or distinctive layout.

## 3.3 Visual direction

DriveNP should feel like a reliable modern mobility and rental product.

The design should communicate:

- Trust.
- Clarity.
- Professionalism.
- Operational reliability.
- Transparency in pricing.
- Ease of booking.

Avoid making the interface look like:

- A generic AI-generated SaaS dashboard.
- A cryptocurrency dashboard.
- A car dealership landing page.
- A flashy gaming interface.
- A template filled with gradients and glass cards.
- A marketing website with no usable booking workflow.

# 4. Information architecture

## 4.1 Public website

```text
/
├── Home
├── Vehicles
│   └── Vehicle Details
├── How It Works
├── About
├── Contact
├── FAQ
├── Login
├── Register
├── Forgot Password
├── Privacy Policy
└── Terms and Conditions
```

## 4.2 Customer application

```text
/account
├── Dashboard
├── My Bookings
│   └── Booking Details
├── Payments
│   └── Payment Details
├── Documents
├── Profile
├── Notifications
├── Reviews
└── Support
```

## 4.3 Staff application

```text
/staff
├── Dashboard
├── Booking Operations
│   └── Booking Details
├── Upcoming Pickups
├── Active Rentals
├── Upcoming Returns
├── Vehicle Inspections
│   └── Inspection Details
├── Vehicles
├── Maintenance
├── Customers
└── Notifications
```

## 4.4 Admin application

```text
/admin
├── Dashboard
├── Vehicles
│   ├── Vehicle List
│   ├── Add Vehicle
│   ├── Edit Vehicle
│   └── Vehicle Details
├── Categories
├── Bookings
│   └── Booking Details
├── Customers
│   └── Customer Details
├── Staff
├── Payments
│   ├── Payment Transactions
│   └── Reconciliation
├── Pickups and Returns
├── Inspections
├── Maintenance
├── Reviews
├── Reports
├── Notifications
├── Pricing and Policies
├── Settings
└── Audit Logs
```

Do not place every management feature on one extremely long dashboard page.

Use meaningful navigation groups and separate workflows.

# 5. Global visual design system

## 5.1 Brand direction

Create a professional DriveNP visual identity.

Recommended direction:

- Deep navy as the primary brand foundation.
- Blue or teal as the interactive accent.
- Neutral backgrounds.
- Restrained green for successful states.
- Amber for warnings.
- Red for destructive or critical states.

The final palette must be checked for contrast before approval.

Avoid using too many accent colors.

## 5.2 Color tokens

The following are proposed starting tokens. They must be checked against the actual logo and accessibility contrast requirements before being finalized.

| Token | Suggested value | Purpose |
|---|---|---|
| Primary 950 | `#10243A` | Dark brand surfaces |
| Primary 900 | `#17324D` | Primary navigation and emphasis |
| Primary 700 | `#245C82` | Interactive brand elements |
| Accent 600 | `#087E8B` | Secondary accent |
| Accent 500 | `#0E98A5` | Selected interactive highlights |
| Background | `#F7F9FC` | Main application background |
| Surface | `#FFFFFF` | Cards and panels |
| Text primary | `#17212F` | Main text |
| Text secondary | `#667085` | Supporting text |
| Border | `#E4E8EF` | Dividers and outlines |
| Success | `#16834A` | Successful states |
| Warning | `#B76A0B` | Warning states |
| Danger | `#C53B3B` | Errors and destructive actions |
| Info | `#2869B0` | Informational states |

### Color usage rules

- Use primary colors for brand identity and important actions.
- Use neutral surfaces for most content.
- Do not make every card colorful.
- Do not use red and green as the only way to communicate state.
- Always pair status colors with labels or icons.
- Avoid gradients as the default background treatment.

## 5.3 Typography

Recommended typefaces:

- **Inter** for primary UI typography.
- **Inter** for form fields, tables and dashboard content.
- A restrained display weight for major marketing headings.

Use one main type family wherever possible.

Suggested typography scale:

| Style | Size | Weight |
|---|---:|---:|
| Display | 48–60px | 650–750 |
| H1 | 36–44px | 650–700 |
| H2 | 28–32px | 600–700 |
| H3 | 22–24px | 600 |
| H4 | 18–20px | 600 |
| Body large | 16–18px | 400–500 |
| Body | 14–16px | 400 |
| Label | 13–14px | 500–600 |
| Caption | 12px | 400–500 |

Rules:

- Use readable line heights.
- Avoid excessively thin text.
- Do not use 11px text for important information.
- Keep headings concise.
- Use tabular numerals for prices, totals and report figures.
- Use consistent capitalization.
- Do not use multiple unrelated font families.

## 5.4 Spacing system

Use a consistent 4px-based spacing scale.

| Token | Value |
|---|---:|
| 1 | 4px |
| 2 | 8px |
| 3 | 12px |
| 4 | 16px |
| 5 | 20px |
| 6 | 24px |
| 8 | 32px |
| 10 | 40px |
| 12 | 48px |
| 16 | 64px |
| 20 | 80px |

Avoid arbitrary spacing values throughout the interface.

## 5.5 Border radius

| Component | Radius |
|---|---:|
| Small input | 8px |
| Button | 8–10px |
| Standard card | 12px |
| Large panel | 16px |
| Modal | 16px |
| Large marketing section | 20px |

Do not round every element excessively.

## 5.6 Shadows

Use subtle elevation.

- Default cards: minimal or no shadow.
- Hovered cards: slightly stronger shadow or border.
- Dropdowns: moderate elevation.
- Modals: clear separation from background.
- Floating controls: subtle shadow.

Avoid large blurred shadows around every component.

## 5.7 Icons

Use one consistent icon library, preferably Lucide.

Rules:

- Use icons with clear meaning.
- Use consistent stroke width.
- Use labels for important navigation items.
- Do not use emojis as application icons.
- Do not use different icon families on the same screen.
- Use tooltips for icon-only desktop controls.
- Ensure icon-only buttons have accessible names.

# 6. Layout and responsive design

## 6.1 Breakpoints

Use the following design breakpoints as a baseline:

| Device | Width |
|---|---|
| Small mobile | 320–374px |
| Mobile | 375–767px |
| Tablet | 768–1023px |
| Laptop | 1024–1279px |
| Desktop | 1280–1535px |
| Large desktop | 1536px and above |

These are layout targets, not rigid device categories.

Test intermediate widths too.

## 6.2 Public website layout

Desktop:

- Centered content container.
- Maximum content width around 1200–1280px.
- Consistent section spacing.
- Full-width hero background only where useful.
- Navigation and search form should remain visually distinct.

Mobile:

- Compact header.
- Clear navigation menu.
- Single-column content.
- Search fields stacked vertically.
- Readable vehicle cards.
- No horizontal overflow.
- Sticky actions only when they provide a real benefit.

## 6.3 Dashboard layout

Desktop:

- Fixed or collapsible sidebar.
- Main content area.
- Top navigation with page context.
- User profile and notifications.
- Consistent page header.
- Main content grid.

Tablet:

- Collapsible sidebar or drawer.
- More compact tables.
- Reduced dashboard column count.

Mobile:

- Drawer navigation or compact bottom navigation where appropriate.
- Single-column KPI cards.
- Tables converted into readable cards or controlled horizontal scrolling.
- Important actions remain reachable.
- Filters presented in a drawer or sheet.
- Forms use full available width.

Never simply shrink a desktop dashboard to fit mobile.

# 7. Public website screen specifications

## 7.1 Homepage

### Objective

Help a visitor understand DriveNP and begin searching for an available vehicle.

### Required sections

1. Header and navigation.
2. Hero section.
3. Vehicle search form.
4. Featured vehicles.
5. Vehicle categories.
6. How it works.
7. Why choose DriveNP.
8. Trust and safety information.
9. Genuine customer reviews, when available.
10. FAQ.
11. Contact or booking CTA.
12. Footer.

### Hero design

Use a strong, concise headline.

Suggested direction:

**Find the right vehicle for your next journey.**

Supporting copy should explain the service clearly.

Primary action: `Explore Vehicles`

Secondary action: `How It Works`

Use a high-quality vehicle image or a carefully art-directed vehicle composition.

Do not use random AI-generated car imagery that misrepresents the actual rental fleet.

### Search form

Fields:

- Pickup location.
- Pickup date.
- Pickup time.
- Return date.
- Return time.

Primary button: `Search Vehicles`

The search form must validate:

- Required location.
- Valid pickup date.
- Return after pickup.
- Valid time range.
- Supported booking duration.

Display validation near the relevant field.

If a visitor submits an invalid date range, explain the problem instead of silently clearing the form.

### Featured vehicle cards

Each card should show:

- Vehicle image.
- Vehicle name.
- Category.
- Transmission.
- Fuel type.
- Seating capacity.
- Daily rental rate.
- Availability or availability action.
- View Details action.

Do not show false ratings or invented reviews.

### Homepage animation

- Hero content: subtle entrance.
- Search panel: small fade and upward movement.
- Vehicle cards: restrained staggered entrance.
- Section reveals: only when useful.
- CTA hover: subtle color and elevation changes.

Do not animate every paragraph and icon independently.

## 7.2 Vehicle discovery page

### Objective

Allow users to compare available vehicles efficiently.

### Desktop layout

- Page heading.
- Search summary.
- Filter sidebar.
- Vehicle results.
- Sort control.
- Result count.
- Pagination or load-more interaction.

### Mobile layout

- Search summary.
- Filter button.
- Sort control.
- Vehicle list.
- Filter drawer.

### Filters

Only include filters supported by the backend:

- Category.
- Brand.
- Price range.
- Transmission.
- Fuel type.
- Seating capacity.
- Availability.

Avoid filters that do not correspond to real stored data.

### Sorting

Possible options:

- Recommended.
- Price: low to high.
- Price: high to low.
- Newest, if the data supports it.

### Result states

Must include:

- Initial loading.
- Loading more.
- Results found.
- No results.
- API failure.
- Invalid search parameters.
- Expired availability or changed search results.

A no-results page should suggest changing dates or removing filters.

It must not imply that a vehicle is available when the availability API has failed.

## 7.3 Vehicle details page

### Objective

Give the customer enough information to decide whether to request a rental.

### Layout

1. Breadcrumb.
2. Vehicle title.
3. Image gallery.
4. Key specifications.
5. Rental rate.
6. Availability and date selection.
7. Price estimate.
8. Rental requirements.
9. Vehicle description.
10. Pickup and return information.
11. Reviews, if available.
12. Related vehicles.

### Image gallery

- Large primary image.
- Supporting thumbnails.
- Full-screen gallery.
- Image loading placeholder.
- Fallback image.
- Proper alt text.

Images must be real vehicle photos or clearly identified demonstration content.

### Vehicle information

Display only verified information:

- Brand and model.
- Vehicle category.
- Transmission.
- Fuel type.
- Seating capacity.
- Registration or identification information only where appropriate.
- Rental location.
- Rental rate.
- Mileage and fuel policy if defined.
- Availability.

### Pricing panel

Show:

- Rental duration.
- Daily or applicable rate.
- Base rental amount.
- Deposit.
- Applicable fees or taxes.
- Discounts, if approved.
- Total amount.
- Amount payable now.
- Remaining amount, if applicable.

The frontend must display the server-generated quote.

Never calculate the authoritative booking price only in the browser.

### Sticky booking panel

Desktop: sticky summary within the page layout.

Mobile: compact bottom booking action, with enough room for browser controls and safe areas.

The sticky action must not hide important page content or keyboard focus.

## 7.4 Authentication pages

Screens:

- Login.
- Registration.
- Forgot password.
- Reset password.
- Verification state, if required.

Design principles:

- Simple forms.
- Clear labels.
- Password visibility toggle.
- Inline validation.
- Loading and disabled button states.
- Clear authentication error messages.
- Accessible keyboard navigation.

Never reveal whether an email exists through an unsafe account-enumeration message.

## 7.5 Booking journey

The booking journey must be clear and predictable.

Recommended visual steps:

1. Review vehicle and dates.
2. Confirm customer information.
3. Review rental price and conditions.
4. Submit booking request.
5. Wait for operator decision, where required.
6. Pay through eSewa when payment becomes available.
7. View confirmed booking details.

The UI must reflect the backend's actual state machine.

Do not visually treat a pending booking as confirmed.

### Booking summary

Always show:

- Vehicle.
- Pickup location.
- Pickup date/time.
- Return date/time.
- Rental duration.
- Itemized price.
- Deposit and amount due.
- Cancellation terms.
- Required customer actions.

### Booking confirmation

Display a clear confirmation only after the backend confirms the relevant state.

Include:

- Booking reference.
- Current booking status.
- Vehicle.
- Pickup and return information.
- Payment summary.
- Next steps.
- Contact information.

## 7.6 eSewa payment screens

Screens and states:

- Payment instructions.
- Redirect or payment handoff.
- Payment pending.
- Payment successful.
- Payment failed.
- Payment expired.
- Verification in progress.
- Payment status unknown.
- Retry payment, when allowed.
- Payment history.

Important:

The browser returning to a success URL does not prove that a payment succeeded.

The backend must verify the payment. The frontend must show the authoritative result returned by the backend.

If payment verification is pending, show:

`We're confirming your payment. Please don't make another payment until the status is updated.`

Prevent accidental duplicate submissions.

## 7.7 Customer dashboard

### Dashboard overview

Show:

- Welcome message.
- Upcoming rental.
- Active rental, if any.
- Pending actions.
- Recent booking history.
- Payment status.
- Notifications.

Avoid displaying irrelevant business KPIs to customers.

### My bookings

Use:

- Booking reference.
- Vehicle.
- Rental dates.
- Booking status.
- Payment status.
- Total amount.
- View details action.

Provide status filters.

### Booking details

Include:

- Booking timeline.
- Vehicle information.
- Pickup and return details.
- Payment transactions.
- Price summary.
- Cancellation eligibility.
- Customer support information.

### Documents

If driving licence upload is required:

- Explain accepted document formats.
- Provide upload progress.
- Display review status.
- Allow replacement only where policy permits.
- Never expose private documents through public URLs.

### Profile

Allow users to manage:

- Name.
- Phone number.
- Email where supported.
- Profile details.
- Password.
- Notification preferences.

Do not expose internal administrative fields.

# 8. Staff application design

The staff interface should optimize daily operational tasks, not marketing aesthetics.

## 8.1 Staff dashboard

Show operational information:

- Pending booking requests.
- Today's pickups.
- Active rentals.
- Today's returns.
- Overdue rentals.
- Vehicles under maintenance.
- Recent operational activity.

Use clear numbers and labels.

Each KPI should link to the corresponding task or filtered list.

Do not use decorative charts that provide no operational value.

## 8.2 Booking operations

The booking list should support:

- Search by booking reference.
- Search by customer.
- Date filtering.
- Status filtering.
- Pickup-time sorting.
- View booking details.
- Allowed status transitions.

The booking details page should display:

- Customer information needed for the rental.
- Vehicle.
- Rental period.
- Price and payment status.
- Licence review status where applicable.
- Booking timeline.
- Staff notes.
- Available actions.

Actions must reflect permissions and current booking state.

## 8.3 Pickup workflow

Design a guided pickup process:

1. Open booking.
2. Verify customer identity and required documents.
3. Confirm payment and rental eligibility.
4. Record vehicle condition.
5. Capture required inspection photos.
6. Record odometer reading.
7. Record fuel level if policy requires it.
8. Confirm handover.
9. Show successful pickup record.

The interface must prevent the staff member from accidentally marking pickup complete before required steps are finished.

## 8.4 Return workflow

Design a guided return process:

1. Select active rental.
2. Record return time.
3. Record odometer reading.
4. Record fuel level if applicable.
5. Capture condition photos.
6. Record damage or notes.
7. Calculate additional charges through the backend.
8. Review outstanding balance or refund.
9. Confirm return.
10. Show completed return record.

Do not automatically classify a vehicle as available if it is blocked for maintenance or another operational reason.

## 8.5 Inspection interface

Include:

- Before-rental inspection.
- After-rental inspection.
- Vehicle photos.
- Damage location or notes.
- Odometer reading.
- Fuel information.
- Staff identity.
- Timestamp.
- Inspection status.

The UI should make before-and-after records easy to compare.

Photo upload should show progress, retry and failure states.

# 9. Admin application design

## 9.1 Admin dashboard

The dashboard should provide a useful operational overview.

Recommended sections:

### KPI cards

- Total vehicles.
- Available vehicles.
- Active rentals.
- Pending bookings.
- Total bookings in selected period.
- Revenue in selected period.

Only display metrics that the backend actually calculates.

### Charts

Potential charts:

- Bookings over time.
- Revenue over time.
- Vehicle utilization.
- Booking status distribution.

Charts must have:

- Clear titles.
- Date ranges.
- Axis labels.
- Tooltips.
- Empty states.
- Responsive layout.
- Accessible text alternatives.

Do not display fabricated sample data in production.

## 9.2 Vehicle management

Screens:

- Vehicle list.
- Add vehicle.
- Edit vehicle.
- Vehicle details.
- Maintenance history.

Vehicle table columns:

- Image.
- Vehicle.
- Category.
- Registration identifier.
- Daily rate.
- Operational status.
- Availability.
- Actions.

Add/edit form groups:

1. Basic information.
2. Specifications.
3. Rental pricing.
4. Location.
5. Images.
6. Description.
7. Operational status.

Use field-level validation.

Warn before navigating away with unsaved changes.

## 9.3 Booking management

Include:

- Booking table.
- Booking details.
- Status history.
- Payment summary.
- Customer information.
- Approval/rejection actions.
- Cancellation details.
- Pickup and return records.

Approval and rejection must require a clear confirmation.

Rejection should request a reason where the business policy requires one.

## 9.4 Customer management

Show only information required for administration.

Features:

- Customer search.
- Booking history.
- Document review status.
- Contact information.
- Account status.
- Relevant operational notes.

Restrict access to sensitive customer data based on role.

## 9.5 Staff management

Admin can:

- View staff.
- Add staff.
- Edit permitted details.
- Assign roles.
- Deactivate accounts.
- Review relevant activity.

High-risk actions require confirmation.

Do not allow Staff to grant themselves Admin permissions.

## 9.6 Payments and reconciliation

Show:

- Payment reference.
- Booking reference.
- Customer.
- Amount.
- Payment provider.
- Payment status.
- Transaction date.
- Verification status.

Separate payment transaction facts from administrative annotations.

Do not provide an interface that allows staff to arbitrarily mark an eSewa transaction as successful.

## 9.7 Maintenance management

Include:

- Vehicle.
- Maintenance type.
- Reported issue.
- Start date.
- Expected completion.
- Actual completion.
- Cost.
- Notes.
- Operational status.

Vehicles under maintenance must not appear as available for new bookings.

## 9.8 Reports

Provide:

- Date filters.
- Booking reports.
- Revenue reports.
- Vehicle utilization reports.
- Payment reports.
- Maintenance reports.

Exports should be permission-controlled.

Every report should identify its date range and currency.

## 9.9 Settings

Possible groups:

- Business profile.
- Rental policies.
- Pricing rules.
- Cancellation policies.
- Deposit configuration.
- Notification configuration.
- Payment integration status.
- Staff and permissions.

Only show settings that the backend actually supports.

# 10. Component design system

Build reusable components with documented variants and states.

## 10.1 Buttons

Variants:

- Primary.
- Secondary.
- Outline.
- Ghost.
- Danger.
- Link.

Sizes:

- Small.
- Medium.
- Large.

States:

- Default.
- Hover.
- Focus.
- Active.
- Disabled.
- Loading.

Rules:

- One primary action should dominate a form or modal.
- Destructive actions must be visually distinct.
- Loading buttons must prevent duplicate submission.
- Button text must describe the action.

## 10.2 Form controls

Components:

- Text input.
- Email input.
- Password input.
- Phone input.
- Number input.
- Date picker.
- Time picker.
- Date-range selector.
- Select.
- Combobox.
- Checkbox.
- Radio group.
- Switch.
- Textarea.
- File uploader.

Every form control must support:

- Label.
- Help text where needed.
- Required indicator.
- Error state.
- Disabled state.
- Focus state.
- Accessible name.
- Keyboard operation.

Do not rely on placeholder text as the only label.

## 10.3 Cards

Required card patterns:

- Vehicle card.
- KPI card.
- Booking card.
- Payment card.
- Notification card.
- Activity card.
- Dashboard summary card.

Avoid creating dozens of visually different cards for the same purpose.

## 10.4 Tables

Tables must support appropriate combinations of:

- Sorting.
- Search.
- Filters.
- Pagination.
- Loading.
- Empty state.
- Error state.
- Row actions.
- Responsive behaviour.

Use semantic table structure.

For small screens, convert to a readable card presentation when appropriate rather than forcing a very wide table.

## 10.5 Dialogs and drawers

Use dialogs for:

- Confirmations.
- Short forms.
- Destructive actions.
- Important information.

Use drawers for:

- Mobile filters.
- Secondary details.
- Contextual panels.

Dialog requirements:

- Focus management.
- Keyboard dismissal where safe.
- Accessible title and description.
- Clear primary and secondary actions.
- Background interaction control.
- Responsive sizing.

## 10.6 Status badges

Use consistent labels.

Suggested booking states:

- Pending approval.
- Awaiting payment.
- Confirmed.
- Active.
- Completed.
- Cancelled.
- Rejected.
- Expired.

Suggested payment states:

- Pending.
- Verification pending.
- Paid.
- Failed.
- Refunded.
- Partially refunded.

Do not invent statuses that are not part of the backend state model.

Always show the text label, not just a colored dot.

## 10.7 Notifications and toasts

Use:

- Success toast for completed actions.
- Error toast for failed actions.
- Warning toast for important non-blocking issues.
- Inline messages for field-level errors.
- Persistent banners for important unresolved conditions.

Do not use a toast as the only explanation of a critical payment or booking failure.

# 11. Animation and motion design system

Animation must improve clarity, feedback and perceived continuity.

It must not make the application slower, harder to use or visually noisy.

## 11.1 Motion principles

1. Motion should communicate a state change.
2. Motion should help users understand spatial relationships.
3. Motion should be consistent.
4. Motion should be short and purposeful.
5. Motion should never block important actions.
6. Motion should respect reduced-motion preferences.
7. Motion should not hide content or delay usability.

## 11.2 Animation categories

### A. Micro-interactions

Examples:

- Button press feedback.
- Input focus transitions.
- Checkbox selection.
- Toggle movement.
- Dropdown opening.
- Tooltip appearance.
- Favourite/save interaction, if implemented.

Recommended duration: 100–180ms.

### B. Component transitions

Examples:

- Accordion expansion.
- Tabs switching.
- Filter drawer opening.
- Modal entrance.
- Dropdown menu appearance.
- Card selection.

Recommended duration: 160–240ms.

### C. Page transitions

Examples:

- Route-level fade.
- Dashboard content entrance.
- Booking-step transition.

Recommended duration: 180–300ms.

Do not animate full page transitions if they interfere with browser navigation, loading or perceived responsiveness.

### D. Scroll-based motion

Examples:

- Small hero entrance.
- Limited section reveal.
- Featured vehicle entrance.

Use sparingly.

Avoid large parallax effects, scroll hijacking and animations that make users wait to read content.

### E. Data visualization motion

Charts may animate when data loads or filters change.

Animations must not obscure the actual values.

Avoid repeated continuous chart animation.

## 11.3 Motion tokens

| Token | Duration | Use |
|---|---:|---|
| Instant | 80ms | Press feedback |
| Fast | 140ms | Hover and focus |
| Standard | 200ms | Component transitions |
| Moderate | 260ms | Dialog and drawer |
| Slow | 350ms | Limited page entrance |

Suggested easing:

- Standard: `cubic-bezier(0.2, 0, 0, 1)`
- Enter: `cubic-bezier(0, 0, 0.2, 1)`
- Exit: `cubic-bezier(0.4, 0, 1, 1)`

Do not use spring animations for every component.

## 11.4 Animation specifications

| Component | Behaviour | Duration |
|---|---|---:|
| Button | Slight press feedback | 100–140ms |
| Button hover | Color/border transition | 140ms |
| Card hover | Subtle elevation | 160–200ms |
| Input focus | Border and ring transition | 140ms |
| Dropdown | Fade and small vertical movement | 160ms |
| Modal | Fade and scale from 0.98 to 1 | 200ms |
| Drawer | Horizontal or vertical slide | 220–260ms |
| Accordion | Height and opacity | 200ms |
| Toast | Short entrance and exit | 180ms |
| Page content | Subtle fade and translate | 180–240ms |
| Skeleton | Low-contrast shimmer | 1200–1600ms cycle |

Avoid excessive scale effects.

## 11.5 Loading animations

Use:

- Skeletons for page content.
- Inline spinners for small actions.
- Progress bars for file uploads.
- Step progress for multi-step workflows.
- Clear text for payment verification.

Never show an endless spinner without explanation.

For long-running operations, provide status and recovery guidance.

## 11.6 Reduced motion

Support:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

Review this rule with the component library because some animations may need a more deliberate reduced-motion alternative.

Do not rely on disabling every transition if doing so removes important state feedback.

## 11.7 Motion implementation

Recommended tools:

- CSS transitions for simple interactions.
- CSS keyframes for controlled decorative effects.
- Motion library for complex React transitions.
- Intersection Observer for limited viewport-triggered reveals.

Do not introduce multiple animation libraries without a clear reason.

Avoid:

- GSAP for every simple hover.
- Infinite floating animations across the entire site.
- Large animated backgrounds.
- Excessive blur.
- Continuous movement in dashboards.
- Animations that cause layout shifts.

# 12. UX states and error handling

Every major screen must be designed in all relevant states.

## 12.1 Required states

| State | Expected treatment |
|---|---|
| Initial loading | Skeleton or appropriate loading indicator |
| Empty | Helpful explanation and next action |
| Success | Clear result and next step |
| Error | Human-readable message and recovery |
| Disabled | Explain why the action is unavailable |
| Offline | Explain network interruption where detectable |
| Permission denied | Explain access limitation without exposing sensitive details |
| Expired | Explain that the data or action has expired |
| Partial data | Show available information and identify missing information |
| Processing | Show that the request is still being handled |

## 12.2 Vehicle discovery states

- No vehicles available.
- Filters return zero results.
- Availability request failed.
- Vehicle details cannot load.
- Search dates invalid.
- Search result became stale.

## 12.3 Booking states

- Request submitting.
- Booking created.
- Pending operator review.
- Rejected.
- Awaiting payment.
- Payment processing.
- Confirmed.
- Cancelled.
- Expired.

## 12.4 File upload states

- Ready.
- Uploading.
- Upload progress.
- Uploaded.
- Upload failed.
- Unsupported format.
- File too large.
- Server rejected file.

## 12.5 Error copy

Use understandable messages.

Weak:

`Something went wrong.`

Better:

`We couldn't load available vehicles. Check your connection and try again.`

Weak:

`Payment error.`

Better:

`We couldn't confirm your payment yet. Check your booking status before trying another payment.`

Never expose stack traces, database errors or internal provider credentials.

# 13. Accessibility requirements

Target WCAG 2.2 Level AA as the baseline.

Reference: https://www.w3.org/TR/WCAG22/

Requirements:

- Semantic HTML.
- Keyboard-accessible navigation.
- Visible focus indicators.
- Appropriate color contrast.
- Accessible form labels.
- Error messages associated with fields.
- Text alternatives for meaningful images.
- Accessible modal focus handling.
- Screen-reader announcements for important asynchronous updates.
- No information conveyed through color alone.
- Reduced-motion support.
- Appropriate touch target sizes.
- No keyboard traps.
- Correct heading hierarchy.

Check the actual contrast of every text/background combination.

Do not assume the suggested palette automatically meets WCAG requirements.

# 14. Frontend technical architecture

## 14.1 Recommended stack

| Area | Recommendation |
|---|---|
| Framework | React |
| Language | TypeScript strict mode |
| Build tool | Vite |
| Routing | React Router |
| Server state | TanStack Query |
| Forms | React Hook Form |
| Validation | Zod |
| Styling | Tailwind CSS |
| Component primitives | shadcn/ui with Radix UI primitives |
| Icons | Lucide |
| Animation | CSS and Motion where needed |
| Charts | Recharts or another single maintained chart library |
| HTTP client | Axios or a consistent fetch wrapper |
| Testing | Vitest, React Testing Library and Playwright |

Use one coherent component system.

Do not combine several UI kits just because they provide more ready-made components.

## 14.2 Frontend folder structure

```text
src/
├── app/
│   ├── providers/
│   ├── router/
│   ├── layouts/
│   └── config/
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── components/
│   ├── ui/
│   ├── forms/
│   ├── feedback/
│   ├── navigation/
│   └── data-display/
│
├── features/
│   ├── auth/
│   ├── vehicles/
│   ├── availability/
│   ├── bookings/
│   ├── payments/
│   ├── customers/
│   ├── inspections/
│   ├── maintenance/
│   ├── reviews/
│   ├── notifications/
│   ├── reports/
│   └── settings/
│
├── layouts/
│   ├── public/
│   ├── customer/
│   ├── staff/
│   └── admin/
│
├── hooks/
├── lib/
├── services/
├── types/
├── utils/
├── styles/
└── main.tsx
```

Organize components by reusable UI responsibility and business feature.

Avoid creating unnecessary layers or folders that add no practical value.

## 14.3 Frontend architecture principles

- Keep components focused.
- Separate API communication from presentation.
- Use TanStack Query for server state.
- Use local state for temporary interface state.
- Avoid duplicating backend data in multiple global stores.
- Use typed API responses.
- Validate form inputs.
- Keep role-based navigation centralized.
- Handle errors consistently.
- Keep business calculations on the server.
- Avoid oversized page components.
- Avoid excessive prop drilling.
- Do not use `any` as a shortcut.
- Avoid direct DOM manipulation unless justified.

## 14.4 Routing and access control

Separate route groups:

- Public.
- Customer.
- Staff.
- Admin.

The frontend may hide unavailable actions for a better experience.

However, the backend remains responsible for enforcing permissions.

A user must not gain access by manually entering an admin URL.

## 14.5 API integration

The frontend should follow the backend API contracts defined in the TRD.

Requirements:

- Centralized API client.
- Consistent authentication handling.
- Request cancellation where appropriate.
- Loading states.
- Error normalization.
- Query invalidation after mutations.
- Safe retry policies.
- No duplicate payment submissions.
- No assumption that a mutation succeeded before the server responds.

Do not hardcode production API URLs across components.

## 14.6 Form handling

Use React Hook Form with Zod schemas.

Requirements:

- Clear labels.
- Field-level validation.
- Form-level error summaries where useful.
- Server validation errors mapped to fields.
- Submit loading state.
- Duplicate submission prevention.
- Unsaved changes protection for important forms.

Client validation improves usability; the backend must validate independently.

## 14.7 Date and currency handling

Currency:

- Display NPR clearly.
- Use consistent formatting.
- Avoid floating-point arithmetic for authoritative totals.
- Keep the server-generated quote as the source of truth.

Date/time:

- Store and exchange timestamps consistently with backend rules.
- Display local rental times appropriately for Nepal.
- Clearly label pickup and return times.
- Do not silently change the selected date when converting time zones.

# 15. Images and visual assets

## 15.1 Vehicle photography

Vehicle imagery is one of the most important visual assets in the product.

Requirements:

- Consistent image aspect ratios.
- High-quality real vehicle images.
- Similar crop and visual treatment.
- Neutral or consistent backgrounds where practical.
- No misleading vehicle substitutions.
- Responsive image delivery.
- Lazy loading below the fold.
- Explicit image dimensions to reduce layout shift.
- Useful fallback images.

Do not mix random stock images with actual fleet photos without clear labeling.

## 15.2 Illustrations

Use illustrations only where they improve understanding:

- Empty booking state.
- No search results.
- Error pages.
- How-it-works section.

Do not decorate every page with unrelated illustrations.

## 15.3 Icon and image quality

- Use SVG for suitable interface icons.
- Optimize raster assets.
- Avoid blurry screenshots.
- Avoid watermarked stock images.
- Use consistent image backgrounds and crops.
- Avoid unnecessary decorative image assets.

# 16. Performance and frontend quality

Target a fast, stable experience.

Requirements:

- Route-level code splitting.
- Lazy loading for non-critical sections.
- Optimized images.
- Correct image dimensions.
- Avoid unnecessary re-renders.
- Avoid large animation bundles.
- Use caching appropriately.
- Minimize layout shifts.
- Keep third-party scripts limited.
- Use production builds for performance testing.

Use Core Web Vitals as measurable quality indicators.

Do not prioritize animation over load performance.

# 17. Frontend security and privacy

The UI must support the security model in the TRD.

Requirements:

- Never store sensitive secrets in frontend code.
- Never expose payment gateway secret keys.
- Do not trust role information supplied by the browser.
- Avoid unsafe HTML rendering.
- Protect private customer documents.
- Use secure authentication mechanisms.
- Handle session expiration.
- Do not log sensitive personal data in the browser console.
- Do not expose internal audit information to customers.
- Do not expose another customer's booking information.
- Confirm destructive operations.
- Avoid displaying private GPS information without an approved policy.

A polished frontend does not compensate for insecure backend authorization.

# 18. Testing and design review

## 18.1 Visual review

Review each page at:

- 320px.
- 375px.
- 768px.
- 1024px.
- 1280px.
- 1440px.
- 1920px.

Check:

- Alignment.
- Spacing.
- Typography.
- Image crop.
- Text wrapping.
- Responsive navigation.
- Overflow.
- Sticky elements.
- Modal sizing.
- Table usability.

## 18.2 Interaction review

Test:

- Navigation.
- Forms.
- Filters.
- Sorting.
- Pagination.
- Dialogs.
- Drawers.
- Date selection.
- File upload.
- Booking submission.
- Payment return.
- Booking cancellation.
- Role-based visibility.
- Error recovery.
- Keyboard navigation.

## 18.3 Role-based review

Test each role independently.

### Customer

- Cannot access staff/admin screens.
- Cannot view another customer's booking.
- Cannot change payment state.
- Can only cancel where policy allows.

### Staff

- Can complete permitted rental operations.
- Cannot change privileged settings.
- Cannot grant Admin permissions.
- Cannot alter immutable payment facts.

### Admin

- Can access permitted administrative features.
- Can manage staff and settings.
- Can view reports and audit records according to permissions.

These checks must be tested against the backend, not just the appearance of the frontend.

## 18.4 Automated tests

Use:

- Unit tests for utility functions.
- Component tests for important controls.
- Integration tests for major workflows.
- Playwright tests for complete customer and operator journeys.
- Accessibility checks.
- Responsive browser tests.

Priority end-to-end scenarios:

1. Customer searches vehicles.
2. Customer opens a vehicle.
3. Customer requests a booking.
4. Customer sees the pending status.
5. Operator reviews the booking.
6. Customer completes the payment flow.
7. Customer sees the verified payment status.
8. Staff completes pickup.
9. Staff completes return.
10. Admin views the completed booking and financial records.

Also test failure paths:

- No available vehicles.
- Invalid dates.
- Booking conflict.
- Payment failure.
- Payment verification delay.
- Session expiry.
- Permission denied.
- Image upload failure.
- Network interruption.

# 19. Figma design delivery requirements

The Figma file must be organized for actual implementation.

## 19.1 Pages

Recommended Figma pages:

1. Cover and Project Overview.
2. Research and References.
3. User Flows.
4. Wireframes.
5. Design Tokens.
6. Components.
7. Public Website.
8. Customer Application.
9. Staff Application.
10. Admin Application.
11. Responsive Variants.
12. Prototype Flows.
13. Developer Handoff.

## 19.2 Component requirements

Create reusable components with variants:

- Buttons.
- Inputs.
- Selects.
- Date/time controls.
- Navigation.
- Cards.
- Vehicle cards.
- Tables.
- Status badges.
- Modals.
- Drawers.
- Toasts.
- Tabs.
- Pagination.
- Uploaders.
- Empty states.
- Skeletons.

Use Figma Auto Layout and variables appropriately.

Avoid detached copies of components.

## 19.3 Prototype requirements

Create working prototypes for:

- Public search.
- Vehicle discovery and filtering.
- Vehicle details.
- Customer booking journey.
- Payment status.
- Customer booking management.
- Staff booking approval.
- Pickup and return.
- Vehicle inspection.
- Admin vehicle management.

Prototypes should demonstrate the actual user flow, not just isolated screen transitions.

## 19.4 Handoff requirements

For every important screen, provide:

- Frame name.
- Desktop and mobile layout.
- Component references.
- Spacing and typography.
- Color tokens.
- Interaction states.
- Motion notes.
- Responsive behaviour.
- Error and empty states.
- Relevant business rules.

A screenshot alone is not a complete developer handoff.

# 20. Screen completion checklist

A screen is not ready for development until the following are reviewed:

- [ ] Correct user role.
- [ ] Correct business purpose.
- [ ] Clear information hierarchy.
- [ ] Consistent typography.
- [ ] Consistent spacing.
- [ ] Correct responsive layout.
- [ ] Loading state.
- [ ] Empty state.
- [ ] Error state.
- [ ] Disabled state.
- [ ] Focus state.
- [ ] Hover/active states where relevant.
- [ ] Form validation.
- [ ] Accessibility review.
- [ ] Animation specification.
- [ ] API data requirements.
- [ ] Permission requirements.
- [ ] Figma component reuse.
- [ ] Frontend implementation notes.

# 21. Corrections to common preliminary-design problems

The following are mandatory design corrections where the preliminary wireframes or early mockups do not already address them.

| Common design weakness | Required correction |
|---|---|
| Only designing the homepage and discovery screen | Complete customer, staff and admin workflows |
| Booking form does not explain the full price | Add itemized server-generated quote |
| Vehicle cards contain too much information | Prioritize key comparison information |
| Dashboard filled with decorative charts | Show operationally useful KPIs and actions |
| No booking status timeline | Add clear state and next-step information |
| Payment success based on redirect | Show backend-verified payment state |
| No failed payment screen | Design pending, failed and retry states |
| No mobile dashboard strategy | Design mobile navigation and data presentation |
| Every section uses gradients | Use a restrained, consistent visual system |
| Every card has large rounded corners and shadows | Use deliberate, limited elevation |
| Every element is animated | Use motion only for meaningful feedback |
| No loading or empty states | Design all important data states |
| Icons have no labels | Add labels where meaning is not obvious |
| No pickup/return operational flow | Add guided staff workflows |
| No before/after inspection interface | Add photo and condition comparison |
| Simulated GPS looks real | Label demonstration data clearly |
| Role access is only hidden in UI | Enforce access in the backend and test it |

# 22. Definition of Done

The UI/UX work is complete only when:

1. All public pages are designed.
2. Customer workflows are designed end to end.
3. Staff workflows are designed end to end.
4. Admin workflows are designed end to end.
5. Desktop, tablet and mobile layouts exist.
6. Important interaction states are documented.
7. Loading, empty, success and error states exist.
8. The design system is reusable.
9. Motion behaviour is documented.
10. Accessibility requirements are checked.
11. Figma prototypes cover the important journeys.
12. Frontend architecture is documented.
13. API requirements are aligned with the TRD.
14. No screen depends on fabricated product behaviour.
15. Visual QA is completed at the target screen sizes.

# 23. Implementation order

Recommended design and frontend delivery sequence:

## Phase 1 — Foundation

- Confirm brand tokens.
- Establish typography and spacing.
- Create the component library.
- Create public and dashboard layouts.
- Define responsive rules.
- Define route and role structure.

## Phase 2 — Customer experience

- Homepage.
- Vehicle discovery.
- Vehicle details.
- Authentication.
- Booking.
- Payment.
- Customer dashboard.
- Booking details.
- Profile and documents.

## Phase 3 — Operational experience

- Staff dashboard.
- Booking operations.
- Pickup.
- Return.
- Inspections.
- Maintenance.

## Phase 4 — Admin experience

- Admin dashboard.
- Vehicle management.
- Category management.
- Customer management.
- Staff management.
- Payment management.
- Reports.
- Settings.

## Phase 5 — Quality and refinement

- Responsive review.
- Motion refinement.
- Accessibility.
- Performance.
- Error-state review.
- Browser testing.
- End-to-end workflow testing.
- Visual regression review.

Do not spend most of the development time polishing the homepage while core rental operations remain unfinished.

# 24. Professional UI review process

Every major screen must pass three reviews.

## Review 1 — UX review

Questions:

- Does the screen solve the correct user problem?
- Is the next action obvious?
- Is the information hierarchy clear?
- Are business rules communicated accurately?
- Can the user recover from mistakes?
- Are unnecessary steps removed?

## Review 2 — Visual design review

Questions:

- Is spacing consistent?
- Is typography readable?
- Is the visual hierarchy intentional?
- Are images high quality?
- Are colors restrained?
- Does the screen feel like part of the same product?
- Does it avoid generic template patterns?

## Review 3 — Frontend implementation review

Questions:

- Is the layout responsive?
- Are components reusable?
- Are states implemented?
- Is keyboard interaction supported?
- Are loading and error behaviours correct?
- Are API interactions reliable?
- Are permissions handled correctly?
- Are animations performant?
- Does the implementation match Figma?

A screen should be corrected and reviewed again after meaningful issues are found. Do not treat the first generated design as final.

# 25. Rules for AI-assisted design and development

AI tools may assist with:

- Wireframe exploration.
- Component generation.
- Layout alternatives.
- Design token creation.
- Interaction prototypes.
- Code scaffolding.
- Test generation.
- Visual QA suggestions.

However, AI output must be reviewed.

Strict rules:

1. Do not accept the first generated UI without review.
2. Do not use generic dashboard templates without adapting them.
3. Do not generate different styles for different pages.
4. Do not invent backend features.
5. Do not invent pricing or business rules.
6. Do not use random imagery as real fleet data.
7. Do not add unnecessary animation.
8. Do not add UI libraries without architectural justification.
9. Do not leave buttons without working actions.
10. Do not leave placeholder content in production screens.
11. Do not use mock data in place of production API data without clearly separating demo mode.
12. Do not declare a screen complete until responsive and failure states are checked.

**Quality rule:** The output must be reviewed as if it were created by a professional product design and frontend engineering team. The fact that an AI tool generated it is not an excuse for poor UX, visual inconsistency or broken behaviour.

# 26. Final product quality standard

DriveNP should feel like a carefully designed rental product, not a collection of generated pages.

The experience should be:

- Easy for a first-time customer.
- Transparent about price and booking status.
- Reliable during payment.
- Efficient for staff.
- Clear for administrators.
- Consistent across screen sizes.
- Accessible.
- Fast.
- Secure.
- Maintainable.

The primary measure of design quality is not how many animations, gradients or visual effects the product contains.

It is whether customers can confidently rent a vehicle and whether staff can operate the rental business without confusion or unnecessary manual work.

---

# 27. Reference resources

The following resources informed the design direction and should remain available during design and implementation.

## Rental product references

- SIXT: https://www.sixt.com/
- SIXT booking guide: https://www.sixt.com/help-center/articles/how-do-i-book-a-sixt-rental-car-in-three-steps/
- Turo: https://turo.com/us/en
- SIXT redesign case study: https://www.netbramha.com/work/sixt-redesign-case-study

## Accessibility

- WCAG 2.2: https://www.w3.org/TR/WCAG22/

## Design and frontend references

- Material Design: https://m3.material.io/
- Material motion: https://m3.material.io/styles/motion/overview
- Radix UI: https://www.radix-ui.com/
- shadcn/ui: https://ui.shadcn.com/
- Tailwind CSS: https://tailwindcss.com/
- React: https://react.dev/
- React Router: https://reactrouter.com/
- TanStack Query: https://tanstack.com/query/latest
- Motion: https://motion.dev/
- Lucide: https://lucide.dev/

**Reference-use note:** These links are research and implementation resources, not evidence that DriveNP has the same features or business model as those products.

---

**End of DriveNP UI/UX Design & Frontend Experience Specification v1.0**