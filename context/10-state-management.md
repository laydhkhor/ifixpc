# 10 — State Management

This document defines the state management rules for the computer repair shop management system.

Every AI agent must read this file after:

```text id="read-order-state"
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
```

This file is mandatory before touching:

* Zustand stores
* Client state
* Server state
* Dashboard filters
* Search state
* Notification count
* Auth display state
* PWA cached state
* Form state
* Realtime notification state
* UI shell state

---

# 1. Core State Principle

The database is the source of truth for business data.

Client state is only for UI behavior, temporary form state, filters, and short-lived interaction state.

Do not store important business truth only in Zustand.

Do not create one giant global store.

Do not use client state to bypass server validation.

---

# 2. Approved State Tools

The project uses:

```text id="state-tools"
Zustand
React local state
Server Components
Server Actions
Supabase/Postgres
Optional Supabase Realtime for notifications only
```

Do not add Redux, Jotai, Recoil, MobX, or TanStack Query unless the owner explicitly approves.

Zustand is enough for version 1.

---

# 3. State Ownership Model

State must be divided into three categories:

```text id="state-categories"
1. Server state
2. Client UI state
3. Temporary form state
```

## Server State

Examples:

* Customer profile
* Service requests
* Estimates
* Repair tickets
* Invoices
* Payments
* AMC contracts
* Notifications
* Reports
* Audit logs
* Settings

Source of truth:

```text id="server-state-source"
Supabase Postgres
```

## Client UI State

Examples:

* Sidebar open/closed
* Mobile bottom nav selected tab
* Dialog open/closed
* Table filter UI
* Search input value
* Notification dropdown open/closed
* Theme/UI shell state
* Temporary selected image previews

Source:

```text id="client-state-source"
React local state or Zustand
```

## Temporary Form State

Examples:

* Create request form input
* Estimate line item draft
* Invoice preview form
* AMC contract form
* Technician creation form

Source:

```text id="form-state-source"
React form state
Zod validation
Server action result
```

Final validation happens on the server.

---

# 4. Zustand Rule

Use Zustand for client-side state only.

Allowed global Zustand state:

```text id="global-zustand-allowed"
auth display snapshot if needed
active role display
dashboard shell open/closed
mobile navigation state
notification unread count
notification dropdown state
theme/UI preference
install prompt state
```

Feature-specific Zustand state belongs inside feature folders.

Do not create:

```text id="forbidden-global-store"
useAppStore
useGlobalStore
useEverythingStore
```

One giant store is forbidden.

---

# 5. Server Remains Source of Truth

Zustand must not be the final source of truth for:

```text id="zustand-not-source"
service request status
estimate approval status
ticket status
payment status
invoice totals
permissions
user role
technician assignment
AMC visit status
audit logs
customer ownership
```

Zustand can hold temporary UI copies, but server/database decides final truth.

---

# 6. Global Store Structure

If global stores are needed, use scoped stores.

Approved examples:

```text id="global-store-examples"
features/dashboard/stores/useDashboardShellStore.ts
features/notifications/stores/useNotificationUiStore.ts
features/auth/stores/useAuthDisplayStore.ts
```

Avoid putting global stores at root.

If a store is shared across many features, place it in the most logical owning feature or `shared/hooks` only if truly generic.

---

# 7. Feature Store Structure

Feature-specific stores live inside the feature.

Examples:

```text id="feature-store-examples"
features/service-requests/stores/useServiceRequestFiltersStore.ts
features/repair-tickets/stores/useTicketFiltersStore.ts
features/invoices/stores/useInvoiceFiltersStore.ts
features/payments/stores/usePaymentFiltersStore.ts
features/amc/stores/useAmcFiltersStore.ts
features/reports/stores/useReportDateRangeStore.ts
```

A feature store should not control unrelated features.

---

# 8. Store Naming Rule

Store names must be specific.

Good:

```text id="good-store-names"
useTicketFiltersStore
useNotificationUiStore
useDashboardShellStore
useReportDateRangeStore
useServiceRequestFiltersStore
```

Bad:

```text id="bad-store-names"
useStore
useDataStore
useAppStore
useGlobalStore
useMainStore
```

---

# 9. Store File Naming Rule

Use PascalCase hook name file for Zustand stores.

Examples:

```text id="store-file-names"
useTicketFiltersStore.ts
useDashboardShellStore.ts
useNotificationUiStore.ts
```

Store files must not be imported into server components.

Store files are client-side.

If needed, mark consuming components with `"use client"`.

---

# 10. Client Component Boundary Rule

Zustand requires client components.

Do not turn entire pages into client components only because one child needs Zustand.

Preferred:

```text id="client-boundary-good"
Server Page
↓
Server Screen
↓
Client Filter Bar
↓
Zustand store
```

Avoid:

```text id="client-boundary-bad"
Entire dashboard page marked "use client"
```

Use client boundaries carefully.

---

# 11. Auth State Rule

Supabase Auth/server session is source of truth.

Client auth state is display-only.

Allowed client auth state:

* Display name
* Role label
* Avatar initials
* Current dashboard role label
* Loading indicator
* UI-only logout menu state

Forbidden client auth state as authority:

* Final role authorization
* Permission grants
* Owner decision
* Customer ownership
* Technician assignment
* Server mutation permission

Server must re-check auth and permission.

---

# 12. Permission State Rule

Permissions may be used in UI to hide/show buttons.

But UI permission state is not security.

Example UI use:

```text id="permission-ui-use"
Show Create Estimate button only if current user display role is owner.
```

Server action must still check:

```text id="permission-server-check"
requirePermission(userId, "create_estimates")
```

Never rely only on Zustand permission values.

---

# 13. Notification State Rule

Notification unread count may use Zustand.

Allowed notification state:

```text id="notification-state-allowed"
unread count
dropdown open/closed
latest notification preview
realtime connection state
filter tab: all/read/unread
```

Source of truth:

```text id="notification-source-truth"
notifications table in Supabase
```

Realtime can update Zustand, but refresh/database must still work.

---

# 14. Realtime State Rule

Supabase Realtime is optional.

Allowed realtime use:

```text id="realtime-allowed-state"
User-scoped notification updates only
```

Forbidden realtime use:

```text id="realtime-forbidden-state"
all tickets
all payments
all reports
all audit logs
all customer records
all technician workload
```

Realtime must not become required for correctness.

If realtime fails, normal page refresh/list fetch must show correct data.

---

# 15. Filter State Rule

Filters can live in Zustand when shared across components.

Examples:

* Ticket status filter
* Date range filter
* Service category filter
* Technician filter
* Payment status filter
* Search query
* Current page
* Page size

But actual filtering of large data must happen server-side.

Zustand stores filter values, not full unfiltered tables.

---

# 16. Search State Rule

Search input can be stored in local state or Zustand.

Rules:

* Debounce search where needed.
* Validate search length.
* Send search query to server.
* Paginate results.
* Do not load full database into client and search locally.

Allowed:

```text id="search-state-allowed"
Store search text and selected filters in Zustand.
```

Forbidden:

```text id="search-state-forbidden"
Store all tickets/customers/invoices in Zustand and filter locally.
```

---

# 17. Table State Rule

Large table UI state can be client-side.

Allowed table UI state:

* Current page
* Sort field
* Sort direction
* Selected status filter
* Search text
* Row selection for UI actions

Forbidden table state:

* Entire unpaginated customer list
* Entire unpaginated ticket list
* Entire audit log table
* Entire payment history
* Full report datasets

Use server pagination.

---

# 18. Form State Rule

Use local component state or form library if added later.

Zod validates final input.

Forms must not trust hidden fields.

Hidden IDs may be submitted for convenience, but server must verify ownership/permission.

Examples:

Customer request form may hold:

* Service category
* Service mode
* Issue title
* Description
* Photo preview
* Address selection

Server validates everything again.

---

# 19. Estimate Form State Rule

Estimate form can hold draft line items in client state.

But server calculates final totals.

Client total preview is display-only.

Forbidden:

```text id="estimate-client-trust-forbidden"
Save frontend-calculated grandTotal as trusted invoice/estimate total.
```

Required:

```text id="estimate-server-calc-required"
Server receives line items
↓
Server validates each line
↓
Server recalculates subtotal/tax/discount/grand total
↓
Server stores final totals
```

---

# 20. Invoice Form State Rule

Invoice UI can preview totals.

Server recalculates and stores invoice totals.

Invoice state must not trust:

* Client subtotal
* Client tax amount
* Client grand total
* Client invoice code
* Client owner ID
* Client customer ID

All sensitive invoice values are server-derived.

---

# 21. Ticket Status State Rule

Ticket status can be displayed in UI state.

But status transitions are server-controlled.

Forbidden:

```text id="ticket-status-forbidden"
set({ ticketStatus: "closed" }) and assume ticket is closed
```

Required:

```text id="ticket-status-required"
Call server action
↓
Validate assignment/permission
↓
Validate transition
↓
Update DB
↓
Refresh server data
```

Optimistic UI should be used carefully and only when safe.

For payment/status changes, avoid risky optimistic updates in v1.

---

# 22. Payment State Rule

Payment status is sensitive.

Do not rely on optimistic state for final payment truth.

Technician marking payment received must be server-confirmed.

Owner payment verification must be server-confirmed.

UI may show loading state while action runs.

Final payment status comes from database refresh.

---

# 23. AMC State Rule

AMC schedules and visits are server-generated.

Client may hold selected schedule type and form draft.

Server generates actual visit records.

Do not store final AMC visit schedule only in Zustand.

---

# 24. AI Assistant State Rule

AI assistant client state may store:

* Current question text
* Loading state
* Latest answer in current session
* UI conversation display if needed

Database mutation is forbidden.

AI output is advisory only.

Do not store AI answers as business truth unless owner explicitly requests audit/history later.

---

# 25. PWA Offline State Rule

PWA supports safe read-only offline behavior.

Allowed offline state/cache:

* App shell
* Last loaded safe dashboard shell
* Last loaded safe list snapshot where practical
* Offline fallback page

Forbidden offline state:

* Offline estimate approval queue
* Offline ticket status update queue
* Offline payment marking queue
* Offline invoice generation queue
* Offline settings update queue
* Offline AMC mutation queue

Business writes require server confirmation.

---

# 26. Cache Safety Rule

Cached state must not leak between users.

On logout:

* Clear auth display state.
* Clear notification UI state.
* Clear sensitive local UI state where practical.
* Avoid showing previous user dashboard data.

Do not cache sensitive dashboard data in public shared cache.

---

# 27. Local Storage Rule

Avoid storing sensitive business data in localStorage.

Allowed:

* Theme preference
* PWA install prompt state
* Non-sensitive UI preferences

Avoid:

* Customer data
* Ticket data
* Invoice data
* Payment data
* Auth tokens manually
* Service-role secrets
* AI report context

Supabase handles auth session storage according to its own client behavior.

Do not manually store secrets.

---

# 28. Session Storage Rule

sessionStorage may be used only for temporary non-sensitive UI state if needed.

Do not store:

* Secrets
* Payment data
* Full invoices
* Full customer lists
* Service-role data
* Auth role authority

---

# 29. URL State Rule

Use URL query params for shareable/list state where useful.

Examples:

```text id="url-state-examples"
?page=2&status=submitted
?dateFrom=2026-06-01&dateTo=2026-06-30
?paymentStatus=verified_paid
```

URL params must be validated server-side.

Do not put sensitive data in URL.

---

# 30. Dashboard Shell State

Dashboard shell state may include:

* Sidebar collapsed
* Mobile menu open
* Current nav section
* Notification dropdown open
* Install prompt hidden/shown

This belongs in dashboard feature.

Example:

```text id="dashboard-shell-store"
features/dashboard/stores/useDashboardShellStore.ts
```

---

# 31. Notification UI Store

Notification UI store may include:

* Dropdown open
* Unread count
* Last realtime event timestamp
* Filter tab
* Bell animation flag

Example:

```text id="notification-ui-store"
features/notifications/stores/useNotificationUiStore.ts
```

Unread count must be refreshed from server.

---

# 32. Report Date Store

Reports may use Zustand for selected date range UI.

Example:

```text id="report-date-store"
features/reports/stores/useReportDateRangeStore.ts
```

But report data must be fetched/aggregated server-side.

Do not store huge report raw data in Zustand.

---

# 33. Image Upload Preview State

Image previews may live in local component state.

Rules:

* Preview only before upload.
* Compress before/during upload.
* Validate MIME type.
* Validate size.
* Upload to Cloudinary.
* Store only metadata in database.
* Clear preview after submission or cancel.

Do not convert images to base64 and store in global state.

---

# 34. Optimistic UI Rule

Use optimistic UI carefully.

Allowed safe optimistic UI:

* Opening/closing panels
* Marking notification dropdown state
* Temporary form previews
* Non-critical UI toggles

Avoid optimistic UI for:

* Estimate approval
* Payment received
* Payment verified
* Ticket closed
* Invoice generated
* Technician assignment
* Hard delete
* Settings update

These must wait for server confirmation.

---

# 35. Store Reset Rule

Stores must expose reset helpers when they hold user/session-specific state.

Example:

```ts id="store-reset-example"
type NotificationUiState = {
  unreadCount: number;
  isDropdownOpen: boolean;
  reset: () => void;
};
```

On logout, clear relevant stores.

Do not let previous user state remain visible after logout.

---

# 36. Store Type Safety Rule

Zustand stores must be typed.

Good:

```ts id="typed-zustand-good"
type TicketFiltersState = {
  status: TicketStatus | "all";
  search: string;
  page: number;
  setStatus: (status: TicketStatus | "all") => void;
  setSearch: (search: string) => void;
  reset: () => void;
};
```

Bad:

```ts id="typed-zustand-bad"
const useStore = create<any>((set) => ({
  data: {},
}));
```

Avoid `any`.

---

# 37. Store Action Naming Rule

Store actions should describe UI behavior.

Good:

```text id="store-action-good"
setStatus
setSearch
setPage
openSidebar
closeSidebar
toggleNotificationDropdown
resetFilters
```

Bad:

```text id="store-action-bad"
updateData
setEverything
doStuff
handleChange
```

---

# 38. Store Size Rule

Stores should stay small.

If a store grows too large, split it.

Example split:

```text id="store-split-example"
useTicketFiltersStore
useTicketSelectionStore
useTicketTimelineUiStore
```

Do not keep unrelated state together.

---

# 39. Store Import Rule

Stores must not import server-only files.

Forbidden imports inside stores:

```text id="store-forbidden-imports"
Prisma client
Supabase admin client
Server repositories
Server actions if it causes unsafe patterns
Node-only modules
Secrets
```

Stores can import types/constants that are client-safe.

---

# 40. Derived State Rule

Prefer derived values instead of duplicated state.

Example:

Do not store both:

```text id="duplicated-state-bad"
items
itemCount
```

if `itemCount` can be derived from `items.length`, unless server total count is different due to pagination.

For paginated lists, server total count is valid separate state.

---

# 41. Server Data Refresh Rule

After important mutations, refresh server data.

Examples:

* After estimate approval, refresh estimate/request/ticket views.
* After ticket status update, refresh ticket detail.
* After payment mark received, refresh payment/invoice.
* After notification mark read, refresh unread count.
* After settings update, refresh settings view.

Use current Next.js revalidation/router refresh patterns according to current docs.

---

# 42. Zustand Persistence Rule

Avoid Zustand persistence by default.

Do not persist sensitive business state.

Persistence may be allowed for:

* Theme preference
* Sidebar collapsed preference
* Non-sensitive UI preferences

Do not persist:

* Tickets
* Customers
* Invoices
* Payments
* AI context
* Auth authority
* Permissions authority
* Reports

---

# 43. Role-Based UI State Rule

Role-specific navigation state must not leak between roles.

Owner navigation, technician navigation, and customer navigation are different.

If storing active nav item, scope it by role or derive from route.

Do not show owner menu from stale client state to technician/customer.

Server/proxy still protects routes.

---

# 44. Multi-Tab State Rule

If user opens multiple tabs, server remains source of truth.

Client state may become stale.

Critical actions should re-fetch/validate current server state before mutation.

Example:

Estimate approval must check current estimate status on server.

Ticket status update must check current ticket status on server.

Payment verification must check current payment status on server.

---

# 45. State and Audit Rule

Client state changes do not count as business actions.

Audit logs are written only after successful server-side business mutations.

Examples:

* Changing filter tab does not need audit log.
* Opening modal does not need audit log.
* Updating ticket status needs audit log.
* Verifying payment needs audit log.
* Creating estimate needs audit log.

---

# 46. State and Notifications Rule

Notifications are created by server-side business events.

Do not create important business notifications only from client state.

Correct:

```text id="server-notification-good"
Service completes mutation
↓
Notification row created
↓
Client unread count updates
```

Wrong:

```text id="client-notification-bad"
Client changes Zustand notification list
↓
Assumes notification exists
```

---

# 47. State and Security Rule

Never use client state as security proof.

Forbidden:

```ts id="client-security-bad"
const { role } = useAuthDisplayStore();

if (role === "owner") {
  await verifyPayment(paymentId);
}
```

The server action must check owner permission.

Client state may hide/show buttons only.

---

# 48. State Testing Rule

Test state only where it contains meaningful logic.

Useful tests:

* Filter reset behavior
* Date range helper behavior
* Notification unread count reducer behavior
* Store reset on logout if extracted

Do not over-test simple open/close UI state unless it has business importance.

Business rules should be tested in services, not stores.

---

# 49. State Documentation Rule

If a store is added, document:

```text id="store-doc-fields"
Store name
Owning feature
Purpose
What it stores
What it must not store
Whether it resets on logout
Whether it persists
```

This can live in feature README or comments inside the store file.

---

# 50. Recommended Stores for V1

Suggested stores:

```text id="recommended-stores"
features/dashboard/stores/useDashboardShellStore.ts
features/notifications/stores/useNotificationUiStore.ts
features/service-requests/stores/useServiceRequestFiltersStore.ts
features/repair-tickets/stores/useTicketFiltersStore.ts
features/invoices/stores/useInvoiceFiltersStore.ts
features/payments/stores/usePaymentFiltersStore.ts
features/amc/stores/useAmcFiltersStore.ts
features/reports/stores/useReportDateRangeStore.ts
```

Do not create all stores immediately.

Create only when needed.

---

# 51. Forbidden State Patterns

Never do:

```text id="forbidden-state-patterns"
One giant useAppStore
Store full business database in Zustand
Store all tickets locally and filter client-side
Store all customers locally and filter client-side
Store invoice totals as trusted client state
Store payment verified as client-only state
Store ticket closed as client-only state
Store permissions as final client authority
Store role as final client authority
Persist sensitive dashboard data
Use localStorage for invoices/payments/customer data
Use offline queue for business mutations in v1
Create notifications only in client state
Use realtime as only source of truth
```

---

# 52. State Completion Checklist

Before state work is accepted:

```text id="state-checklist"
Is this server state or UI state?
Does this belong in local state or Zustand?
Is the store feature-owned?
Is the store typed?
Is the store small?
Does it avoid sensitive persistence?
Does it reset on logout if user-specific?
Does server remain source of truth?
Are large lists paginated server-side?
Are filters sent to server?
Are critical actions server-confirmed?
Is client state only used for display/UX?
```

---

# 53. Final State Rule

State management must support clarity, not complexity.

Use server/database for business truth.

Use Zustand for small UI state.

Use local state for forms and simple interactions.

Never let client state become security.

Never let client state become final business truth.

Never build one giant store.

Every state value must have a clear owner and a clear reason to exist.
