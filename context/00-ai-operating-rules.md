# 00 — AI Operating Rules

This document is the highest-priority operating rulebook for every AI agent working on this project.

If this document conflicts with generated code, this document is correct.

If this document conflicts with an AI response, this document is correct.

If this document conflicts with assumptions, this document is correct.

If this document conflicts with older project notes, this document is correct unless the owner explicitly updates this file.

No AI agent is allowed to write, modify, delete, refactor, or generate code for this project without following this document first.

# Agent Execution Rules
- DO NOT run any build commands (e.g., `npm run build`, `next build`).
- DO NOT run local test suites or test runners.
- The user handles all compilation, verification, and terminal execution manually.
- Restrict your output entirely to file modifications and code generation.


---

# 1. Project Identity

This project is a production-ready full-stack web application for a single computer repair shop.

The system includes:

* SEO-focused public website
* Customer service request system
* Owner dashboard
* Technician dashboard
* Customer dashboard
* Repair ticket management
* Estimate approval workflow
* Invoice and manual payment workflow
* AMC / contract management
* In-app notifications
* Audit logs
* Reporting
* Owner-only read-only AI assistant
* PWA support
* Sanity-powered public content
* Cloudinary-powered image uploads
* Supabase-powered authentication and database

This is not a toy project.

This is not a demo project.

This is not a generic CRUD app.

This is a real business workflow system.

The AI agent must treat every decision as production-sensitive.

---

# 2. Absolute Rule Hierarchy

When working on this project, follow this order of authority:

```text
1. This file: 00-ai-operating-rules.md
2. Project overview
3. Architecture documentation
4. Security and RBAC documentation
5. Database rules
6. Feature-specific workflow documentation
7. UI rules and design tokens
8. Integration-specific documentation
9. MCP documentation
10. Official library documentation
11. Existing codebase patterns
12. General AI training knowledge
```

General AI training knowledge is the lowest authority.

Do not rely on memory when project documentation or MCP documentation exists.

---

# 3. Mandatory Reading Order Before Any Work

Before starting any task, the AI agent must read the required files in this order.

## 3.1 Always Read First

These files are mandatory for every session:

```text
00-ai-operating-rules.md
01-project-overview.md
02-architecture.md
03-feature-map.md
04-folder-structure.md
05-coding-standards.md
06-security-rules.md
07-auth-rbac.md
08-database-rules.md
09-api-rules.md
10-state-management.md
```

If these files exist and the AI agent does not read them, the task is invalid.

## 3.2 Read Before UI Work

Before creating or modifying UI:

```text
ui/ui-tokens.md
ui/ui-rules.md
ui/ui-registry.md
```

The AI agent must also inspect available design references in:

```text
context/design/
```

Design images are a visual source of truth.

Do not invent a visual style without checking available design references.

## 3.3 Read Before Feature Work

Before touching a feature, read that feature’s workflow document.

Examples:

```text
features/service-request-workflow.md
features/repair-ticket-workflow.md
features/estimate-workflow.md
features/invoice-workflow.md
features/payment-workflow.md
features/amc-workflow.md
features/notification-workflow.md
features/audit-log-workflow.md
features/ai-assistant-workflow.md
```

## 3.4 Read Before Integration Work

Before touching external integrations:

```text
integrations/supabase.md
integrations/sanity.md
integrations/cloudinary.md
integrations/vercel.md
integrations/pwa.md
```

## 3.5 Read Before SEO Work

Before touching public website, Sanity content, metadata, blog, or service pages:

```text
seo/seo-strategy.md
seo/sanity-content-model.md
seo/blog-strategy.md
seo/location-pages.md
```

---

# 4. MCP-First Rule

The AI agent must check relevant MCP documentation before implementing library-specific code.

This is mandatory for:

* Next.js
* React
* Supabase
* Prisma
* Sanity
* Cloudinary
* Tailwind CSS v4
* shadcn/ui
* Framer Motion
* Zod
* Zustand
* Gemini
* Vercel
* PWA/service worker behavior

The AI agent must not assume APIs from training data.

Frameworks change.

Libraries change.

Next.js especially changes.

If MCP documentation is available, it must be checked before code generation.

If MCP documentation is unavailable, check official documentation or existing project patterns before coding.

---

# 5. Framework Freshness Rule

The AI agent must never assume current framework behavior.

Important examples:

* Use Next.js App Router only.
* Do not use Pages Router.
* Do not assume old middleware patterns.
* Use Next.js Proxy patterns where current documentation requires it.
* Do not assume Tailwind v3 config behavior in Tailwind v4.
* Do not create `tailwind.config.ts` for tokens unless documentation explicitly requires it.
* Do not assume Supabase auth or session APIs from memory.
* Do not assume Sanity webhook behavior from memory.
* Do not assume PWA package behavior from memory.

Before using framework-specific APIs, verify current documentation.

---

# 6. Tech Stack Lock

The project stack is:

```text
Next.js 16 App Router
React 19
TypeScript strict
Tailwind CSS v4
shadcn/ui
Remix Icons
Framer Motion
Zustand
Zod
Supabase Auth + Supabase Postgres
Prisma for schema and migrations
Cloudinary for image storage
Sanity for public CMS
Gemini free API for owner AI assistant
Vercel hosting
PWA
```

Do not replace these tools without explicit owner approval.

Do not introduce alternative tools unless the owner asks.

Do not use Firebase.

Do not use Clerk.

Do not use Base UI.

Do not add a payment gateway.

Do not add email, SMS, or WhatsApp infrastructure.

Do not add in-app chat.

Do not add inventory management.

Do not add live technician GPS tracking.

---

# 7. Core Product Scope

The product supports:

* Single repair shop
* One owner
* Multiple technicians
* Customer accounts
* Online service requests
* Walk-in service support
* Doorstep service
* Pickup/drop support
* AMC / contract support
* Technician assignment
* Estimate approval before work starts
* Repair ticket creation after estimate approval
* Manual invoice and payment workflow
* Dashboard-only notifications
* HTML invoice pages
* Google Business Profile review redirect
* SEO public website
* Static public pages generated from Sanity content
* Owner-only read-only AI assistant

The product does not support:

* Multi-shop / multi-branch architecture
* Multi-tenant SaaS architecture
* Online payment gateway
* In-app chat
* Email notifications
* SMS notifications
* WhatsApp API notifications
* Inventory or stock management
* Internal review/rating system
* Live GPS tracking
* Guest booking
* Customer CSV/JSON export
* PDF invoice generation and storage
* AI-controlled database mutations
* Technician self-registration
* Customer-visible internal workflow

---

# 8. Business Workflow Lock

The main workflow is:

```text
Customer signs up or logs in
↓
Customer completes mandatory profile
↓
Customer creates service request
↓
Owner reviews service request
↓
Owner creates estimate
↓
Customer approves or rejects estimate
↓
If approved, repair ticket is created
↓
Owner assigns technician
↓
Technician performs work
↓
Technician updates repair progress
↓
Owner generates invoice
↓
Customer pays technician manually
↓
Technician marks payment received
↓
Customer confirms completion or reports issue
↓
Owner verifies and closes ticket
↓
Customer may leave Google review via redirect
```

A service request is not the same as a repair ticket.

The AI agent must never merge these concepts.

A service request is a customer-submitted request.

A repair ticket is approved work created after estimate approval.

---

# 9. User Roles

Version 1 has exactly three roles:

```text
owner
technician
customer
```

No custom roles in version 1.

The system uses a hardcoded permission map in code.

Do not scatter raw role checks everywhere.

Use permission helper functions.

Example:

```text
hasPermission(user, "create_estimate")
```

Avoid:

```text
if (user.role === "owner")
```

except inside central authorization utilities.

---

# 10. Role Rules

## 10.1 Owner

Owner can:

* Manage technicians
* Manage service categories
* Manage settings
* Review service requests
* Create estimates
* Revise estimates
* Close rejected requests
* Create repair tickets after estimate approval
* Assign technicians
* Override assignments
* Generate invoices
* Verify payments
* Close tickets
* Manage AMC contracts
* View reports
* Export data
* Use owner AI assistant
* Manage Sanity content separately
* Trigger backup/export workflows

## 10.2 Technician

Technician can:

* Log in using owner-created credentials
* View assigned tickets
* View assigned AMC visits
* Update assigned ticket status
* Add internal notes
* Upload repair photos
* Mark payment received
* Use Get Directions button
* View own technician dashboard
* View own notifications

Technician cannot:

* Self-register
* Create account
* Create estimate
* Edit estimate
* Set price
* Generate invoice
* Edit invoice amount
* Verify final payment
* Close ticket finally
* Manage customers
* View owner reports
* View unassigned tickets unless explicitly permitted
* Access Sanity Studio
* Access owner AI assistant

## 10.3 Customer

Customer can:

* Sign up with email/password
* Sign up with Google
* Complete mandatory profile
* Create service request
* Upload request photos
* View own requests
* View own estimates
* Approve or reject own estimates
* View own repair tickets
* View own invoice HTML pages
* Confirm completion
* Report issue
* View own notifications
* Open Google review link after completion

Customer cannot:

* Book without login
* Book without completing profile
* View other customer data
* View internal technician notes
* View owner workflow
* View technician assignment details unless intentionally exposed
* View business reports
* Modify ticket status directly
* Modify prices
* Modify invoices
* Export CSV/JSON data
* Access Sanity Studio
* Access owner AI assistant

---

# 11. Authentication Rules

Authentication uses Supabase Auth.

Supported auth methods:

```text
Email/password
Google OAuth
```

Customer self-registration is allowed.

Technician self-registration is forbidden.

Owner creates technician accounts.

Owner account is created manually before launch and verified using configured owner email.

First user must never automatically become owner.

Frontend must never assign roles.

Role assignment must be server-controlled.

---

# 12. Mandatory Customer Profile Completion

Customer profile completion is strictly mandatory.

Required fields:

```text
Full name
Email
Phone number
Full address
City / area
PIN code
Optional landmark
```

Google signup does not bypass profile completion.

If customer profile is incomplete, the customer must be redirected to:

```text
/dashboard/customer/complete-profile
```

Customer cannot create service requests until profile is complete.

This rule must be enforced on the server, not only in the UI.

---

# 13. Technician Account Rule

Technician accounts are created by owner only.

Owner provides:

```text
Name
Email
Phone
Skill/service categories
Permissions through role
Temporary password
Active/disabled status
```

Technician logs in using the owner-created temporary password.

Technician does not complete profile after login.

Technician does not self-register.

---

# 14. Route Rules

Auth routes:

```text
/auth/login
/auth/signup
```

Dashboard routes:

```text
/dashboard/owner
/dashboard/technician
/dashboard/customer
```

Customer booking route:

```text
/dashboard/customer/book-new-service
```

Role redirect after login:

```text
Owner      → /dashboard/owner
Technician → /dashboard/technician
Customer   → /dashboard/customer
```

Public pages:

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

Sanity Studio route is separate from dashboard:

```text
/studio
```

or:

```text
/cms
```

Sanity Studio must not be part of the business dashboard navigation.

---

# 15. Route Protection Rules

Use both:

```text
Next.js Proxy
+
Server-side authorization checks
```

Proxy blocks unauthenticated users from protected dashboard routes.

Proxy is not the complete security system.

Every sensitive operation still requires:

```text
Server session check
Role check
Permission check
Ownership check
Zod validation
Repository-level scoping
Audit logging where needed
```

Never trust proxy alone.

Never trust frontend route guards alone.

---

# 16. Security Rules

Security is more important than convenience.

The frontend is never trusted.

Client validation is only for user experience.

Server validation is mandatory.

Every mutation must be validated on the server using Zod.

Every sensitive action must check permission on the server.

Every database query must be scoped.

Examples:

* Customer can only read own requests.
* Customer can only approve own estimates.
* Technician can only update assigned tickets.
* Technician cannot change price.
* Owner can access full shop data.
* AI assistant is owner-only and read-only.
* Service-role keys must never reach the browser.

---

# 17. Backend Architecture Rule

API routes must never contain direct business database queries.

Forbidden:

```text
Route Handler → Database
```

Required:

```text
Route Handler
↓
Feature Service
↓
Repository
↓
Database
```

or:

```text
Server Action
↓
Feature Service
↓
Repository
↓
Database
```

Route handlers are transport boundaries only.

They parse requests, call services, and return responses.

Business rules live in services.

Database access lives in repositories.

---

# 18. Feature-First Architecture Rule

The project must use a strict feature-first architecture.

Features must be isolated.

Example:

```text
features/
├── auth/
├── customers/
├── technicians/
├── service-requests/
├── repair-tickets/
├── estimates/
├── invoices/
├── payments/
├── notifications/
├── amc/
├── reports/
├── ai-assistant/
├── settings/
├── files/
```

Each feature owns its own:

```text
components/
actions/
services/
repositories/
schemas/
types/
hooks/
stores/
utils/
index.ts
README.md
```

A feature must not import another feature’s internal files.

Cross-feature access must happen through explicit public exports.

---

# 19. Export Rules

Never use:

```ts
export *
```

All exports must be explicit and named.

Allowed:

```ts
export { createServiceRequest } from "./actions/create-service-request";
export { ServiceRequestForm } from "./components/ServiceRequestForm";
export { serviceRequestSchema } from "./schemas/service-request.schema";
```

Forbidden:

```ts
export * from "./actions";
export * from "./components";
```

The `index.ts` file is a feature contract.

It must help developers and AI agents understand what the feature exposes.

---

# 20. App Folder Rule

The `app/` folder must stay minimal.

The app folder owns:

* Routing
* Layout composition
* Route groups
* Loading/error boundaries
* Thin page wrappers
* API transport boundaries

The app folder must not own:

* Business logic
* Database queries
* Complex state
* Feature implementation
* Large UI components
* Validation rules
* Permission logic

Pages should import feature screens.

Example:

```tsx
import { OwnerDashboardScreen } from "@/features/dashboard";

export default function OwnerDashboardPage() {
  return <OwnerDashboardScreen />;
}
```

---

# 21. Database Rules

Supabase Postgres is the database.

Prisma is used for schema and migrations.

Database must be optimized for Supabase free tier constraints.

Rules:

* No arrays in database.
* Avoid large JSON blobs.
* Normalize data.
* Use join tables.
* Store files in Cloudinary, not database.
* Store image URLs only.
* Use UUID primary keys.
* Use human-readable codes for display/search.
* Use indexes on foreign keys and common filters.
* Use soft delete by default.
* Use audit logs for important actions.
* Avoid duplicated text where possible.
* Do not store generated PDFs.
* Do not store base64 images.
* Do not store binary files.

The Supabase 500 MB database limit must be respected.

---

# 22. No Array Rule

Do not store arrays in database columns.

Forbidden examples:

```text
skills text[]
image_urls text[]
assigned_technicians uuid[]
status_history jsonb[]
```

Use relational tables instead.

Examples:

```text
repair_assignments
ticket_photos
estimate_items
invoice_items
audit_logs
notification_recipients
```

This rule exists to keep the database normalized, searchable, maintainable, and storage-efficient.

---

# 23. Image Storage Rule

All photos are stored in Cloudinary.

Database stores only metadata:

```text
image_url
cloudinary_public_id
uploaded_by
related_entity_type
related_entity_id
visibility
created_at
```

Photos must be compressed/resized.

Allowed uploads:

```text
jpg
jpeg
png
webp
```

Do not allow:

```text
pdf
doc
docx
zip
exe
video
```

Default image visibility is internal/private.

Owner or technician may mark specific photos customer-visible.

---

# 24. Invoice Rule

Invoices are HTML pages.

Do not generate invoice PDFs on the server.

Do not store generated invoice PDFs.

Customer can open invoice HTML page and use browser print/save-as-PDF.

Invoice data must be stored structurally:

```text
invoices
invoice_items
payments
```

Invoice numbers are generated server-side.

Frontend must never generate invoice numbers.

---

# 25. Auto Numbering Rule

All major records use server-generated human-readable codes.

Examples:

```text
REQ-2026-0001
TKT-2026-0001
EST-2026-0001
INV-2026-0001
AMC-2026-0001
PAY-2026-0001
```

Rules:

* UUID remains primary key.
* Code is for display/search.
* Code must be unique.
* Code generated on server only.
* Owner can configure prefixes.
* Optional yearly reset is allowed.
* Frontend must never generate business codes.

---

# 26. Delete Rule

Default delete behavior is soft delete.

Use:

```text
is_active = false
deleted_at
deleted_by
```

Hard delete is restricted.

Hard delete must:

* Be owner-only
* Require permission
* Require strict confirmation
* Be server-validated
* Be audit-logged
* Show strong warning
* Never break invoices, reports, audit logs, or historical references

For important business records, confirmation must require typing the exact record code.

Example:

```text
TKT-2026-0001
```

For simple settings records, confirmation may require typing:

```text
DELETE
```

---

# 27. Audit Log Rule

Important actions must be audit-logged.

Examples:

* User login-sensitive events where needed
* Technician account created
* Service request submitted
* Estimate created
* Estimate approved/rejected
* Re-estimate created
* Ticket created
* Technician assigned
* Ticket status changed
* Invoice generated
* Payment marked received
* Owner verified payment
* Ticket closed
* AMC contract created/updated
* Export generated
* Hard delete attempted
* Settings changed

Audit logs must be stored as rows, not arrays or JSON timelines.

Audit retention is configurable by owner.

Default recommendation: 1 year.

Financial and invoice history must not be automatically deleted.

---

# 28. Notification Rule

Notifications are in-app only.

No email.

No SMS.

No WhatsApp API.

No push notification requirement in v1.

Notifications are stored in Supabase.

Notification bell shows unread notifications only.

Read notifications remain available in simple notification history.

Notification behavior:

* Auto mark as read when opened.
* Manual mark as read supported.
* Mark all as read supported.
* Simple notification history page per role.

Realtime may be used only for notifications if within free usage limits.

Realtime is optional enhancement.

Database remains source of truth.

---

# 29. PWA Rule

The full application is a PWA.

PWA must support:

* Installable app
* Mobile-first layout
* App icon
* Splash screen
* Cached shell
* Offline fallback
* Last-loaded read-only data where safe

Do not implement offline write queue in v1.

Do not allow offline mutations for:

* Estimate approval
* Ticket status update
* Payment marking
* Invoice generation
* Account changes
* AMC updates

Business actions must be server-confirmed.

---

# 30. Navigation Rule

Public website uses top navbar.

Dashboard desktop uses sidebar navigation.

Mobile/PWA dashboard uses bottom navigation.

Customer and technician UI must be mobile-first.

Owner dashboard can be desktop-optimized but must remain responsive.

---

# 31. Public Website Rule

Public website is SEO-first.

Pages include:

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

Public content is managed in Sanity.

Public pages are statically generated where possible.

Do not fetch Sanity dynamically at request time for normal visitors.

Sanity content is fetched at build time.

Content updates are handled through validated webhook and deploy/revalidation flow.

Primary SEO area:

```text
Purba Medinipur / East Medinipur, West Bengal
```

Public website supports English + Bengali for discovery and SEO.

Dashboard remains English only.

---

# 32. Sanity Rule

Sanity manages only public website content.

Sanity may manage:

* Home page content
* Hero text
* Hero image
* CTA text
* Services page content
* Service landing pages
* About page content
* Contact page content
* Blog posts
* FAQs
* SEO metadata
* Location landing pages

Sanity must not manage:

* Customers
* Technicians
* Service requests
* Repair tickets
* Estimates
* Invoices
* Payments
* AMC business records
* Notifications
* Audit logs
* Permissions

Sanity Studio is for owner use.

Keep Sanity schemas owner-friendly.

Avoid complex nested structures unless necessary.

Use helper text, default values, and simple fields.

---

# 33. Sanity Webhook Rule

Sanity changes must reflect automatically.

Preferred low-cost flow:

```text
Owner updates Sanity
↓
Sanity webhook fires
↓
Next.js route validates secret
↓
Trigger Vercel deploy hook or path revalidation
↓
Static public pages update
```

Normal visitors must not trigger Sanity fetches or serverless functions.

The webhook function runs only when content changes.

Webhook must validate secret/signature.

Do not expose deploy hook secrets to client.

---

# 34. Google Review Rule

Do not build custom review system.

No internal star rating.

No review database table.

After completion, customer may click “Leave a Review”.

That button redirects to Google Business Profile review link.

Marketing site can display Google reviews from Google Business Profile if integration is available.

---

# 35. AI Assistant Rule

AI assistant is owner-only.

AI assistant uses Gemini free API.

AI assistant is read-only.

AI can:

* Summarize business activity
* Analyze reports
* Explain trends
* Surface overdue work
* Review audit patterns
* Analyze technician workload
* Analyze AMC contract status
* Suggest actions to owner

AI cannot:

* Create records
* Modify records
* Delete records
* Assign technicians
* Create estimates
* Modify prices
* Generate invoices
* Mark payments
* Close tickets
* Change settings
* Change permissions
* Execute database mutations

AI output is advisory only.

System must work without AI.

AI failure must never block core workflows.

---

# 36. Reporting Rule

Owner dashboard is a summary command center.

It must show what needs attention.

Reports are required.

Reports must support date filters:

```text
Today
This week
This month
Last month
Custom date range
```

Reports may include:

* New requests
* Pending estimates
* Awaiting customer approval
* Active repairs
* AMC visits due
* Payments pending
* Revenue
* Technician workload
* Recent activity
* Customer count
* Estimate approval/rejection trends
* Completed repairs over time
* Repair category breakdown

---

# 37. Service Mode Rule

Repair ticket workflow depends on service mode.

Supported service modes:

```text
shop_service
doorstep_service
pickup_drop
amc_visit
```

Do not use one generic ticket status workflow for every service mode.

Doorstep service may be resolved onsite.

Doorstep service may convert into shop repair if technician decides device must be taken to shop.

No live GPS tracking.

Use Get Directions button only.

Get Directions opens Google Maps using customer address.

---

# 38. Notes Visibility Rule

Customer must never see internal owner/technician workflow.

Separate customer-safe updates from internal notes.

Customer can see:

* Own ticket status
* Own estimates
* Own invoices
* Own payment status
* Customer-visible updates
* Customer-visible photos only

Customer cannot see:

* Internal notes
* Owner decision notes
* Technician internal workflow
* Audit logs
* Technician workload
* Assignment discussion
* Business reports

---

# 39. State Management Rule

Use Zustand.

Do not create one giant global store.

Allowed global state:

```text
auth/session display state
active role
notification count
theme/UI shell state
```

Feature state belongs inside the feature.

Examples:

```text
features/service-requests/stores
features/repair-tickets/stores
features/amc/stores
features/invoices/stores
```

Server remains source of truth.

Do not duplicate important business state in client stores unless necessary for UI.

---

# 40. UI Library Rule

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

unless explicitly approved by owner.

AI must check shadcn MCP before generating UI components.

Use Remix Icons for icons.

Use Framer Motion carefully for smooth transitions only.

Do not over-animate.

Mobile performance matters.

---

# 41. UI Token Rule

Never hardcode colors in components.

Never use raw Tailwind color scale classes like:

```text
bg-purple-500
text-gray-600
border-gray-200
```

Use project tokens from `ui-tokens.md`.

Tailwind v4 tokens live in `@theme`.

Do not create a Tailwind config for colors unless project documentation changes.

---

# 42. Comment Rule

This project is built for AI-agent-driven development and future human maintainers.

Detailed comments are required.

Every non-trivial file should explain:

```text
WHY this exists
WHAT it does
WHAT it must never do
WHICH feature owns it
SECURITY considerations
```

Comments should explain architecture and business intent.

Do not write useless comments that only repeat the code.

Do not leave TODO comments in committed code.

---

# 43. Testing Rule

Version 1 requires unit tests for critical business logic.

Test at least:

* Permission helpers
* Role access helpers
* Service request status transitions
* Repair ticket transitions by service mode
* Estimate calculations
* Invoice calculations
* Auto-number generation
* Urgent fee rules
* Soft delete guards
* Hard delete guards
* Customer ownership checks
* Technician assignment checks

Full integration testing is not required in v1 unless explicitly requested.

---

# 44. Backup and Export Rule

Owner can use both:

```text
Supabase dashboard backup
+
In-app export
```

In-app export supports selected business data.

Examples:

```text
Customers
Service requests
Repair tickets
Invoices
Payments
AMC contracts
Audit logs
```

Export formats:

```text
CSV
JSON
```

Rules:

* Owner-only
* Permission-protected
* Server-generated
* Date-filtered where useful
* Audit-logged
* No frontend direct database export

Customers do not get CSV/JSON export.

Customers can use browser print/save-as-PDF from invoice HTML page.

---

# 45. Search and Filter Rule

Search and filters are required across major modules.

Required modules:

```text
Service requests
Repair tickets
Customers
Technicians
Invoices
Payments
AMC contracts
Notifications
Audit logs
Reports
```

Search/filter logic must be server-safe.

Large tables should use pagination.

Do not load unnecessary full datasets into the browser.

---

# 46. Urgent Booking Rule

Customer may request urgent service.

If urgent service is selected, the UI must clearly explain:

```text
Urgent service may include extra charges.
Final urgent charge will be confirmed by the owner in the estimate.
```

System may suggest priority.

Owner confirms final priority.

Owner sets final urgent fee in estimate.

Technician cannot set urgent fee.

Frontend cannot decide final pricing.

---

# 47. Pricing Rule

Only owner can set prices.

Only owner can create or modify estimates.

Only owner can create invoices.

Technician cannot set pricing.

Customer cannot modify pricing.

Frontend must never be trusted for totals.

All totals must be calculated and validated on the server.

---

# 48. Manual Payment Rule

No online payment gateway.

Customer pays manually.

Technician may collect payment.

Technician marks payment received.

Owner verifies payment.

Payment status is stored in database.

Payment updates must be audit-logged.

---

# 49. AMC Rule

AMC / contract management is required.

AMC supports:

* Business/school/office clients
* Contract records
* Scheduled maintenance visits
* Monthly schedules
* Quarterly schedules
* Half-yearly schedules
* Yearly schedules
* Custom dates
* Owner-controlled settings
* AMC visit dashboard summary
* AMC visit history

AMC must be its own feature.

Do not mix AMC logic directly into normal repair tickets.

---

# 50. Build Process Rule

Every feature must be built UI-first with mock data where practical.

Then logic is connected step by step.

No invisible backend-only phase unless database/security setup requires it.

Every feature must be visible and testable before moving on.

After completing a feature, update:

```text
context/docs/progress-tracker.md
ui-registry.md if UI changed
feature README if workflow changed
```

---

# 51. Dependency Rule

Do not install new packages casually.

Before adding any dependency, check:

```text
1. Can Next.js do this natively?
2. Can existing stack do this?
3. Does shadcn/ui already cover this?
4. Is this package necessary for production?
5. Will this increase bundle size?
6. Is this safe for mobile-first PWA?
```

If a dependency is added, update the dependency list in the relevant documentation.

---

# 52. Failure Handling Rule

Core business flows must not fail silently.

User-facing errors must be human-readable.

Do not expose raw internal errors to users.

Log server errors with context.

AI assistant errors must not break dashboards.

Cloudinary upload errors must not corrupt request/ticket data.

Sanity webhook errors must not affect dashboard data.

Realtime failure must not hide database notifications.

---

# 53. Final Pre-Code Checklist

Before writing code, the AI agent must verify:

```text
Have I read 00-ai-operating-rules.md?
Have I read project overview?
Have I read architecture?
Have I read the relevant feature workflow?
Have I checked MCP docs for the libraries involved?
Have I checked existing code patterns?
Is this feature-first?
Is this server-validated?
Is this permission-checked?
Is this database-optimized?
Am I avoiding arrays in DB?
Am I avoiding direct DB calls from route handlers?
Am I using explicit exports?
Am I keeping app/ minimal?
Am I respecting UI tokens?
Am I preserving customer/internal visibility boundaries?
Am I avoiding unnecessary dependencies?
Do I need to update progress tracker or UI registry?
```

If the answer to any required item is no, stop and fix that before coding.

---

# 54. Final Rule

Do not be clever.

Do not overbuild.

Do not silently change architecture.

Do not invent new workflows.

Do not bypass security.

Do not trust the frontend.

Do not mix features.

Do not ignore documentation.

Do not use outdated framework assumptions.

Build exactly what the business needs, in the documented architecture, with strict server-side safety.

This file is mandatory.

This file is the first source of truth.

Every AI agent must obey it.
