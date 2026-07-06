# 02 — Architecture

This document defines the technical architecture for the computer repair shop management system.

Every AI agent must read this file after:

```text
00-ai-operating-rules.md
01-project-overview.md
```

This file explains **how the system is structured**.

Business workflows are documented in feature-specific workflow files.

Security rules, database rules, and coding rules are documented separately and must also be followed.

---

# 1. Architecture Goals

The architecture must support:

* Single repair shop business
* SEO-first public website
* Protected role-based dashboards
* Mobile-first PWA usage
* Owner, technician, and customer workflows
* Service requests before repair tickets
* Estimate approval before real repair work starts
* Manual invoice/payment workflow
* AMC / contract management
* In-app notifications
* Audit logging
* Reporting
* Owner-only read-only AI assistant
* Sanity-powered public content
* Cloudinary-powered image storage
* Supabase Auth and Postgres
* Prisma schema/migrations
* Low-cost hosting on Vercel
* AI-agent-driven development

The architecture must prevent:

* Feature mixing
* Direct database queries from route handlers
* Business logic inside React components
* Business logic inside `app/`
* Frontend-trusted mutations
* Customer access to internal workflow
* Technician access to pricing controls
* Unbounded database growth
* Runtime Sanity calls for normal public visitors
* Unnecessary Vercel function usage
* Large client bundles
* Uncontrolled dependencies

---

# 2. Tech Stack

| Layer             | Tool                  | Purpose                                   |
| ----------------- | --------------------- | ----------------------------------------- |
| Framework         | Next.js 16 App Router | Full-stack web framework                  |
| React             | React 19              | UI rendering                              |
| Language          | TypeScript strict     | Type safety                               |
| Styling           | Tailwind CSS v4       | Styling system                            |
| UI Components     | shadcn/ui             | Accessible UI primitives                  |
| Icons             | Remix Icons           | Icon system                               |
| Animation         | Framer Motion         | Smooth transitions and micro-interactions |
| State             | Zustand               | Global and feature-level client state     |
| Validation        | Zod                   | Server and form validation                |
| Auth              | Supabase Auth         | Email/password + Google login             |
| Database          | Supabase Postgres     | Business data                             |
| Schema/Migrations | Prisma                | Database schema and migration management  |
| Image Storage     | Cloudinary            | Customer/technician photos                |
| CMS               | Sanity                | Public website content                    |
| AI                | Gemini free API       | Owner read-only AI assistant              |
| Hosting           | Vercel                | Next.js deployment                        |
| PWA               | Next.js PWA setup     | Installable app and offline shell         |

Do not replace these tools without explicit owner approval.

Do not introduce Firebase, Clerk, Base UI, online payment gateways, in-app chat, or inventory tools.

---

# 3. System Split

The project is split into two major systems in one codebase:

```text
Public SEO Website
+
Protected Business Platform
```

## 3.1 Public SEO Website

Public routes:

```text
/
 /services
 /services/[slug]
 /about
 /contact
 /blog
 /blog/[slug]
 /locations/[slug]
```

Purpose:

* SEO
* Local discovery
* Lead generation
* Service information
* Blog content
* Location landing pages
* Google review display if available
* CTA into auth/dashboard booking flow

Data source:

```text
Sanity CMS
```

Rendering strategy:

```text
Static generation by default
Webhook-triggered rebuild/revalidation when Sanity content changes
No dynamic Sanity fetch for normal visitors
```

The public website must never expose dashboard/business data.

## 3.2 Protected Business Platform

Protected dashboard routes:

```text
/dashboard/owner
/dashboard/technician
/dashboard/customer
```

Purpose:

* Customer service requests
* Owner review
* Estimates
* Repair tickets
* Technician assignment
* Repair updates
* Invoices
* Manual payments
* AMC contracts
* Notifications
* Reports
* AI owner assistant
* Settings

Data source:

```text
Supabase Postgres
```

Access control:

```text
Supabase Auth
+
Next.js Proxy
+
Server-side RBAC checks
+
Repository-level scoping
+
Supabase RLS safety net
```

---

# 4. High-Level Data Flow

## 4.1 Public Page Flow

```text
Sanity content
↓
Build-time fetch
↓
Static HTML generation
↓
Vercel CDN / edge cache
↓
Visitor
```

Normal visitors must not trigger:

* Sanity fetches
* Supabase queries
* Vercel serverless functions
* Dashboard logic

## 4.2 Sanity Update Flow

```text
Owner updates Sanity
↓
Sanity webhook fires
↓
Next.js webhook route validates secret
↓
Route triggers deploy hook or path revalidation
↓
Public static pages update
```

The webhook route runs only when Sanity content changes.

## 4.3 Dashboard Read Flow

```text
User opens dashboard page
↓
Next.js Proxy checks authentication
↓
Server component / screen loads required data
↓
Feature service validates role and permissions
↓
Repository performs scoped query
↓
Data returned to feature screen
```

## 4.4 Dashboard Mutation Flow

```text
User submits form or clicks action
↓
Server Action or API Route receives request
↓
Zod validates input on server
↓
Session is checked on server
↓
Role and permission are checked
↓
Feature service applies business rules
↓
Repository performs database mutation
↓
Audit log is written if needed
↓
Notification is created if needed
↓
Revalidate/refresh affected data
↓
User sees updated state
```

Frontend validation is allowed for UX only.

Server validation is mandatory.

## 4.5 Image Upload Flow

```text
Customer/Technician selects photo
↓
Image is compressed/resized
↓
Cloudinary upload
↓
Cloudinary returns URL/public ID
↓
Server stores metadata in Supabase
↓
Related request/ticket references image metadata
```

Database never stores image files, base64, or binary blobs.

---

# 5. Source of Truth

Different data types have different owners.

| Data Type              | Source of Truth                                |
| ---------------------- | ---------------------------------------------- |
| User identity          | Supabase Auth                                  |
| User profile / role    | Supabase Postgres                              |
| Permissions            | Hardcoded permission map in code               |
| Business records       | Supabase Postgres                              |
| Schema/migrations      | Prisma                                         |
| Public website content | Sanity                                         |
| Uploaded photos        | Cloudinary                                     |
| Invoice display        | Supabase structured invoice data               |
| Notifications          | Supabase Postgres                              |
| Reports                | Supabase Postgres                              |
| AI summaries           | Gemini response based on read-only report data |
| Google reviews         | Google Business Profile                        |

Do not mix these responsibilities.

---

# 6. Folder Structure

The project must use strict feature-first architecture.

Recommended root structure:

```text
/
├── app/
├── features/
├── shared/
├── lib/
├── server/
├── prisma/
├── sanity/
├── public/
├── context/
├── tests/
├── package.json
├── tsconfig.json
├── next.config.ts
├── proxy.ts
├── AGENTS.md
└── README.md
```

---

# 7. App Folder Structure

The `app/` folder must stay minimal.

Recommended structure:

```text
app/
├── layout.tsx
├── globals.css
├── manifest.ts
├── sitemap.ts
├── robots.ts
├── page.tsx
├── not-found.tsx
├── error.tsx
├── loading.tsx
│
├── (marketing)/
│   ├── services/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   └── locations/
│       └── [slug]/
│           └── page.tsx
│
├── auth/
│   ├── login/
│   │   └── page.tsx
│   ├── signup/
│   │   └── page.tsx
│   └── callback/
│       └── page.tsx
│
├── dashboard/
│   ├── owner/
│   │   ├── page.tsx
│   │   ├── requests/
│   │   │   └── page.tsx
│   │   ├── tickets/
│   │   │   └── page.tsx
│   │   ├── estimates/
│   │   │   └── page.tsx
│   │   ├── invoices/
│   │   │   └── page.tsx
│   │   ├── payments/
│   │   │   └── page.tsx
│   │   ├── technicians/
│   │   │   └── page.tsx
│   │   ├── customers/
│   │   │   └── page.tsx
│   │   ├── amc/
│   │   │   └── page.tsx
│   │   ├── reports/
│   │   │   └── page.tsx
│   │   ├── ai/
│   │   │   └── page.tsx
│   │   ├── notifications/
│   │   │   └── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   │
│   ├── technician/
│   │   ├── page.tsx
│   │   ├── tickets/
│   │   │   └── page.tsx
│   │   ├── visits/
│   │   │   └── page.tsx
│   │   ├── payments/
│   │   │   └── page.tsx
│   │   └── notifications/
│   │       └── page.tsx
│   │
│   └── customer/
│       ├── page.tsx
│       ├── complete-profile/
│       │   └── page.tsx
│       ├── book-new-service/
│       │   └── page.tsx
│       ├── requests/
│       │   └── page.tsx
│       ├── tickets/
│       │   └── page.tsx
│       ├── estimates/
│       │   └── page.tsx
│       ├── invoices/
│       │   └── page.tsx
│       ├── notifications/
│       │   └── page.tsx
│       └── profile/
│           └── page.tsx
│
├── invoices/
│   └── [id]/
│       └── page.tsx
│
├── studio/
│   └── [[...tool]]/
│       └── page.tsx
│
└── api/
    ├── webhooks/
    │   └── sanity/
    │       └── route.ts
    ├── uploads/
    │   └── cloudinary/
    │       └── route.ts
    ├── exports/
    │   └── route.ts
    └── ai/
        └── owner-assistant/
            └── route.ts
```

Pages should be thin wrappers.

Example:

```tsx
import { OwnerDashboardScreen } from "@/features/dashboard";

export default function OwnerDashboardPage() {
  return <OwnerDashboardScreen />;
}
```

---

# 8. Features Folder Structure

Each feature must be isolated.

Recommended feature structure:

```text
features/
├── auth/
├── users/
├── customers/
├── technicians/
├── service-categories/
├── service-requests/
├── estimates/
├── repair-tickets/
├── repair-assignments/
├── invoices/
├── payments/
├── notifications/
├── amc/
├── reports/
├── ai-assistant/
├── settings/
├── files/
├── dashboard/
├── marketing/
├── cms/
└── audit-logs/
```

Each feature may contain:

```text
feature-name/
├── actions/
├── components/
├── screens/
├── services/
├── repositories/
├── schemas/
├── types/
├── hooks/
├── stores/
├── utils/
├── constants/
├── tests/
├── README.md
└── index.ts
```

Not every feature needs every folder.

Create folders only when needed.

But when needed, use the standard names.

---

# 9. Feature Boundary Rules

A feature owns its own implementation.

A feature may expose public APIs through `index.ts`.

A feature must not import another feature’s internal files.

Allowed:

```ts
import { createNotification } from "@/features/notifications";
```

Forbidden:

```ts
import { createNotification } from "@/features/notifications/services/create-notification.service";
```

The `index.ts` file is the public contract.

All exports must be explicit.

Never use `export *`.

---

# 10. Shared Folder

Use `shared/` only for truly shared code.

Recommended structure:

```text
shared/
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── feedback/
│   ├── data-display/
│   └── forms/
├── icons/
├── constants/
├── types/
├── utils/
└── hooks/
```

Shared must not become a dumping ground.

If code belongs to one feature, keep it inside that feature.

---

# 11. Lib Folder

Use `lib/` for low-level library clients and global utilities.

Recommended structure:

```text
lib/
├── supabase/
│   ├── browser-client.ts
│   ├── server-client.ts
│   └── admin-client.ts
├── prisma/
│   └── client.ts
├── sanity/
│   ├── client.ts
│   ├── image.ts
│   └── queries.ts
├── cloudinary/
│   ├── client.ts
│   └── upload.ts
├── auth/
│   ├── permissions.ts
│   ├── require-session.ts
│   └── require-permission.ts
├── validation/
│   └── errors.ts
├── constants/
└── utils.ts
```

`lib/` must not contain feature business logic.

---

# 12. Server Folder

Use `server/` for cross-feature server-only helpers.

Recommended structure:

```text
server/
├── actions/
├── errors/
├── guards/
├── audit/
├── numbers/
├── exports/
└── cache/
```

Examples:

* Central server error helpers
* Audit log writer
* Business code generator
* Export helpers
* Server-only permission guards
* Cache/revalidation helpers

Do not put feature-specific business logic here.

Feature-specific logic stays in features.

---

# 13. Context Folder

Use `context/` for AI/design context files.

Recommended:

```text
context/
├── design/
│   ├── home-page.png
│   ├── dashboard-owner.png
│   ├── dashboard-technician.png
│   └── dashboard-customer.png
├── references/
└── notes/
```

AI agents must inspect `context/design/` before building UI.

Design images are a source of truth for layout and visual direction.

---

# 14. Context Documentation

Recommended documentation structure:

```text
context/
├── 00-ai-operating-rules.md
├── 01-project-overview.md
├── 02-architecture.md
├── 03-feature-map.md
├── 04-folder-structure.md
├── 05-coding-standards.md
├── 06-security-rules.md
├── 07-auth-rbac.md
├── 08-database-rules.md
├── 09-api-rules.md
├── 10-state-management.md
├── ui-token.md
│
├── database/
│   ├── schema-overview.md
│   ├── auto-numbering.md
│   ├── audit-log-strategy.md
│   └── retention-policy.md
│
├── features/
│   ├── service-request-workflow.md
│   ├── estimate-workflow.md
│   ├── repair-ticket-workflow.md
│   ├── invoice-workflow.md
│   ├── payment-workflow.md
│   ├── amc-workflow.md
│   ├── notification-workflow.md
│   ├── reports-workflow.md
│   └── ai-assistant-workflow.md
│
├── docs/
│   ├── progress-tracker.md
│   ├── done-process.md
│   └── recover.md
│
└── design/
    └── Landing-page.png
```

Use as many documentation files as needed to keep AI agents consistent.

---

# 15. Authentication Architecture

Authentication uses Supabase Auth.

Supported login methods:

```text
Email/password
Google OAuth
```

Routes:

```text
/auth/login
/auth/signup
/auth/callback
```

Role redirects:

```text
Owner      → /dashboard/owner
Technician → /dashboard/technician
Customer   → /dashboard/customer
```

Customer profile completion is mandatory before booking.

Technician accounts are owner-created.

Owner account is manually created before launch and verified using owner email configuration.

First user must never automatically become owner.

---

# 16. Authorization Architecture

Version 1 has three roles:

```text
owner
technician
customer
```

Use a hardcoded permission map.

Example permissions:

```text
manage_technicians
manage_settings
manage_service_categories
review_service_requests
create_estimates
revise_estimates
create_repair_tickets
assign_technicians
generate_invoices
verify_payments
manage_amc
view_reports
use_ai_assistant
export_data
view_assigned_tickets
update_assigned_ticket_status
upload_repair_photos
mark_payment_received
create_service_request
approve_own_estimate
view_own_invoice
confirm_completion
report_issue
```

Permission checking must happen on the server.

Do not scatter raw role checks throughout the codebase.

Use central helpers.

Example:

```ts
await requirePermission(userId, "create_estimates");
```

---

# 17. Supabase Architecture

Supabase is used for:

* Auth
* OAuth
* Sessions
* Postgres database
* RLS safety net
* Optional Realtime notifications

Supabase is not used for image storage.

Images go to Cloudinary.

Supabase service-role key is server-only.

Never expose service-role key to browser.

Never prefix service-role key with `NEXT_PUBLIC_`.

---

# 18. Prisma Architecture

Prisma is used for:

* Schema definition
* Migration management
* Type-safe server-side business queries where appropriate

Prisma does not replace Supabase Auth.

Supabase Auth remains identity source of truth.

Prisma must only run server-side.

Do not use Prisma in client components.

Do not expose Prisma client to the browser.

Business queries still require:

```text
Session check
Permission check
Ownership check
Zod validation
Scoped repository query
```

Prisma is not security by itself.

---

# 19. Database Access Architecture

No direct database query from route handlers.

No direct database query from React components.

Required pattern:

```text
Route Handler / Server Action
↓
Feature Service
↓
Feature Repository
↓
Prisma or Supabase server client
↓
Database
```

Repositories own database access.

Services own business logic.

Actions/routes own transport.

Components own UI.

---

# 20. Server Actions vs API Routes

Use Server Actions for form-driven dashboard mutations where appropriate.

Examples:

* Customer creates service request
* Owner creates estimate
* Customer approves estimate
* Technician updates ticket status
* Owner generates invoice
* Technician marks payment received
* Owner verifies payment
* Owner updates settings

Use API routes for:

* Webhooks
* Cloudinary upload signatures/uploads if needed
* AI assistant endpoint
* Data export endpoint
* External integration callbacks
* Non-form client requests where server action is not suitable

Both must call services.

Neither should contain database query logic.

---

# 21. Public Rendering Architecture

Public marketing pages should be static by default.

Public page data comes from Sanity at build time.

Use static generation for:

```text
/
 /services
 /services/[slug]
 /about
 /contact
 /blog
 /blog/[slug]
 /locations/[slug]
```

Do not use request-time Sanity fetch for normal visitors.

Content updates happen through webhook-triggered deploy or revalidation.

This keeps Vercel function usage low.

---

# 22. Dashboard Rendering Architecture

Dashboard pages are protected and dynamic.

Use server components where possible for initial data.

Use client components only where interactivity is needed.

Use `"use client"` only when required for:

* State
* Effects
* Browser APIs
* Event handlers
* Framer Motion animations
* Zustand usage
* Realtime subscriptions
* Interactive forms
* Charts

Do not mark full pages as client components without reason.

---

# 23. PWA Architecture

The full application is a PWA.

PWA supports:

* Installable app
* App icon
* Splash screen
* Cached shell
* Offline fallback
* Last loaded read-only data where safe

PWA does not support offline mutations in version 1.

No offline queue.

No offline estimate approval.

No offline status update.

No offline payment marking.

Business writes require server confirmation.

---

# 24. Realtime Architecture

Supabase Realtime may be used only for notifications if free limits allow.

Allowed realtime usage:

* New notification count
* Latest unread notification updates
* Estimate approved notification
* Ticket assigned notification
* Payment marked notification
* AMC due notification

Do not use realtime for:

* All table lists
* Reports
* Charts
* Audit logs
* Search results
* Large dashboards

Realtime is an enhancement.

Database is source of truth.

If realtime fails, refresh still shows correct data.

---

# 25. Notification Architecture

Notifications are stored in database.

Notification bell shows unread notifications only.

Notification history page shows read and unread notifications.

Recommended notification data:

```text
notifications
-------------
id
recipient_user_id
recipient_role
type
title
message
entity_type
entity_id
is_read
read_at
created_at
created_by
```

Do not store notifications as arrays in user profiles.

---

# 26. Audit Architecture

Audit logs are stored as rows.

Recommended audit data:

```text
audit_logs
----------
id
actor_user_id
actor_role
action
entity_type
entity_id
metadata_summary
ip_address
user_agent
created_at
```

Avoid large metadata JSON.

Store short summaries where possible.

Audit retention is configurable.

Do not automatically delete financial history.

---

# 27. Image Architecture

Cloudinary stores images.

Database stores image metadata only.

Recommended image table:

```text
media_assets
------------
id
related_entity_type
related_entity_id
uploaded_by
cloudinary_public_id
secure_url
visibility
asset_type
created_at
deleted_at
```

Default visibility:

```text
internal
```

Allowed visibility:

```text
internal
customer_visible
```

Photos must be compressed/resized.

---

# 28. Invoice Architecture

Invoices are rendered as HTML pages.

Route:

```text
/invoices/[id]
```

Invoice page must verify access:

* Owner can view all
* Customer can view own invoice
* Technician can view assigned invoice only if needed for collection

No generated PDF is stored.

Browser print/save-as-PDF is used.

Invoice data is structured:

```text
invoices
invoice_items
payments
```

---

# 29. Manual Payment Architecture

Payment is manual.

No online payment gateway.

Typical flow:

```text
Invoice generated
↓
Customer pays technician
↓
Technician marks payment received
↓
Owner verifies payment
```

Payment records are stored structurally.

Payment updates are audit-logged.

Payment verification is owner-controlled.

---

# 30. AMC Architecture

AMC is its own feature.

Do not mix AMC directly into normal repair logic.

AMC supports:

* Contracts
* Contract clients
* Visit schedules
* Visit records
* Renewals
* Due visits
* Custom dates
* Monthly/quarterly/half-yearly/yearly schedules

AMC visits may create work records or repair tickets if needed.

Feature-specific workflow document must define exact behavior.

---

# 31. AI Assistant Architecture

AI assistant is owner-only and read-only.

Route example:

```text
/dashboard/owner/ai
```

AI route:

```text
/api/ai/owner-assistant
```

AI assistant flow:

```text
Owner asks question
↓
Server verifies owner permission
↓
Service gathers scoped report data
↓
Gemini receives summarized safe data
↓
Gemini returns answer
↓
Answer shown to owner
```

AI must never receive unnecessary sensitive data.

AI must never mutate database.

AI must never be used as source of truth.

System must work if Gemini fails.

---

# 32. Reporting Architecture

Reports are owner-only.

Reports use server-side aggregation.

Reports support date filters:

```text
Today
This week
This month
Last month
Custom date range
```

Charts should receive summarized data only.

Do not send large raw datasets to the browser.

Common reports:

* Requests by status
* Tickets by status
* Revenue
* Pending payments
* Technician workload
* AMC visits due
* Estimate approval trends
* Service category breakdown
* Completed repairs over time
* Customer growth

---

# 33. Search and Filter Architecture

Search/filter must be server-safe.

Large lists must use:

* Pagination
* Server-side filters
* Server-side sorting
* Indexed columns

Do not load full tables into client state for filtering.

Common filters:

* Status
* Date range
* Customer
* Technician
* Category
* Service mode
* Priority
* Payment status
* Read/unread
* Active/deleted

---

# 34. State Management Architecture

Use Zustand for client-side UI state.

Do not create a giant global app store.

Allowed global state:

* Auth/session display state
* Active role
* Theme/UI shell state
* Notification count
* Mobile navigation state

Feature state stays inside features.

Examples:

```text
features/service-requests/stores/
features/repair-tickets/stores/
features/amc/stores/
features/invoices/stores/
```

Server remains source of truth.

Do not store critical business data only in Zustand.

---

# 35. UI Architecture

UI uses:

* Tailwind CSS v4
* shadcn/ui
* Remix Icons
* Framer Motion

UI must follow:

```text
context/ui-token.md
context/ui-rules.md
context/ui-registry.md
```

Design references must be checked in:

```text
context/design/
```

Use Framer Motion only for purposeful smooth transitions.

Do not overuse animations.

Mobile performance matters.

---

# 36. Navigation Architecture

Public website:

```text
Top navbar
```

Dashboard desktop:

```text
Sidebar navigation
```

Dashboard mobile/PWA:

```text
Bottom navigation
```

Customer and technician dashboards are mobile-first.

Owner dashboard is desktop-friendly but responsive.

---

# 37. Service Category Architecture

Service categories are owner-managed business data.

They are not hardcoded enums.

Examples:

* Laptop Repair
* Desktop Repair
* CCTV Installation
* CCTV Maintenance
* Printer Repair
* Network Setup
* Software Installation
* Data Recovery

Service categories live in Supabase.

Public service pages live in Sanity.

Do not confuse business service categories with SEO service pages.

Business categories are operational.

Sanity service pages are marketing content.

---

# 38. Settings Architecture

Settings are owner-managed.

Settings may include:

* Business name
* Shop address
* Phone
* Google Business Profile review URL
* GST enabled/disabled
* GST number
* Tax label
* Tax percentage
* Invoice prefix
* Request/ticket/estimate/payment prefixes
* Yearly reset behavior
* AMC schedule options
* Notification settings
* Audit retention settings
* Hard delete settings
* Export settings

Settings must be server-validated.

Settings changes must be audit-logged where sensitive.

---

# 39. Auto Numbering Architecture

Auto-numbering is server-only.

Use UUID primary keys internally.

Use human-readable codes for display/search.

Examples:

```text
REQ-2026-0001
TKT-2026-0001
EST-2026-0001
INV-2026-0001
AMC-2026-0001
PAY-2026-0001
```

Auto-number generation must be concurrency-safe.

Frontend must never generate codes.

---

# 40. Soft Delete Architecture

Soft delete is default.

Important records should use:

```text
is_active
deleted_at
deleted_by
```

Hard delete is owner-only, permission-protected, strictly confirmed, and audit-logged.

Hard delete must not break historical references.

---

# 41. Data Export Architecture

Owner can export selected data.

Export route:

```text
/api/exports
```

Export must be:

* Server-generated
* Permission-protected
* Date-filtered where useful
* Audit-logged
* Available as CSV or JSON

Customers cannot export CSV/JSON.

Customers use invoice HTML print/save-as-PDF.

---

# 42. Error Handling Architecture

Use consistent error handling.

Do not expose raw internal errors to users.

Server errors should include context in logs.

User errors should be human-readable.

Examples:

```text
You do not have permission to perform this action.
This estimate is no longer available for approval.
This ticket is not assigned to you.
Unable to upload photo. Please try again.
```

AI errors should not break core business UI.

Webhook errors should not affect dashboard data.

Realtime errors should fall back to normal refresh.

---

# 43. Dependency Architecture

Do not add packages casually.

Before adding a dependency, check:

```text
Can Next.js do this?
Can existing stack do this?
Can shadcn/ui handle this?
Will this increase mobile bundle size?
Is this necessary for production?
```

Approved stack already includes:

* Next.js
* React
* TypeScript
* Tailwind CSS
* shadcn/ui
* Remix Icons
* Framer Motion
* Zustand
* Zod
* Supabase
* Prisma
* Cloudinary
* Sanity
* Gemini SDK/client
* Testing library/Vitest if selected later

Any new dependency must be documented.

---

# 44. Testing Architecture

Version 1 needs unit tests for critical business logic.

Test:

* Permissions
* Role helpers
* Service request transitions
* Repair ticket transitions per service mode
* Estimate totals
* Invoice totals
* Auto-number generation
* Urgent fee logic
* Ownership checks
* Technician assignment checks
* Soft/hard delete guards

Feature tests should live near feature code or in a clear test folder.

---

# 45. Performance Architecture

Performance matters because the app is mobile-first.

Rules:

* Keep client bundles small.
* Prefer server components.
* Use client components only when needed.
* Paginate large lists.
* Use server-side filtering.
* Avoid loading large datasets into Zustand.
* Optimize Cloudinary images.
* Use static public pages.
* Avoid unnecessary Vercel functions for public visitors.
* Use Framer Motion carefully.
* Lazy-load heavy dashboard charts if needed.

---

# 46. Security Architecture Summary

Every sensitive action requires:

```text
Authenticated session
↓
Role check
↓
Permission check
↓
Ownership/assignment check
↓
Zod validation
↓
Business rule validation
↓
Scoped repository query
↓
Audit log if needed
```

Frontend is never trusted.

Proxy is not enough.

RLS is a safety net, not the only security layer.

---

# 47. Architecture Invariants

The AI agent must never violate these rules:

* `app/` stays minimal.
* Features are isolated.
* No `export *`.
* No direct database query in route handlers.
* No business logic in components.
* No frontend-trusted mutation.
* No arrays in database.
* No image/file storage in database.
* No invoice PDF generation/storage.
* No online payments.
* No in-app chat.
* No live GPS tracking.
* No custom review system.
* No guest booking.
* No technician self-registration.
* No AI database mutations.
* No public page runtime Sanity fetch for normal visitors.
* No customer visibility into internal workflow.
* No technician pricing control.
* No role assignment from frontend.
* No service-role key in browser.
* No hardcoded UI colors.
* No unsupported UI library.
* No outdated Next.js assumptions without MCP/docs check.

---

# 48. Implementation Rule

Every feature implementation must follow this order:

```text
Read operating rules
↓
Read project overview
↓
Read architecture
↓
Read feature workflow
↓
Read security/database/API rules
↓
Read MCP docs for touched libraries
↓
Inspect existing feature patterns
↓
Plan implementation
↓
Build UI with mock data where practical
↓
Add server validation and services
↓
Add repositories
↓
Connect data
↓
Add audit/notifications if needed
↓
Add tests for business rules
↓
Update context docs and progress tracker
```

Do not skip documentation updates after meaningful changes.

---

# 49. Final Architecture Statement

This system is a feature-first, server-secure, mobile-first PWA built on Next.js, Supabase, Prisma, Sanity, Cloudinary, and Gemini.

The public website is static and SEO-focused.

The protected dashboard is role-based and workflow-driven.

The database is optimized and normalized.

The frontend is never trusted.

The AI assistant is read-only.

Every feature must be isolated, documented, validated, and safe.

This architecture is mandatory for all AI agents and developers working on the project.
