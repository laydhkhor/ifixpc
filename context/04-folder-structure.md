# 04 — Folder Structure

This document defines the approved folder structure for the computer repair shop management system.

Every AI agent must read this file after:

```text
00-ai-operating-rules.md
01-project-overview.md
02-architecture.md
03-feature-map.md
```

This file explains **where files must go**, **what each folder owns**, and **what must never be placed in the wrong folder**.

The goal is to keep the codebase predictable, scalable, secure, and easy for AI agents to modify without breaking architecture.

---

# 1. Core Rule

This project uses strict feature-first architecture.

Business features live in:

```text
features/
```

The `app/` folder is only for routing and thin wrappers.

Business logic does not belong in `app/`.

Database queries do not belong in `app/`.

Large UI components do not belong in `app/`.

Validation schemas do not belong in `app/`.

Permission logic does not belong in `app/`.

---

# 2. Root Structure

Approved root structure:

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
├── scripts/
├── types/
├── proxy.ts
├── next.config.ts
├── package.json
├── tsconfig.json
├── components.json
├── AGENTS.md
├── README.md
└── .env.example
```

Do not create random root-level folders without updating this file.

---

# 3. Root Folder Ownership

| Folder/File    | Purpose                                                      |
| -------------- | ------------------------------------------------------------ |
| `app/`         | Next.js routing, layouts, route handlers, thin page wrappers |
| `features/`    | Business features and feature-owned UI/logic                 |
| `shared/`      | Truly shared UI/utilities used by multiple features          |
| `lib/`         | External clients and low-level global helpers                |
| `server/`      | Server-only cross-feature helpers                            |
| `prisma/`      | Prisma schema and migrations                                 |
| `sanity/`      | Sanity schema/config/studio files                            |
| `public/`      | Static assets, PWA icons, manifest assets                    |
| `context/`     | Project documentation, AI control docs, and design references |
| `tests/`       | Global test utilities or cross-feature tests                 |
| `scripts/`     | Developer scripts and maintenance scripts                    |
| `types/`       | Rare global types only                                       |
| `proxy.ts`     | Next.js Proxy route protection                               |
| `AGENTS.md`    | AI agent entry/index file                                    |
| `.env.example` | Required environment variable names only                     |

---

# 4. App Folder Rule

The `app/` folder must remain thin.

Allowed in `app/`:

* Route files
* Layout files
* Loading files
* Error files
* Not-found files
* Metadata files
* Sitemap
* Robots
* Manifest
* API route handlers
* Route groups
* Thin page wrappers

Forbidden in `app/`:

* Business services
* Database repositories
* Large feature components
* Permission logic
* Zod business schemas
* Zustand stores
* Complex utility functions
* Long workflow logic
* Direct Prisma queries
* Direct Supabase business queries

---

# 5. App Folder Structure

Approved `app/` structure:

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
│   ├── layout.tsx
│   ├── owner/
│   ├── technician/
│   └── customer/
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
    ├── uploads/
    ├── exports/
    └── ai/
```

---

# 6. Thin Page Example

Correct:

```tsx
import { OwnerDashboardScreen } from "@/features/dashboard";

export default function OwnerDashboardPage() {
  return <OwnerDashboardScreen />;
}
```

Incorrect:

```tsx
import { prisma } from "@/lib/prisma/client";

export default async function OwnerDashboardPage() {
  const tickets = await prisma.ticket.findMany();

  return (
    <div>
      {tickets.map((ticket) => (
        <div key={ticket.id}>{ticket.title}</div>
      ))}
    </div>
  );
}
```

The page must not query database directly.

The page must not contain business logic.

---

# 7. Marketing Route Structure

Public marketing routes:

```text
app/(marketing)/
├── services/
│   ├── page.tsx
│   └── [slug]/
│       └── page.tsx
├── about/
│   └── page.tsx
├── contact/
│   └── page.tsx
├── blog/
│   ├── page.tsx
│   └── [slug]/
│       └── page.tsx
└── locations/
    └── [slug]/
        └── page.tsx
```

These pages must import screens from:

```text
features/marketing/
```

or metadata helpers from:

```text
features/seo/
```

Public marketing pages must not import business dashboard features.

---

# 8. Auth Route Structure

Auth routes:

```text
app/auth/
├── login/
│   └── page.tsx
├── signup/
│   └── page.tsx
└── callback/
    └── page.tsx
```

These pages import screens or handlers from:

```text
features/auth/
```

Auth pages must not include role assignment logic directly.

Auth pages must not decide owner/technician/customer role from frontend state.

---

# 9. Dashboard Route Structure

Dashboard root:

```text
app/dashboard/
├── layout.tsx
├── owner/
├── technician/
└── customer/
```

Dashboard layout imports:

```text
features/dashboard/
```

The dashboard layout may render:

* Dashboard shell
* Sidebar
* Mobile bottom navigation
* Header
* Notification bell
* Role-aware layout

The dashboard layout must not contain feature business logic.

---

# 10. Owner Dashboard Routes

Approved owner routes:

```text
app/dashboard/owner/
├── page.tsx
├── requests/
│   └── page.tsx
├── tickets/
│   └── page.tsx
├── estimates/
│   └── page.tsx
├── invoices/
│   └── page.tsx
├── payments/
│   └── page.tsx
├── technicians/
│   └── page.tsx
├── customers/
│   └── page.tsx
├── amc/
│   └── page.tsx
├── reports/
│   └── page.tsx
├── ai/
│   └── page.tsx
├── notifications/
│   └── page.tsx
├── audit-logs/
│   └── page.tsx
├── exports/
│   └── page.tsx
└── settings/
    └── page.tsx
```

Each page imports the correct feature screen.

Examples:

```tsx
import { OwnerServiceRequestsScreen } from "@/features/service-requests";

export default function OwnerRequestsPage() {
  return <OwnerServiceRequestsScreen />;
}
```

```tsx
import { OwnerReportsScreen } from "@/features/reports";

export default function OwnerReportsPage() {
  return <OwnerReportsScreen />;
}
```

---

# 11. Technician Dashboard Routes

Approved technician routes:

```text
app/dashboard/technician/
├── page.tsx
├── tickets/
│   └── page.tsx
├── visits/
│   └── page.tsx
├── payments/
│   └── page.tsx
├── notifications/
│   └── page.tsx
└── profile/
    └── page.tsx
```

Technician routes must only expose assigned work.

Technician routes must never expose:

* Owner reports
* All customer records
* All tickets
* Estimate price editing
* Invoice editing
* Payment verification
* Settings

---

# 12. Customer Dashboard Routes

Approved customer routes:

```text
app/dashboard/customer/
├── page.tsx
├── complete-profile/
│   └── page.tsx
├── book-new-service/
│   └── page.tsx
├── requests/
│   └── page.tsx
├── tickets/
│   └── page.tsx
├── estimates/
│   └── page.tsx
├── invoices/
│   └── page.tsx
├── notifications/
│   └── page.tsx
└── profile/
    └── page.tsx
```

Customer routes must only expose the current customer’s own data.

Customer routes must never expose:

* Other customers
* Technician internal notes
* Owner decision notes
* Audit logs
* Reports
* Technician workload
* Global invoices
* Global payments

---

# 13. Invoice Route

Invoice HTML route:

```text
app/invoices/[id]/page.tsx
```

This page renders invoice HTML view.

It must verify access:

* Owner can view all invoices.
* Customer can view own invoice.
* Technician can view related invoice only if assigned and required for collection.

This page must not generate or store PDF.

Browser print/save-as-PDF handles PDF download.

---

# 14. API Route Structure

Approved API route structure:

```text
app/api/
├── revalidate/
│   └── route.ts
├── uploads/
│   └── cloudinary/
│       └── route.ts
├── exports/
│   └── route.ts
└── ai/
    └── owner-assistant/
        └── route.ts
```

API routes must be thin.

API routes may:

* Parse request
* Validate webhook secret
* Call feature service
* Return response

API routes must not:

* Contain business workflow logic
* Query database directly
* Skip service layer
* Skip permission checks
* Expose secrets
* Expose service-role key

---

# 15. Features Folder

All business features live in:

```text
features/
```

Approved features:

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
├── audit-logs/
├── dashboard/
├── marketing/
├── cms/
├── seo/
└── exports/
```

Do not create duplicate names.

Use kebab-case folder names.

---

# 16. Standard Feature Folder Shape

Default feature folder shape:

```text
features/example-feature/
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

Only create folders that are needed.

Do not create empty folders just for decoration unless project scaffolding requires it.

---

# 17. Feature Folder Ownership

## `actions/`

Owns server actions and mutation entry points.

Example:

```text
features/service-requests/actions/create-service-request.ts
```

Actions must:

* Validate session
* Validate permission
* Validate input
* Call service
* Return safe result

Actions must not directly query database.

## `components/`

Owns feature-specific reusable UI components.

Example:

```text
features/estimates/components/EstimateLineItemsForm.tsx
```

Components must not contain direct database queries.

Components must not own business workflow decisions.

## `screens/`

Owns route-level feature screens imported by `app/` pages.

Example:

```text
features/dashboard/screens/OwnerDashboardScreen.tsx
```

Screens compose components and call data-loading helpers where appropriate.

## `services/`

Owns business logic.

Example:

```text
features/estimates/services/calculate-estimate-totals.ts
```

Services enforce workflow rules.

Services call repositories.

Services may call public APIs from other features.

## `repositories/`

Owns database queries.

Example:

```text
features/repair-tickets/repositories/repair-ticket.repository.ts
```

Repositories must be server-only.

Repositories must scope queries.

Repositories must not be imported by client components.

## `schemas/`

Owns Zod schemas.

Example:

```text
features/service-requests/schemas/create-service-request.schema.ts
```

Schemas validate server inputs and may support form validation.

Server validation is mandatory.

## `types/`

Owns feature-specific TypeScript types.

Example:

```text
features/payments/types/payment-status.types.ts
```

Do not create one giant global type file.

## `hooks/`

Owns feature-specific React hooks.

Example:

```text
features/notifications/hooks/useNotificationRealtime.ts
```

Hooks are client-side only unless clearly server-safe.

## `stores/`

Owns feature-specific Zustand stores.

Example:

```text
features/repair-tickets/stores/useTicketFiltersStore.ts
```

Stores must not become source of truth for critical business data.

## `utils/`

Owns small feature-specific helper functions.

Example:

```text
features/invoices/utils/format-invoice-code.ts
```

Do not put business rules in utils if they belong in services.

## `constants/`

Owns feature-specific constants.

Example:

```text
features/repair-tickets/constants/ticket-status.constants.ts
```

Avoid duplicating constants across features.

## `tests/`

Owns feature-level unit tests.

Example:

```text
features/estimates/tests/calculate-estimate-totals.test.ts
```

## `README.md`

Explains feature purpose, routes, business rules, role rules, and public exports.

## `index.ts`

Public export contract.

No `export *`.

---

# 18. Feature Index Rule

Every feature must use explicit named exports.

Correct:

```ts
export { CustomerBookServiceScreen } from "./screens/CustomerBookServiceScreen";
export { createServiceRequest } from "./actions/create-service-request";
export { serviceRequestSchema } from "./schemas/create-service-request.schema";
export type { ServiceRequestStatus } from "./types/service-request.types";
```

Incorrect:

```ts
export * from "./screens";
export * from "./actions";
export * from "./schemas";
export * from "./types";
```

The `index.ts` file must tell a developer what the feature exposes.

---

# 19. Feature Internal Import Rule

Allowed inside the same feature:

```ts
import { serviceRequestSchema } from "../schemas/create-service-request.schema";
import { createServiceRequestService } from "../services/create-service-request.service";
```

Allowed cross-feature:

```ts
import { createNotification } from "@/features/notifications";
```

Forbidden cross-feature:

```ts
import { createNotification } from "@/features/notifications/services/create-notification.service";
```

Cross-feature imports must use the target feature’s public `index.ts`.

---

# 20. Shared Folder

`shared/` is for truly shared code only.

Approved structure:

```text
shared/
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── feedback/
│   ├── data-display/
│   ├── forms/
│   └── charts/
├── icons/
├── constants/
├── types/
├── utils/
└── hooks/
```

Use `shared/` for:

* Generic buttons/wrappers built from shadcn/ui
* Generic empty states
* Generic loading states
* Generic confirmation dialogs
* Generic data table shell
* Generic date formatting helper
* Generic role badge if used everywhere

Do not use `shared/` for:

* Service request form
* Estimate line item form
* Ticket status badge if business-specific
* Invoice calculation
* Payment workflow
* AMC schedule logic

When in doubt, keep code inside the feature.

---

# 21. Shared Components Rule

Shared components must be business-neutral.

Allowed:

```text
shared/components/feedback/EmptyState.tsx
shared/components/feedback/ErrorMessage.tsx
shared/components/forms/RequiredLabel.tsx
shared/components/data-display/DataTableShell.tsx
shared/components/navigation/MobileBottomNav.tsx
```

Forbidden:

```text
shared/components/EstimateApprovalCard.tsx
shared/components/TicketStatusTimeline.tsx
shared/components/AmcVisitCard.tsx
```

Those belong inside their feature.

---

# 22. Lib Folder

`lib/` is for external clients and global low-level helpers.

Approved structure:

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

# 23. Supabase Lib Rule

Approved:

```text
lib/supabase/browser-client.ts
lib/supabase/server-client.ts
lib/supabase/admin-client.ts
```

Rules:

* Browser client uses public anon key only.
* Server client handles authenticated server session.
* Admin client uses service-role key server-side only.
* Admin client must never be imported into client components.
* Service-role key must never be exposed to browser.
* Service-role key must never use `NEXT_PUBLIC_`.

---

# 24. Prisma Lib Rule

Approved:

```text
lib/prisma/client.ts
```

Rules:

* Prisma client is server-only.
* Never import Prisma into client components.
* Never import Prisma directly into route pages for business queries.
* Prefer repository layer.
* Prisma does not replace Supabase Auth.
* Prisma does not remove need for permission checks.

---

# 25. Sanity Lib Rule

Approved:

```text
lib/sanity/client.ts
lib/sanity/image.ts
lib/sanity/queries.ts
```

Rules:

* Sanity is for public website content.
* Public pages should fetch Sanity content at build time.
* Normal visitors should not trigger runtime Sanity fetches where avoidable.
* Sanity must not store business data.

---

# 26. Cloudinary Lib Rule

Approved:

```text
lib/cloudinary/client.ts
lib/cloudinary/upload.ts
```

Rules:

* Cloudinary stores images.
* Database stores only URLs/public IDs/metadata.
* Compress images before or during upload.
* Validate file types.
* No PDFs/docs/videos in v1.
* Default uploaded photo visibility is internal.

---

# 28. Server Folder

`server/` is for server-only cross-feature helpers.

Approved structure:

```text
server/
├── actions/
├── errors/
├── guards/
├── audit/
├── numbers/
├── exports/
├── cache/
└── logging/
```

Allowed examples:

```text
server/numbers/generate-business-code.ts
server/audit/write-audit-log.ts
server/guards/require-owner.ts
server/errors/app-error.ts
server/exports/csv.ts
server/cache/revalidate-public-path.ts
```

Do not place feature-specific business logic in `server/`.

---

# 29. Prisma Folder

Approved structure:

```text
prisma/
├── schema.prisma
├── migrations/
└── seed.ts
```

Rules:

* Prisma schema is the database structure source.
* Migrations must be committed.
* Seed script may create required development data.
* Never seed production secrets.
* Never seed real customer data.

---

# 30. Sanity Folder

Approved structure:

```text
sanity/
├── schemaTypes/
├── lib/
├── structure.ts
├── sanity.config.ts
└── sanity.cli.ts
```

Sanity owns:

* Public content schemas
* Studio configuration
* Studio structure
* Owner-friendly CMS editing flow

Sanity must not own:

* Customer records
* Tickets
* Estimates
* Invoices
* Payments
* AMC contracts
* Notifications
* Audit logs

---

# 31. Public Folder

Approved structure:

```text
public/
├── icons/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── apple-touch-icon.png
├── images/
├── manifest-assets/
└── robots-assets/
```

Use `public/` only for static assets.

Do not store uploaded customer/technician photos in `public/`.

Uploaded photos go to Cloudinary.

---

# 32. Context Folder

Approved structure:

```text
context/
├── design/
├── references/
└── notes/
```

`context/design/` stores generated design images.

AI agents must inspect this folder before UI implementation.

Do not ignore provided design references.

---

# 33. Context Documentation

Approved documentation structure:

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

The `context/` folder is the project documentation source of truth.

AI agents must update relevant docs when architecture or workflows change.

---

# 34. Tests Folder

Testing can live near features or globally.

Preferred for feature logic:

```text
features/estimates/tests/calculate-estimate-totals.test.ts
features/repair-tickets/tests/validate-ticket-transition.test.ts
```

Global tests folder may contain:

```text
tests/
├── setup.ts
├── fixtures/
├── mocks/
└── utils/
```

Test important business logic:

* Permission helpers
* Status transitions
* Estimate totals
* Invoice totals
* Auto-numbering
* Soft/hard delete guards
* Ownership checks
* Technician assignment checks

---

# 35. Scripts Folder

Approved:

```text
scripts/
├── generate-icons.ts
├── sanity-webhook-test.ts
├── export-sample-data.ts
└── cleanup-audit-logs.ts
```

Scripts must be safe.

Scripts must not contain production secrets.

Scripts must not delete production data without explicit safeguards.

---

# 36. Types Folder

Avoid using global `types/` unless truly needed.

Approved:

```text
types/
├── global.d.ts
└── env.d.ts
```

Feature-specific types belong inside feature folders.

Do not create:

```text
types/service-request.ts
types/ticket.ts
types/invoice.ts
```

Those belong in:

```text
features/service-requests/types/
features/repair-tickets/types/
features/invoices/types/
```

---

# 37. Environment File Rule

Create:

```text
.env.example
```

Never commit:

```text
.env
.env.local
.env.production
```

`.env.example` should include variable names only.

Example:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

DATABASE_URL=
DIRECT_URL=

NEXT_PUBLIC_SITE_URL=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

SANITY_PROJECT_ID=
SANITY_DATASET=
SANITY_API_VERSION=
SANITY_READ_TOKEN=
SANITY_WEBHOOK_SECRET=
VERCEL_DEPLOY_HOOK_URL=

OWNER_EMAIL=
```

Never expose server secrets using `NEXT_PUBLIC_`.

---

# 38. Proxy File

Use:

```text
proxy.ts
```

Purpose:

* Protect dashboard routes from unauthenticated access.
* Redirect unauthenticated users to login.
* Redirect authenticated users by role where appropriate.
* Prevent disabled technicians from continuing.
* Enforce profile completion routing where possible.

Proxy is not full security.

Every mutation still requires server-side checks.

AI agents must check current Next.js documentation before implementing proxy behavior.

Do not assume old middleware behavior.

---

# 39. Styling Files

Global styles:

```text
app/globals.css
```

Tailwind v4 tokens should live in CSS using `@theme`.

Do not hardcode random colors in components.

Do not use Tailwind v3 assumptions unless current documentation confirms compatibility.

UI tokens are documented in:

```text
context/ui-token.md
```

---

# 40. Component Naming Rules

Use PascalCase for React components.

Examples:

```text
ServiceRequestForm.tsx
OwnerDashboardScreen.tsx
TechnicianTicketCard.tsx
InvoiceHtmlView.tsx
```

Use kebab-case for non-component files.

Examples:

```text
create-service-request.ts
calculate-invoice-totals.ts
service-request.schema.ts
repair-ticket.repository.ts
```

Use `.server.ts` where server-only intent must be obvious.

Examples:

```text
repair-ticket.repository.server.ts
generate-business-code.server.ts
```

Use `.client.tsx` only where necessary.

Examples:

```text
NotificationRealtime.client.tsx
AnimatedDashboardCard.client.tsx
```

---

# 41. Server-Only Naming Rule

Any file that uses secrets, Prisma, Supabase admin client, server-only permissions, or database access should be clearly server-only.

Preferred:

```text
*.server.ts
```

Examples:

```text
features/payments/repositories/payment.repository.server.ts
features/auth/services/require-permission.server.ts
server/numbers/generate-business-code.server.ts
```

Never import server-only files into client components.

---

# 42. Client Component Rule

Use `"use client"` only when needed.

Client component reasons:

* Browser events
* Zustand
* Framer Motion
* Supabase realtime browser subscription
* Form interactivity
* Local UI state
* Browser APIs
* Chart interactivity

Do not mark entire feature screens as client components unless needed.

Prefer:

```text
Server screen
↓
Client child component only where needed
```

---

# 43. Route Handler Naming

API route files must be named:

```text
route.ts
```

Route handlers must call services.

Example:

```text
app/api/revalidate/route.ts
```

Allowed flow:

```text
route.ts
↓
small revalidation helper or direct `revalidatePath`
```

Forbidden flow:

```text
route.ts
↓
direct database mutation
```

---

# 44. Action Naming

Server actions should be named by action.

Examples:

```text
create-service-request.ts
approve-estimate.ts
reject-estimate.ts
assign-technician-to-ticket.ts
mark-payment-received.ts
verify-payment.ts
generate-invoice.ts
```

Action files must not contain unrelated actions.

One action file should generally own one action.

---

# 45. Service Naming

Service files should describe business behavior.

Examples:

```text
calculate-estimate-totals.ts
validate-ticket-transition.ts
create-ticket-from-approved-estimate.ts
generate-amc-visits.ts
build-owner-ai-prompt.ts
```

Services own business rules.

If logic decides whether something is allowed, it likely belongs in a service.

---

# 46. Repository Naming

Repository files should clearly name the entity.

Examples:

```text
service-request.repository.server.ts
estimate.repository.server.ts
repair-ticket.repository.server.ts
invoice.repository.server.ts
payment.repository.server.ts
amc.repository.server.ts
notification.repository.server.ts
```

Repositories own database access.

Repositories must be server-only.

---

# 47. Schema Naming

Zod schemas should be named clearly.

Examples:

```text
create-service-request.schema.ts
create-estimate.schema.ts
approve-estimate.schema.ts
update-ticket-status.schema.ts
mark-payment-received.schema.ts
create-amc-contract.schema.ts
```

Schemas must validate server inputs.

Client forms may reuse schemas where appropriate.

---

# 48. Store Naming

Zustand stores should be scoped.

Examples:

```text
useServiceRequestFiltersStore.ts
useTicketFiltersStore.ts
useNotificationUiStore.ts
useDashboardShellStore.ts
```

Avoid:

```text
useAppStore.ts
useGlobalStore.ts
useEverythingStore.ts
```

Global state must stay minimal.

---

# 49. Hook Naming

Hooks use `use` prefix.

Examples:

```text
useDebouncedSearch.ts
useNotificationRealtime.ts
useMobileNav.ts
useTicketFilters.ts
```

Feature-specific hooks stay inside feature.

Generic hooks may live in `shared/hooks/`.

---

# 50. Constants Naming

Constants should be grouped by feature.

Examples:

```text
ticket-status.constants.ts
service-mode.constants.ts
estimate-status.constants.ts
payment-status.constants.ts
notification-type.constants.ts
```

Avoid duplicating status strings in multiple files.

---

# 51. Forbidden Folder Patterns

Do not create:

```text
components/
services/
repositories/
actions/
stores/
schemas/
```

directly at root.

These create confusion.

Use:

```text
features/<feature-name>/
shared/
server/
lib/
```

depending on ownership.

---

# 52. Forbidden Architecture Patterns

Forbidden:

```text
app/api/create-ticket/route.ts directly queries database
app/dashboard/owner/page.tsx contains Prisma query
shared/components/EstimateForm.tsx
features/dashboard/services/create-estimate.ts
features/service-requests/repositories/invoice.repository.ts
features/invoices/actions/approve-estimate.ts
features/payments/actions/generate-invoice.ts
```

Correct ownership:

```text
features/repair-tickets/
features/estimates/
features/invoices/
features/payments/
```

---

# 53. Business Data Ownership Map

| Business Data          | Owning Feature     |
| ---------------------- | ------------------ |
| User session           | auth               |
| User profile lookup    | users              |
| Customer profile       | customers          |
| Technician profile     | technicians        |
| Service categories     | service-categories |
| Service requests       | service-requests   |
| Estimates              | estimates          |
| Repair tickets         | repair-tickets     |
| Ticket assignments     | repair-assignments |
| Invoice data           | invoices           |
| Payment data           | payments           |
| Notifications          | notifications      |
| AMC contracts          | amc                |
| Reports                | reports            |
| AI prompts/responses   | ai-assistant       |
| Settings               | settings           |
| Photos/media metadata  | files              |
| Audit logs             | audit-logs         |
| Public pages           | marketing          |
| Sanity content mapping | cms                |
| SEO metadata           | seo                |
| Exports                | exports            |

---

# 54. Route-to-Feature Map

| Route                                  | Feature                 |
| -------------------------------------- | ----------------------- |
| `/`                                    | marketing               |
| `/services`                            | marketing               |
| `/services/[slug]`                     | marketing               |
| `/about`                               | marketing               |
| `/contact`                             | marketing               |
| `/blog`                                | marketing               |
| `/blog/[slug]`                         | marketing               |
| `/locations/[slug]`                    | marketing               |
| `/auth/login`                          | auth                    |
| `/auth/signup`                         | auth                    |
| `/dashboard/owner`                     | dashboard               |
| `/dashboard/owner/requests`            | service-requests        |
| `/dashboard/owner/tickets`             | repair-tickets          |
| `/dashboard/owner/estimates`           | estimates               |
| `/dashboard/owner/invoices`            | invoices                |
| `/dashboard/owner/payments`            | payments                |
| `/dashboard/owner/technicians`         | technicians             |
| `/dashboard/owner/customers`           | customers               |
| `/dashboard/owner/amc`                 | amc                     |
| `/dashboard/owner/reports`             | reports                 |
| `/dashboard/owner/ai`                  | ai-assistant            |
| `/dashboard/owner/notifications`       | notifications           |
| `/dashboard/owner/audit-logs`          | audit-logs              |
| `/dashboard/owner/exports`             | exports                 |
| `/dashboard/owner/settings`            | settings                |
| `/dashboard/technician`                | dashboard / technicians |
| `/dashboard/technician/tickets`        | repair-tickets          |
| `/dashboard/technician/visits`         | amc / repair-tickets    |
| `/dashboard/technician/payments`       | payments                |
| `/dashboard/technician/notifications`  | notifications           |
| `/dashboard/customer`                  | dashboard / customers   |
| `/dashboard/customer/complete-profile` | customers               |
| `/dashboard/customer/book-new-service` | service-requests        |
| `/dashboard/customer/requests`         | service-requests        |
| `/dashboard/customer/tickets`          | repair-tickets          |
| `/dashboard/customer/estimates`        | estimates               |
| `/dashboard/customer/invoices`         | invoices                |
| `/dashboard/customer/notifications`    | notifications           |
| `/dashboard/customer/profile`          | customers               |
| `/invoices/[id]`                       | invoices                |
| `/studio`                              | sanity                  |
| `/api/revalidate`                      | sanity / marketing      |
| `/api/uploads/cloudinary`              | files                   |
| `/api/exports`                         | exports                 |
| `/api/ai/owner-assistant`              | ai-assistant            |

---

# 55. Documentation Update Rule

When folder structure changes, update:

```text
context/04-folder-structure.md
context/02-architecture.md if architecture changed
context/03-feature-map.md if feature ownership changed
context/docs/progress-tracker.md if work status changed
context/ui-registry.md if UI components changed
```

Do not silently create new patterns.

---

# 56. AI Agent Checklist Before Creating Files

Before creating a new file, the AI agent must ask:

```text
Which feature owns this?
Is this shared or feature-specific?
Is this server-only?
Is this client-only?
Does this belong in app/?
Does this belong in lib/?
Does this belong in server/?
Does this require a public export?
Does this require docs update?
Does this break feature isolation?
```

If ownership is unclear, stop and decide ownership before coding.

---

# 57. Final Folder Structure Rule

The folder structure is not decoration.

It is part of the architecture.

Every file must have one clear owner.

Every feature must stay isolated.

Every route must remain thin.

Every database query must live in repositories.

Every business rule must live in services.

Every mutation must pass through actions or API routes into services.

Every public feature export must be explicit.

No `export *`.

No random folders.

No architecture drift.
## Marketing Home Layout Note

The marketing home feature currently keeps home-specific UI in:

```text
features/marketing/components/home/
features/marketing/style/home/
features/marketing/store/home-store.ts
```

This note keeps the folder-structure documentation aligned with the live marketing implementation.

Sanity seed and query files currently live in:

```text
sanity/queries/
sanity/seed/
sanity/services/
```
