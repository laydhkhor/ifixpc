# 03 — Feature Map

This document defines the complete feature map for the computer repair shop management system.

Every AI agent must read this file after:

```text
00-ai-operating-rules.md
01-project-overview.md
02-architecture.md
```

This file explains **which features exist**, **what each feature owns**, **what each feature must not own**, and **how features connect without breaking feature-first architecture**.

---

# 1. Purpose of This File

The purpose of this file is to stop AI agents from mixing business logic across unrelated folders.

This project must follow strict feature-first architecture.

Each feature must be isolated.

Each feature must expose only safe public APIs through explicit named exports.

No feature should reach into another feature’s private folders.

---

# 2. Feature-First Rule

The main feature folder is:

```text
features/
```

Each business module gets its own feature folder.

A feature may contain:

```text
actions/
components/
screens/
services/
repositories/
schemas/
types/
hooks/
stores/
utils/
constants/
tests/
README.md
index.ts
```

Not every feature needs every folder.

But if a folder is needed, use the standard names.

---

# 3. Feature Import Rule

Allowed:

```ts
import { createNotification } from "@/features/notifications";
import { requirePermission } from "@/features/auth";
import { generateInvoice } from "@/features/invoices";
```

Forbidden:

```ts
import { createNotification } from "@/features/notifications/services/create-notification.service";
import { requirePermission } from "@/features/auth/lib/permissions";
import { generateInvoice } from "@/features/invoices/services/generate-invoice.service";
```

A feature must not import another feature’s internal files.

Cross-feature usage must happen through the target feature’s `index.ts`.

---

# 4. Export Rule

Never use:

```ts
export * from "./components";
export * from "./services";
export * from "./actions";
```

Use explicit named exports only.

Example:

```ts
export { CustomerDashboardScreen } from "./screens/CustomerDashboardScreen";
export { createServiceRequest } from "./actions/create-service-request";
export { serviceRequestSchema } from "./schemas/service-request.schema";
export type { ServiceRequestStatus } from "./types/service-request.types";
```

The `index.ts` file is the public contract of a feature.

It must be readable by humans and AI agents.

---

# 5. Complete Feature List

Version 1 features:

```text
auth
users
customers
technicians
service-categories
service-requests
estimates
repair-tickets
repair-assignments
invoices
payments
notifications
amc
reports
ai-assistant
settings
files
audit-logs
dashboard
marketing
cms
seo
exports
```

These features should remain separate unless the owner explicitly changes the architecture.

---

# 6. Feature Dependency Direction

Feature dependencies must be controlled.

General dependency direction:

```text
UI screens
↓
Feature actions
↓
Feature services
↓
Feature repositories
↓
Database / external services
```

Cross-feature communication should happen through public feature APIs.

Example:

```text
service-requests service
↓
estimates public API
↓
notifications public API
↓
audit-logs public API
```

Do not create circular dependencies.

If two features need shared behavior, move the shared behavior into:

```text
shared/
```

or:

```text
server/
```

only when it is truly cross-feature.

---

# 7. Core Feature Relationship Map

Main business flow:

```text
auth
↓
customers
↓
service-requests
↓
estimates
↓
repair-tickets
↓
repair-assignments
↓
technicians
↓
invoices
↓
payments
↓
notifications
↓
audit-logs
```

AMC flow:

```text
customers / organizations
↓
amc
↓
repair-tickets or amc-visits
↓
technicians
↓
invoices / payments
↓
reports
```

Public website flow:

```text
cms
↓
marketing
↓
seo
↓
public pages
```

AI assistant flow:

```text
auth
↓
reports
↓
ai-assistant
```

---

# 8. Feature: auth

Folder:

```text
features/auth/
```

## Owns

* Login screen logic
* Signup screen logic
* Auth callback handling
* Session helpers
* Role redirect logic
* Permission helper exports
* Server-side auth guards
* Customer profile completion redirect checks
* Technician disabled-account checks
* Owner email safety check
* Auth-related schemas
* Auth-related UI components

## Must expose

```ts
export { LoginScreen } from "./screens/LoginScreen";
export { SignupScreen } from "./screens/SignupScreen";
export { requireSession } from "./services/require-session";
export { requirePermission } from "./services/require-permission";
export { getRoleRedirectPath } from "./utils/get-role-redirect-path";
export { hasPermission } from "./utils/has-permission";
```

## Must not own

* Customer business profile fields beyond auth flow
* Technician management UI
* Service requests
* Repair ticket logic
* Pricing logic
* Invoice logic
* Sanity login
* AI assistant logic

## Notes

Supabase Auth is identity source of truth.

Frontend must never assign roles.

First user must never automatically become owner.

---

# 9. Feature: users

Folder:

```text
features/users/
```

## Owns

* Shared user profile record access
* User role lookup
* Active/disabled status
* Basic user display helpers
* User profile repository
* User-role-safe query helpers

## Must not own

* Customer-specific profile forms
* Technician creation forms
* Owner dashboard
* Auth login UI
* Business permissions map if auth owns it

## Notes

This feature exists to avoid duplicating user lookup logic in customer, technician, and owner features.

---

# 10. Feature: customers

Folder:

```text
features/customers/
```

## Owns

* Customer profile completion
* Customer profile edit
* Customer address data
* Customer dashboard customer-specific profile widgets
* Customer list for owner
* Customer detail screen for owner
* Customer ownership helpers
* Customer organization type support if needed
* Personal customer and organization customer distinction

## Must expose

```ts
export { CustomerProfileCompletionScreen } from "./screens/CustomerProfileCompletionScreen";
export { CustomerProfileForm } from "./components/CustomerProfileForm";
export { requireCustomerProfileComplete } from "./services/require-customer-profile-complete";
export { getCustomerByUserId } from "./repositories/customer.repository";
```

## Must not own

* Service request creation logic
* Repair ticket workflow
* Estimates
* Invoices
* Payments
* AMC contracts directly

## Notes

Customer must complete profile before booking.

Required fields:

```text
Full name
Email
Phone number
Full address
City / area
PIN code
Landmark optional
```

Google signup does not bypass profile completion.

---

# 11. Feature: technicians

Folder:

```text
features/technicians/
```

## Owns

* Technician management by owner
* Technician account creation workflow
* Technician list
* Technician detail
* Technician active/disabled status
* Technician skill/service-category mapping
* Technician dashboard summary
* Technician performance summary
* Technician availability metadata if needed

## Must expose

```ts
export { TechnicianDashboardScreen } from "./screens/TechnicianDashboardScreen";
export { TechnicianManagementScreen } from "./screens/TechnicianManagementScreen";
export { createTechnicianAccount } from "./actions/create-technician-account";
export { disableTechnician } from "./actions/disable-technician";
export { getTechnicianByUserId } from "./repositories/technician.repository";
```

## Must not own

* Repair ticket status transition rules
* Payment verification
* Estimate creation
* Invoice creation
* Owner reports

## Notes

Technicians cannot self-register.

Owner creates technician account.

Technician uses mobile-first dashboard.

Disabled technician cannot access dashboard actions.

---

# 12. Feature: service-categories

Folder:

```text
features/service-categories/
```

## Owns

* Operational service categories
* Owner-managed category settings
* Category enable/disable
* Category sorting
* Category base metadata
* Category selection options for service request form

## Examples

```text
Laptop Repair
Desktop Repair
CCTV Installation
CCTV Maintenance
Printer Repair
Network Setup
Software Installation
Data Recovery
```

## Must not own

* Sanity service landing pages
* SEO service pages
* Estimate pricing logic
* Ticket workflow

## Important distinction

Business service categories live in Supabase.

Marketing service pages live in Sanity.

Do not confuse them.

---

# 13. Feature: service-requests

Folder:

```text
features/service-requests/
```

## Owns

* Customer service request creation
* Request draft/submitted status
* Owner request review
* Customer request list
* Owner request list
* Request status transitions before ticket creation
* Request urgency data
* Request photo linkage
* Request-to-estimate relationship
* Request closure/cancellation
* Request conversion to repair ticket after estimate approval

## Statuses

```text
Draft
Submitted
Under Review
Estimate Sent
Estimate Approved
Estimate Rejected
Re-estimate Sent
Converted To Ticket
Closed
Cancelled
```

## Must expose

```ts
export { CustomerBookServiceScreen } from "./screens/CustomerBookServiceScreen";
export { OwnerServiceRequestsScreen } from "./screens/OwnerServiceRequestsScreen";
export { createServiceRequest } from "./actions/create-service-request";
export { reviewServiceRequest } from "./actions/review-service-request";
export { serviceRequestSchema } from "./schemas/service-request.schema";
export type { ServiceRequestStatus } from "./types/service-request.types";
```

## Must not own

* Final repair ticket status flow
* Invoice generation
* Payment workflow
* Technician assignment after ticket creation
* AMC contract logic

## Notes

A service request is not a repair ticket.

Ticket is created only after estimate approval.

---

# 14. Feature: estimates

Folder:

```text
features/estimates/
```

## Owns

* Estimate creation by owner
* Estimate revision
* Estimate line items
* Estimate totals
* Estimate approval by customer
* Estimate rejection by customer
* Estimate status
* Urgent fee confirmation
* Estimate server-side calculations
* Estimate approval permission checks
* Estimate rejection notification

## Estimate statuses

```text
Draft
Sent
Approved
Rejected
Revised
Expired
Cancelled
```

## Must expose

```ts
export { OwnerCreateEstimateScreen } from "./screens/OwnerCreateEstimateScreen";
export { CustomerEstimateApprovalScreen } from "./screens/CustomerEstimateApprovalScreen";
export { createEstimate } from "./actions/create-estimate";
export { approveEstimate } from "./actions/approve-estimate";
export { rejectEstimate } from "./actions/reject-estimate";
export { calculateEstimateTotals } from "./services/calculate-estimate-totals";
```

## Must not own

* Repair ticket status updates
* Invoice payment verification
* Technician work logs
* Customer profile management

## Notes

Only owner can set estimate prices.

Customer can approve/reject only own estimates.

Technician cannot create or edit estimates.

Frontend totals are never trusted.

---

# 15. Feature: repair-tickets

Folder:

```text
features/repair-tickets/
```

## Owns

* Repair ticket creation after estimate approval
* Ticket status transitions
* Ticket service mode rules
* Owner ticket list
* Technician assigned ticket list
* Customer ticket view
* Customer-safe ticket updates
* Internal ticket notes boundary
* Ticket completion flow
* Customer confirm/report issue flow
* Waiting for parts state
* Doorstep/shop/pickup flow rules

## Service modes

```text
shop_service
doorstep_service
pickup_drop
amc_visit
```

## Must expose

```ts
export { OwnerTicketsScreen } from "./screens/OwnerTicketsScreen";
export { TechnicianTicketsScreen } from "./screens/TechnicianTicketsScreen";
export { CustomerTicketsScreen } from "./screens/CustomerTicketsScreen";
export { updateTicketStatus } from "./actions/update-ticket-status";
export { confirmTicketCompletion } from "./actions/confirm-ticket-completion";
export { reportTicketIssue } from "./actions/report-ticket-issue";
export { validateTicketTransition } from "./services/validate-ticket-transition";
```

## Must not own

* Technician account creation
* Estimate price calculation
* Invoice total calculation
* Payment verification
* Sanity content

## Notes

Ticket workflow depends on service mode.

Do not create one careless generic status system.

Technician can update only assigned tickets.

Customer cannot directly mutate internal status.

---

# 16. Feature: repair-assignments

Folder:

```text
features/repair-assignments/
```

## Owns

* Technician assignment to tickets
* Multiple technician support for big jobs
* Assignment status
* Assignment history
* Owner manual assignment
* Auto-assignment suggestion helper if needed
* Technician assigned-ticket access checks

## Must expose

```ts
export { assignTechnicianToTicket } from "./actions/assign-technician-to-ticket";
export { removeTechnicianFromTicket } from "./actions/remove-technician-from-ticket";
export { getAssignedTechnicians } from "./repositories/repair-assignment.repository";
export { requireAssignedTechnician } from "./services/require-assigned-technician";
```

## Must not own

* Technician profile management
* Ticket business workflow
* Payment collection logic
* Reports aggregation

## Notes

Use many-to-many assignment model.

Do not store one `technician_id` directly on ticket as final design.

Use assignment table.

---

# 17. Feature: invoices

Folder:

```text
features/invoices/
```

## Owns

* Invoice generation by owner
* Invoice line items
* Invoice total calculation
* Invoice HTML page data
* Invoice number generation request
* Invoice access checks
* Invoice settings usage
* Customer invoice view
* Owner invoice list

## Must expose

```ts
export { OwnerInvoicesScreen } from "./screens/OwnerInvoicesScreen";
export { CustomerInvoicesScreen } from "./screens/CustomerInvoicesScreen";
export { InvoiceHtmlView } from "./components/InvoiceHtmlView";
export { generateInvoice } from "./actions/generate-invoice";
export { calculateInvoiceTotals } from "./services/calculate-invoice-totals";
```

## Must not own

* Payment verification
* PDF generation
* Payment gateway logic
* Estimate approval logic

## Notes

No server-generated PDF.

No stored PDF.

Customer uses browser print/save-as-PDF.

Frontend totals are never trusted.

---

# 18. Feature: payments

Folder:

```text
features/payments/
```

## Owns

* Manual payment records
* Technician marks payment received
* Owner verifies payment
* Payment status
* Payment history
* Payment notifications
* Payment audit logging
* Payment list for owner
* Payment collection list for technician

## Payment flow

```text
Invoice generated
↓
Customer pays technician manually
↓
Technician marks payment received
↓
Owner verifies payment
```

## Must expose

```ts
export { OwnerPaymentsScreen } from "./screens/OwnerPaymentsScreen";
export { TechnicianPaymentCollectionScreen } from "./screens/TechnicianPaymentCollectionScreen";
export { markPaymentReceived } from "./actions/mark-payment-received";
export { verifyPayment } from "./actions/verify-payment";
```

## Must not own

* Online payment gateway
* Invoice total calculation
* Customer wallet
* Refund automation
* Accounting system

## Notes

No Razorpay.

No Stripe.

No payment links.

Manual payment only.

---

# 19. Feature: notifications

Folder:

```text
features/notifications/
```

## Owns

* In-app notification records
* Notification bell
* Unread count
* Notification dropdown
* Notification history pages
* Mark as read
* Mark all as read
* Optional Supabase Realtime subscription for notification updates
* Notification creation public API for other features

## Must expose

```ts
export { NotificationBell } from "./components/NotificationBell";
export { NotificationHistoryScreen } from "./screens/NotificationHistoryScreen";
export { createNotification } from "./services/create-notification";
export { markNotificationAsRead } from "./actions/mark-notification-as-read";
export { markAllNotificationsAsRead } from "./actions/mark-all-notifications-as-read";
```

## Must not own

* Email sending
* SMS sending
* WhatsApp sending
* Push notification requirement
* Business workflow decisions

## Notes

Dashboard notifications only.

Database is source of truth.

Realtime is optional enhancement.

---

# 20. Feature: amc

Folder:

```text
features/amc/
```

## Owns

* AMC contract records
* AMC client relationship
* AMC schedule type
* AMC visit generation
* AMC visit dashboard
* AMC visit due list
* AMC visit completion
* AMC renewal tracking
* AMC expiry notifications
* AMC reports input

## Supported schedule types

```text
Monthly
Quarterly
Half-yearly
Yearly
Custom dates
```

## Must expose

```ts
export { OwnerAmcScreen } from "./screens/OwnerAmcScreen";
export { createAmcContract } from "./actions/create-amc-contract";
export { updateAmcContract } from "./actions/update-amc-contract";
export { generateAmcVisits } from "./services/generate-amc-visits";
export { getUpcomingAmcVisits } from "./repositories/amc.repository";
```

## Must not own

* General repair ticket flow directly
* Invoice total logic
* Technician account creation
* Customer profile completion

## Notes

AMC must be isolated.

AMC visit may connect to repair ticket or technician assignment, but AMC remains its own feature.

---

# 21. Feature: reports

Folder:

```text
features/reports/
```

## Owns

* Owner reports
* Date-filtered summaries
* Dashboard charts data
* Revenue summaries
* Technician workload summaries
* AMC due summaries
* Payment pending summaries
* Estimate approval/rejection summaries
* Completed repairs over time
* AI assistant report context provider

## Must expose

```ts
export { OwnerReportsScreen } from "./screens/OwnerReportsScreen";
export { getOwnerDashboardSummary } from "./services/get-owner-dashboard-summary";
export { getRevenueReport } from "./services/get-revenue-report";
export { getTechnicianWorkloadReport } from "./services/get-technician-workload-report";
export { getAiReportContext } from "./services/get-ai-report-context";
```

## Must not own

* Mutations
* Ticket status updates
* Payment verification
* AI prompting itself
* Raw unbounded data exports

## Notes

Reports are owner-only.

Reports should return summarized data, not massive raw datasets.

---

# 22. Feature: ai-assistant

Folder:

```text
features/ai-assistant/
```

## Owns

* Owner AI assistant page
* AI prompt builder
* Gemini integration service wrapper
* AI response formatting
* AI error fallback
* AI safety guardrails
* Read-only report context usage

## Must expose

```ts
export { OwnerAiAssistantScreen } from "./screens/OwnerAiAssistantScreen";
export { askOwnerAssistant } from "./actions/ask-owner-assistant";
export { buildOwnerAiPrompt } from "./services/build-owner-ai-prompt";
```

## Must not own

* Report aggregation directly
* Database mutations
* Ticket assignments
* Invoice creation
* Payment verification
* Business actions

## Notes

AI is read-only.

AI cannot mutate database.

AI output is advisory only.

System must work without AI.

---

# 23. Feature: settings

Folder:

```text
features/settings/
```

## Owns

* Owner business settings
* Invoice settings
* GST/tax settings
* Number prefix settings
* Notification settings
* AMC schedule settings
* Audit retention settings
* Google Business Profile review URL
* Export settings
* Hard delete configuration if needed

## Must expose

```ts
export { OwnerSettingsScreen } from "./screens/OwnerSettingsScreen";
export { updateBusinessSettings } from "./actions/update-business-settings";
export { updateInvoiceSettings } from "./actions/update-invoice-settings";
export { getSettings } from "./repositories/settings.repository";
```

## Must not own

* Sanity public content editing
* Auth role assignment
* Ticket workflow
* Estimate creation

## Notes

Settings changes must be server-validated.

Sensitive settings changes must be audit-logged.

---

# 24. Feature: files

Folder:

```text
features/files/
```

## Owns

* Image upload metadata
* Cloudinary upload helper usage
* Media asset records
* Image visibility updates
* Related entity image lookup
* Compression rules integration
* Allowed MIME type validation

## Must expose

```ts
export { uploadRepairPhoto } from "./actions/upload-repair-photo";
export { uploadRequestPhoto } from "./actions/upload-request-photo";
export { updateMediaVisibility } from "./actions/update-media-visibility";
export { getEntityMediaAssets } from "./repositories/media-assets.repository";
```

## Must not own

* Actual business request creation
* Ticket status workflow
* Customer profile image unless later added
* PDF storage
* Document uploads

## Notes

Cloudinary stores files.

Database stores URLs and metadata only.

Default visibility is internal/private.

---

# 25. Feature: audit-logs

Folder:

```text
features/audit-logs/
```

## Owns

* Audit log writer
* Audit log viewer for owner
* Audit retention cleanup helpers
* Audit filters
* Audit export support
* Important action logging API

## Must expose

```ts
export { OwnerAuditLogsScreen } from "./screens/OwnerAuditLogsScreen";
export { writeAuditLog } from "./services/write-audit-log";
export { getAuditLogs } from "./repositories/audit-log.repository";
```

## Must not own

* Business action decisions
* Notification display
* Full event sourcing system
* Large JSON history storage

## Notes

Audit logs are rows.

Do not store status history arrays.

Do not store large JSON metadata unless necessary.

---

# 26. Feature: dashboard

Folder:

```text
features/dashboard/
```

## Owns

* Dashboard shell
* Role-based dashboard layout
* Owner dashboard screen composition
* Technician dashboard screen composition
* Customer dashboard screen composition
* Sidebar navigation
* Bottom navigation
* Dashboard cards
* Dashboard layout utilities

## Must expose

```ts
export { OwnerDashboardScreen } from "./screens/OwnerDashboardScreen";
export { TechnicianDashboardScreen } from "./screens/TechnicianDashboardScreen";
export { CustomerDashboardScreen } from "./screens/CustomerDashboardScreen";
export { DashboardShell } from "./components/DashboardShell";
```

## Must not own

* Feature business queries directly
* Ticket status logic
* Invoice logic
* Payment verification
* Service request mutations

## Notes

Dashboard composes data from other feature public APIs.

Dashboard should not become a business logic dumping ground.

---

# 27. Feature: marketing

Folder:

```text
features/marketing/
```

## Owns

* Public home page screen
* Public services page screen
* Public about page screen
* Public contact page screen
* Blog page screen
* Location page screen
* Marketing components
* Home-specific components under `features/marketing/components/home/`
* Home styles under `features/marketing/style/home/`
* Marketing home store under `features/marketing/store/`
* Marketing home fetch service under `features/marketing/services/`
* CTA components
* Public SEO-friendly sections
* Google review display UI if used

## Must expose

```ts
export { HomeHeader } from "./components/home/HomeHeader";
export { HomeFooter } from "./components/home/HomeFooter";
export { HomeHero } from "./components/home/HomeHero";
export { HomeCtaBand } from "./components/home/HomeCtaBand";
export { HomePageScreen } from "./screens/HomePageScreen";
export { getHomePageContent } from "./services/get-home-page-content";
export { useHomeStore } from "./store/home-store";
export { ServicesPageScreen } from "./screens/ServicesPageScreen";
export { AboutPageScreen } from "./screens/AboutPageScreen";
export { ContactPageScreen } from "./screens/ContactPageScreen";
export { BlogPageScreen } from "./screens/BlogPageScreen";
export { LocationPageScreen } from "./screens/LocationPageScreen";
```

## Must not own

* Sanity schemas
* Dashboard data
* Customer booking logic after login
* Business service request mutations

## Notes

Marketing screens consume Sanity public content with a static fallback for home when the CMS is unavailable.

Public CTA routes to login/signup if needed.

---

# 28. Feature: cms

Folder:

```text
features/cms/
```

## Owns

* Sanity query wrappers
* Sanity content mappers
* Public content types
* Public content fetch helpers
* Sanity webhook handling service if kept feature-level
* Sanity image helpers if not in lib

## Must expose

```ts
export { getHomePageContent } from "./services/get-home-page-content";
export { getServicePageContent } from "./services/get-service-page-content";
export { getBlogPostContent } from "./services/get-blog-post-content";
export { getLocationPageContent } from "./services/get-location-page-content";
```

## Must not own

* Business service categories
* Customer records
* Tickets
* Estimates
* Invoices
* Payments
* AMC contracts

## Notes

Sanity is only for public content.

Supabase is for business data.

Current repo implementation keeps the Sanity home query/service path in `sanity/` plus the marketing home fetch service in `features/marketing/services/`.

---

# 29. Feature: seo

Folder:

```text
features/seo/
```

## Owns

* SEO metadata helpers
* Structured data helpers
* Local business schema helpers
* Service schema helpers
* Blog metadata helpers
* Location page metadata helpers
* Sitemap helper logic if needed

## Must expose

```ts
export { buildPageMetadata } from "./utils/build-page-metadata";
export { buildLocalBusinessJsonLd } from "./utils/build-local-business-json-ld";
export { buildServiceJsonLd } from "./utils/build-service-json-ld";
```

## Must not own

* Marketing UI
* Sanity schema
* Business records
* Dashboard routes

## Notes

SEO targets Purba Medinipur / East Medinipur.

Public website supports English + Bengali.

Dashboard remains English only.

---

# 30. Feature: exports

Folder:

```text
features/exports/
```

## Owns

* Owner data export
* CSV export
* JSON export
* Export date filters
* Export permission checks
* Export audit logging
* Export file response generation

## Must expose

```ts
export { OwnerExportScreen } from "./screens/OwnerExportScreen";
export { exportBusinessData } from "./actions/export-business-data";
export { buildCsvExport } from "./services/build-csv-export";
export { buildJsonExport } from "./services/build-json-export";
```

## Must not own

* Customer invoice PDF generation
* Supabase dashboard backup
* Customer data export
* Public website export

## Notes

Owner-only.

Server-generated.

Audit-logged.

Customers do not get CSV/JSON export.

---

# 31. Cross-Feature Event Examples

Some features trigger other features.

These are allowed only through public APIs.

## Service request submitted

```text
service-requests
↓
notifications.createNotification(owner)
↓
audit-logs.writeAuditLog()
```

## Estimate sent

```text
estimates
↓
service-requests.updateStatus("Estimate Sent")
↓
notifications.createNotification(customer)
↓
audit-logs.writeAuditLog()
```

## Estimate approved

```text
estimates
↓
service-requests.updateStatus("Estimate Approved")
↓
repair-tickets.createTicketFromApprovedEstimate()
↓
notifications.createNotification(owner)
↓
audit-logs.writeAuditLog()
```

## Technician assigned

```text
repair-assignments
↓
notifications.createNotification(technician)
↓
audit-logs.writeAuditLog()
```

## Repair completed

```text
repair-tickets
↓
notifications.createNotification(customer)
↓
audit-logs.writeAuditLog()
```

## Payment received

```text
payments
↓
notifications.createNotification(owner)
↓
audit-logs.writeAuditLog()
```

## AMC visit due

```text
amc
↓
notifications.createNotification(owner/technician)
↓
reports summary
```

---

# 32. Shared Cross-Feature Utilities

Use `server/` or `shared/` for truly cross-feature utilities only.

Examples:

```text
server/audit/
server/numbers/
server/guards/
server/errors/
server/exports/
shared/components/
shared/utils/
```

Do not move feature-specific logic into shared just because two files need it once.

Shared code must be generic.

Feature code must remain feature-owned.

---

# 33. Feature READMEs

Each major feature should eventually include a `README.md`.

Feature README should explain:

```text
Feature purpose
Owned routes
Owned tables
Allowed actions
Forbidden actions
Role rules
Business workflow
Public exports
Important security notes
```

AI agents must read the feature README before changing that feature.

---

# 34. Feature Testing Map

Unit tests should focus on business rules.

Recommended mapping:

| Feature          | Required Tests                                         |
| ---------------- | ------------------------------------------------------ |
| auth             | permission helpers, role redirects                     |
| service-requests | status transitions, ownership checks                   |
| estimates        | total calculation, approval/rejection rules            |
| repair-tickets   | service-mode transitions, technician assignment checks |
| invoices         | total calculation, tax/discount rules                  |
| payments         | mark received/verify permission                        |
| amc              | schedule generation                                    |
| notifications    | unread/read behavior                                   |
| files            | MIME validation, visibility rules                      |
| audit-logs       | write log payload validation                           |
| reports          | date-range helpers                                     |
| exports          | permission and format selection                        |

---

# 35. Feature Priority

Recommended build priority:

```text
1. Project foundation
2. Auth
3. Users/customers/technicians
4. Service categories
5. Service requests
6. Estimates
7. Repair tickets
8. Repair assignments
9. Files/images
10. Notifications
11. Invoices
12. Payments
13. AMC
14. Reports
15. AI assistant
16. Public marketing website
17. Sanity CMS
18. SEO pages
19. PWA polish
20. Export/backup
21. Audit retention
```

The exact build plan may be adjusted in `build-plan.md`.

---

# 36. Feature Completion Definition

A feature is not complete until:

```text
UI exists
Server validation exists
Permission checks exist
Repository queries are scoped
Business rules are implemented
Important actions are audit-logged
Notifications are created where needed
Tests exist for critical business logic
Feature exports are explicit
Feature README or docs are updated
Progress tracker is updated
```

Mock UI alone is not complete.

Backend code alone is not complete.

A feature must be visible, safe, and documented.

---

# 37. Common Mistakes AI Agents Must Avoid

Do not:

* Put all logic in dashboard feature.
* Put all actions in one global actions folder.
* Put all database queries in route handlers.
* Put ticket logic inside service request feature.
* Put estimate logic inside invoice feature.
* Put payment verification inside technician feature.
* Put Sanity content inside Supabase.
* Put business data inside Sanity.
* Put images inside database.
* Put arrays in database.
* Use `export *`.
* Create one giant Zustand store.
* Create one giant `types.ts` for the whole app.
* Make all dashboard pages client components.
* Let technician set price.
* Let customer approve someone else’s estimate.
* Let AI mutate records.
* Let public pages fetch dashboard data.
* Let customer see internal notes.
* Skip audit logs for important actions.

---

# 38. Final Feature Map Rule

Every feature must have a clear owner.

Every business action must live in the correct feature.

Every cross-feature call must go through explicit public exports.

Every role action must be permission-checked on the server.

Every major mutation must be validated, scoped, and audited.

The feature map is mandatory.

AI agents must follow this file before creating or modifying feature folders.
