# 05 — Coding Standards

This document defines the coding standards for the computer repair shop management system.

Every AI agent must read this file after:

```text
00-ai-operating-rules.md
01-project-overview.md
02-architecture.md
03-feature-map.md
04-folder-structure.md
```

This file explains **how code must be written**, **how files must be named**, **how features must export code**, **how comments must be used**, and **what patterns are forbidden**.

---

# 1. Main Coding Principle

Code must be:

* Clear
* Secure
* Typed
* Feature-owned
* Server-validated
* Easy for AI agents to understand
* Easy for future developers to maintain

Do not write clever code if simple code is safer.

Do not hide business logic inside UI.

Do not trust frontend input.

Do not skip comments for important business/security decisions.

---

# 2. TypeScript Rule

TypeScript must run in strict mode.

Required principles:

* Avoid `any`.
* Avoid unsafe casts.
* Prefer explicit domain types.
* Prefer Zod schemas for runtime validation.
* Derive types from Zod where useful.
* Keep feature-specific types inside the feature.
* Keep global types rare.

Forbidden:

```ts
const data: any = request.body;
```

Allowed:

```ts
const parsed = createServiceRequestSchema.safeParse(input);

if (!parsed.success) {
  return {
    success: false,
    message: "Invalid service request data.",
    fieldErrors: parsed.error.flatten().fieldErrors,
  };
}
```

---

# 3. Runtime Validation Rule

TypeScript is not enough.

Every server action, API route, and mutation must validate input at runtime using Zod.

Client validation is only for user experience.

Server validation is mandatory.

Required flow:

```text
Incoming input
↓
Zod validation
↓
Session check
↓
Permission check
↓
Ownership/assignment check
↓
Business rule validation
↓
Service execution
↓
Repository mutation
```

Do not pass unvalidated input into services or repositories.

---

# 4. Zod Schema Rule

Zod schemas live inside feature folders.

Example:

```text
features/service-requests/schemas/create-service-request.schema.ts
features/estimates/schemas/create-estimate.schema.ts
features/payments/schemas/mark-payment-received.schema.ts
```

Schema names must be specific.

Good:

```ts
export const createServiceRequestSchema = z.object({
  serviceCategoryId: z.string().uuid(),
  serviceMode: z.enum(["shop_service", "doorstep_service", "pickup_drop"]),
  issueTitle: z.string().min(5).max(120),
  issueDescription: z.string().min(10).max(2000),
});
```

Bad:

```ts
export const formSchema = z.object({});
```

Use descriptive schema names.

---

# 5. Server Action Standard

Server actions must be thin.

A server action may:

* Receive form/input data
* Validate with Zod
* Check session
* Check permission
* Call feature service
* Return safe result

A server action must not:

* Contain large business workflow logic
* Query database directly
* Skip validation
* Trust frontend user ID
* Trust frontend role
* Trust frontend totals
* Return raw internal errors

Example structure:

```ts
"use server";

import { createServiceRequestSchema } from "../schemas/create-service-request.schema";
import { createServiceRequestService } from "../services/create-service-request.service";
import { requireSession } from "@/features/auth";

export async function createServiceRequest(input: unknown) {
  const session = await requireSession();

  const parsed = createServiceRequestSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Invalid service request data.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  return createServiceRequestService({
    userId: session.user.id,
    input: parsed.data,
  });
}
```

---

# 6. API Route Standard

API routes are transport boundaries.

Use API routes for:

* Sanity webhook
* Cloudinary upload route/signature route
* AI assistant endpoint
* Export endpoint
* External integration callbacks

API routes must call services.

Forbidden:

```ts
export async function POST(request: Request) {
  const body = await request.json();

  await prisma.ticket.create({
    data: body,
  });

  return Response.json({ ok: true });
}
```

Allowed:

```ts
export async function POST(request: Request) {
  const body = await request.json();

  const result = await handleSanityWebhookService({
    request,
    body,
  });

  return Response.json(result);
}
```

---

# 7. Service Standard

Services own business logic.

Services may:

* Validate workflow rules
* Check allowed status transitions
* Calculate totals
* Generate business codes through server helper
* Call repositories
* Call public APIs from other features
* Create audit logs
* Create notifications

Services must not:

* Trust raw frontend input
* Return sensitive internal data
* Become UI helpers
* Import React components
* Use browser APIs

Example:

```ts
export async function approveEstimateService(params: {
  customerUserId: string;
  estimateId: string;
}) {
  const estimate = await estimateRepository.findCustomerEstimateById({
    estimateId: params.estimateId,
    customerUserId: params.customerUserId,
  });

  if (!estimate) {
    throw new AppError("Estimate not found or access denied.");
  }

  if (estimate.status !== "sent") {
    throw new AppError("This estimate is no longer available for approval.");
  }

  await estimateRepository.markApproved(estimate.id);

  await createTicketFromApprovedEstimate({
    estimateId: estimate.id,
  });

  await createNotification({
    recipientUserId: estimate.ownerUserId,
    type: "estimate_approved",
    title: "Estimate approved",
    message: "A customer approved an estimate.",
    entityType: "estimate",
    entityId: estimate.id,
  });

  await writeAuditLog({
    actorUserId: params.customerUserId,
    action: "estimate.approved",
    entityType: "estimate",
    entityId: estimate.id,
  });

  return {
    success: true,
    message: "Estimate approved successfully.",
  };
}
```

---

# 8. Repository Standard

Repositories own database access.

Repositories must be server-only.

Repository files should use `.server.ts`.

Example:

```text
features/estimates/repositories/estimate.repository.server.ts
```

Repositories must:

* Scope queries
* Use indexes where useful
* Return only needed data
* Avoid leaking internal records
* Avoid loading large tables
* Support pagination for lists
* Avoid direct use in React components

Repositories must not:

* Contain UI logic
* Contain request parsing
* Contain large business decisions
* Be imported into client components

Example:

```ts
export async function findCustomerEstimateById(params: {
  estimateId: string;
  customerUserId: string;
}) {
  return prisma.estimate.findFirst({
    where: {
      id: params.estimateId,
      customer: {
        userId: params.customerUserId,
      },
      deletedAt: null,
    },
  });
}
```

---

# 9. Permission Standard

Permission checks must be centralized.

Do not scatter raw role checks throughout the codebase.

Preferred:

```ts
await requirePermission(session.user.id, "create_estimates");
```

Avoid:

```ts
if (user.role !== "owner") {
  throw new Error("Forbidden");
}
```

Raw role checks may exist only inside central authorization utilities.

Version 1 uses hardcoded permission map.

Permission map must be readable and documented.

---

# 10. Ownership Check Standard

Permissions are not enough.

Ownership or assignment checks are required.

Examples:

Customer estimate approval must check:

```text
Is the user authenticated?
Is the user a customer?
Does the estimate belong to this customer?
Is the estimate in approvable status?
```

Technician ticket update must check:

```text
Is the user authenticated?
Is the user a technician?
Is this ticket assigned to this technician?
Is this transition allowed?
```

Owner access must check:

```text
Is the user authenticated?
Is the user owner?
Does the user have required permission?
```

Never trust IDs sent from frontend.

---

# 11. Error Handling Standard

Use safe application errors.

User-facing errors must be clear.

Do not expose raw database errors.

Do not expose stack traces.

Good:

```text
You do not have permission to perform this action.
This ticket is not assigned to you.
This estimate is no longer available for approval.
Unable to upload photo. Please try again.
```

Bad:

```text
PrismaClientKnownRequestError P2002
Cannot read properties of undefined
Foreign key constraint failed
```

Internal errors should be logged server-side with context.

---

# 12. Return Shape Standard

Server actions should return predictable result objects.

Recommended:

```ts
type ActionResult<T = unknown> =
  | {
      success: true;
      message: string;
      data?: T;
    }
  | {
      success: false;
      message: string;
      fieldErrors?: Record<string, string[]>;
    };
```

Do not return raw database records unless they are intentionally shaped.

Do not return secrets.

Do not return service-role responses.

---

# 13. Naming Standards

Use PascalCase for React components:

```text
ServiceRequestForm.tsx
OwnerDashboardScreen.tsx
InvoiceHtmlView.tsx
TechnicianTicketCard.tsx
```

Use kebab-case for non-component files:

```text
create-service-request.ts
approve-estimate.ts
calculate-invoice-totals.ts
repair-ticket.repository.server.ts
```

Use `.server.ts` for server-only files:

```text
payment.repository.server.ts
require-permission.server.ts
generate-business-code.server.ts
```

Use `.client.tsx` only when browser/client behavior is required:

```text
NotificationRealtime.client.tsx
AnimatedDashboardCard.client.tsx
```

---

# 14. Component Standard

Components must be focused.

A component should do one clear UI job.

Components must not:

* Query database directly
* Contain permission logic
* Contain business calculations
* Contain server secrets
* Generate invoice totals
* Generate business codes
* Decide final ticket workflow

Allowed component responsibilities:

* Render UI
* Accept typed props
* Trigger actions
* Show loading/error states
* Manage local UI state
* Use Framer Motion for small transitions
* Use Zustand for UI state where needed

---

# 15. Screen Standard

Screens are route-level feature UI.

Screens are imported by `app/` pages.

Screens may:

* Compose feature components
* Load initial data through feature services where appropriate
* Render role-specific layout areas
* Pass data to child components

Screens must not:

* Become giant files
* Mix multiple unrelated feature workflows
* Directly query DB if that bypasses repositories
* Contain unrelated business logic

If a screen grows too large, split it into feature components.

---

# 16. Client Component Standard

Use `"use client"` only when needed.

Valid reasons:

* Event handlers
* Form interactivity
* Zustand
* Framer Motion
* Browser APIs
* Realtime subscriptions
* Chart interactivity
* Local UI state

Avoid marking full pages or screens as client components when only a small child needs interactivity.

Preferred:

```text
Server screen
↓
Client form/card/dropdown component
```

---

# 17. Server Component Standard

Prefer server components for:

* Static content
* Initial dashboard data loading
* Invoice HTML views
* Public marketing pages
* SEO pages
* Read-only data views

Server components must not import client-only hooks.

Server components must not import Zustand stores.

---

# 18. Zustand Standard

Use Zustand only for client state.

Allowed global state:

* Auth display state if needed
* Active role display
* Notification count
* UI shell open/close
* Theme state
* Mobile navigation state

Feature state belongs in feature stores.

Forbidden:

```text
useAppStore with everything
```

Avoid storing critical business data only in Zustand.

Server/database remains source of truth.

---

# 19. Form Standard

Forms must use:

* Zod validation
* Clear required labels
* Accessible error messages
* Server validation
* Safe default values
* Loading state
* Success/error feedback

Forms must not:

* Trust client-calculated totals
* Trust hidden role fields
* Trust hidden owner/customer IDs
* Trust hidden status values without server checks

Hidden fields can be used for UX, but server must verify.

---

# 20. Calculation Standard

Business calculations must be server-side.

Examples:

* Estimate subtotal
* Estimate discount
* Estimate tax
* Estimate grand total
* Invoice subtotal
* Invoice tax
* Invoice grand total
* Urgent fee
* Payment due
* Auto-numbering

Frontend may show preview totals, but server must recalculate.

Never trust frontend totals.

---

# 21. Money Standard

Money should not be handled casually.

Recommended:

* Store monetary values in smallest practical unit if chosen globally, or use decimal database fields consistently.
* Do not use floating-point math carelessly.
* Centralize calculation helpers.
* Recalculate server-side.
* Store line items structurally.
* Store totals after server calculation.

Do not calculate invoice or estimate totals only in React.

---

# 22. Status Standard

Statuses must be centralized per feature.

Examples:

```text
features/service-requests/constants/service-request-status.constants.ts
features/repair-tickets/constants/ticket-status.constants.ts
features/estimates/constants/estimate-status.constants.ts
features/payments/constants/payment-status.constants.ts
```

Do not hardcode status strings randomly in components.

Ticket status transitions must be validated by service-mode-aware functions.

---

# 23. Workflow Transition Standard

Workflow transitions must be explicit.

Repair tickets must not allow arbitrary status changes.

Required pattern:

```ts
validateTicketTransition({
  currentStatus,
  nextStatus,
  serviceMode,
  actorRole,
});
```

Service request transitions must also be validated.

Estimate approvals/rejections must validate current estimate status.

Payment transitions must validate current invoice/payment state.

---

# 24. Audit Logging Standard

Important mutations must write audit logs.

Examples:

* Technician account created
* Service request submitted
* Estimate created
* Estimate approved/rejected
* Ticket created
* Technician assigned
* Ticket status changed
* Invoice generated
* Payment marked received
* Payment verified
* Ticket closed
* AMC contract updated
* Settings changed
* Export generated
* Hard delete attempted

Audit log call should happen inside service layer after successful business action.

Do not log sensitive secrets.

Do not store huge JSON blobs.

---

# 25. Notification Standard

Notifications must be created through the notifications feature public API.

Allowed:

```ts
import { createNotification } from "@/features/notifications";
```

Forbidden:

```ts
import { createNotification } from "@/features/notifications/services/create-notification.service";
```

Notifications are in-app only.

No email/SMS/WhatsApp logic.

---

# 26. File Upload Standard

Photos go to Cloudinary.

Database stores only metadata.

Allowed file types:

```text
jpg
jpeg
png
webp
```

Forbidden:

```text
pdf
doc
docx
zip
exe
video
```

Upload flow must:

* Validate file type
* Validate size
* Compress/resize image
* Upload to Cloudinary
* Store URL and public ID
* Default visibility to internal/private
* Associate image with correct entity

Never store base64 in database.

Never store binary file in database.

---

# 27. UI Component Library Standard

Use:

```text
shadcn/ui
Remix Icons
Tailwind CSS v4
Framer Motion
```

Do not use:

```text
Base UI
Material UI
Ant Design
Chakra UI
Bootstrap
```

unless owner explicitly approves.

Before generating shadcn components, check shadcn MCP/current docs.

---

# 28. Tailwind Standard

Use Tailwind CSS v4.

Use project tokens from UI docs.

Do not hardcode random color classes.

Avoid:

```tsx
<div className="bg-purple-500 text-gray-700 border-gray-200" />
```

Prefer semantic tokens defined in `ui-tokens.md`.

Do not assume Tailwind v3 config patterns.

Check current docs before setup.

---

# 29. Framer Motion Standard

Use Framer Motion for smooth, purposeful UI transitions.

Allowed use cases:

* Page transitions
* Mobile drawer transitions
* Bottom sheet transitions
* Dashboard card entrance
* Notification dropdown
* CTA hover/tap effects
* Hero section motion
* Small micro-interactions

Do not overuse.

Do not animate large lists unnecessarily.

Do not harm mobile performance.

Respect reduced-motion preferences where possible.

---

# 30. Icon Standard

Use Remix Icons.

Do not mix icon libraries casually.

Icon usage must be consistent.

Icon-only buttons must have accessible labels.

Example:

```tsx
<button aria-label="Open notifications">
  <RiNotification3Line aria-hidden="true" />
</button>
```

---

# 31. Accessibility Standard

UI must be accessible.

Required:

* Proper labels
* Keyboard navigation
* Focus states
* Accessible dialogs
* Accessible dropdowns
* ARIA labels for icon buttons
* Good color contrast
* Error messages linked to inputs where possible
* Reduced motion respect where possible

shadcn/ui components should be used correctly.

Do not break accessibility by replacing behavior with custom divs.

---

# 32. Responsive Standard

The application is mobile-first.

Customer and technician workflows must work well on mobile.

Owner dashboard should work on desktop and remain responsive.

Navigation:

```text
Public website → top navbar
Desktop dashboard → sidebar
Mobile dashboard/PWA → bottom navigation
```

Do not design dashboard only for desktop.

Do not create tiny tap targets.

---

# 33. PWA Coding Standard

PWA supports:

* Installable app
* App icon
* Splash screen
* Cached shell
* Offline fallback
* Last loaded read-only data where safe

Do not implement offline write queue in v1.

Do not allow offline mutation sync.

Business writes require server confirmation.

---

# 34. SEO Coding Standard

Public pages must support SEO.

Use:

* Metadata
* Open Graph metadata
* Structured data where useful
* Clean slugs
* Local keywords
* Fast static rendering
* Sanity content
* English + Bengali public content where planned

Dashboard pages do not need public SEO.

Do not expose dashboard pages to indexing.

---

# 35. Sanity Coding Standard

Sanity is for public content only.

Do not use Sanity for business records.

Sanity schemas must be owner-friendly.

Use:

* Simple field names
* Helper descriptions
* Slugs
* SEO fields
* Defaults where useful
* Preview configuration where useful

Avoid complicated nested CMS structures unless necessary.

---

# 36. Supabase Coding Standard

Supabase is used for:

* Auth
* Sessions
* OAuth
* Postgres
* RLS safety net
* Optional Realtime notifications

Rules:

* Browser client uses anon key only.
* Server client handles session-aware operations.
* Admin client/service role is server-only.
* Never expose service-role key.
* Never trust client-side role.
* RLS should protect data as safety net.

---

# 37. Prisma Coding Standard

Prisma is used for:

* Schema
* Migrations
* Server-side business queries where appropriate

Rules:

* Prisma only server-side.
* No Prisma in client components.
* No Prisma directly in route handlers for business queries.
* Use repository layer.
* Keep schema normalized.
* Avoid arrays.
* Avoid large JSON blobs.
* Use indexes for common filters.

---

# 38. Cloudinary Coding Standard

Cloudinary stores uploaded images.

Rules:

* Compress/resize images.
* Validate file type.
* Validate file size.
* Store secure URL.
* Store public ID.
* Store visibility.
* Store uploaded_by.
* Store related entity.
* Do not store image file in database.
* Do not store base64.

---

# 39. Gemini Coding Standard

Gemini is used only for owner AI assistant.

Rules:

* Owner-only.
* Read-only.
* No mutations.
* No database writes from AI.
* Use summarized report context.
* Avoid sending unnecessary sensitive data.
* AI errors must not break dashboard.
* AI output is advisory, not source of truth.

---

# 40. Comment Standard

This project requires detailed comments.

Comments should explain:

```text
WHY this file exists
WHAT business rule it protects
WHAT must never happen here
WHICH feature owns it
SECURITY considerations
```

Good comment:

```ts
/**
 * Creates a repair ticket only after a customer-approved estimate.
 *
 * Security:
 * - The frontend cannot create tickets directly.
 * - The estimate must belong to the requesting customer.
 * - The estimate must be in APPROVED status.
 * - Ticket code generation is server-only.
 */
```

Bad comment:

```ts
// create ticket
```

Do not add noisy comments that repeat obvious code.

Do not leave unresolved TODO comments in committed code.

---

# 41. Documentation Update Standard

When code changes architecture, workflow, UI, database, or security behavior, update docs.

Possible docs to update:

```text
context/02-architecture.md
context/03-feature-map.md
context/04-folder-structure.md
context/06-security-rules.md
context/08-database-rules.md
context/features/*.md
context/integrations/*.md
context/ui-registry.md
context/docs/progress-tracker.md
```

Do not silently change rules through code only.

---

# 42. Testing Standard

Version 1 requires unit tests for critical business logic.

Test:

* Permission helpers
* Role redirect helpers
* Service request transitions
* Estimate totals
* Estimate approval rules
* Repair ticket transitions by service mode
* Technician assignment checks
* Invoice totals
* Payment verification rules
* Auto-number generation
* Urgent fee rules
* Soft/hard delete guards
* Customer ownership checks

Tests should be readable and business-focused.

---

# 43. Data Fetching Standard

Fetch only what is needed.

Use pagination for large lists.

Use server-side filtering.

Do not load complete datasets into the browser.

Do not load full audit logs, reports, tickets, customers, or payments into Zustand for filtering.

Use indexes on common filters.

---

# 44. List/Table Standard

Large lists must support:

* Search
* Filter
* Sort where useful
* Pagination
* Empty state
* Loading state
* Error state

Examples:

* Service requests
* Repair tickets
* Customers
* Technicians
* Invoices
* Payments
* AMC contracts
* Notifications
* Audit logs

---

# 45. Date Standard

Use consistent date handling.

Date filters required:

```text
Today
This week
This month
Last month
Custom date range
```

Store timestamps consistently.

Display dates in user-friendly format.

Do not compare date strings carelessly.

Use server-side date range utilities where possible.

---

# 46. Security Secrets Standard

Secrets must never be exposed to the browser.

Never expose:

```text
SUPABASE_SERVICE_ROLE_KEY
DATABASE_URL
DIRECT_URL
CLOUDINARY_API_SECRET
SANITY_READ_TOKEN
SANITY_WEBHOOK_SECRET
VERCEL_DEPLOY_HOOK_URL
```

Only `NEXT_PUBLIC_` variables may be available in browser.

Do not prefix secrets with `NEXT_PUBLIC_`.

---

# 47. Environment Variable Standard

Every required env variable must be listed in `.env.example`.

`.env.example` contains variable names only, not real secrets.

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

---

# 48. Dependency Standard

Do not install new packages casually.

Before adding a dependency, ask:

```text
Can Next.js do this natively?
Can the current stack do this?
Can shadcn/ui handle this?
Will this hurt mobile performance?
Is this needed for production?
Is this maintained?
Does this require security review?
```

If a dependency is added, document it.

---

# 49. Forbidden Patterns

Never do these:

```text
Direct DB query in app/page.tsx
Direct DB query in app/api route for business logic
Business logic inside React components
One giant useAppStore
One giant global types.ts
One giant utils.ts
export *
Any use of Supabase service role in client code
Client-generated invoice/ticket/request numbers
Client-trusted invoice totals
Customer-visible internal notes
Technician pricing control
AI database mutations
Base UI usage
Random UI libraries
Image/base64 storage in database
Arrays in database
Invoice PDF generation/storage
Online payment gateway
In-app chat
Live GPS tracking
```

---

# 50. Pre-Commit Mental Checklist

Before considering code complete, verify:

```text
Is this in the correct feature?
Is the route thin?
Is server input validated with Zod?
Is permission checked server-side?
Is ownership/assignment checked?
Are business rules in services?
Are DB queries in repositories?
Are secrets server-only?
Are exports explicit?
Are comments useful?
Are tests added for critical logic?
Are docs updated if behavior changed?
Is customer/internal visibility respected?
Is mobile-first UI respected?
Is this avoiding unnecessary dependencies?
```

---

# 51. Final Coding Rule

Write code that a future developer and AI agent can safely continue.

Prioritize:

```text
Correctness
Security
Clarity
Maintainability
Performance
```

Do not prioritize cleverness.

Do not bypass architecture.

Do not silently change workflows.

Do not trust frontend data.

Do not hide business rules in UI.

Do not generate code from outdated assumptions.

Read the docs, check MCP/current documentation, then implement.
