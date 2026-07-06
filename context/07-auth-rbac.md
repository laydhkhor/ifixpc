# 07 — Auth & RBAC

This document defines authentication, roles, permissions, account rules, route access, and server-side authorization for the computer repair shop management system.

Every AI agent must read this file after:

```text id="byioxh"
00-ai-operating-rules.md
01-project-overview.md
02-architecture.md
03-feature-map.md
04-folder-structure.md
05-coding-standards.md
06-security-rules.md
```

This file is mandatory before touching:

* Login
* Signup
* Role redirects
* Profile completion
* Technician account creation
* Owner access
* Route protection
* Permission helpers
* Supabase Auth
* Dashboard guards
* Any protected mutation

---

# 1. Core Auth Principle

Authentication proves who the user is.

Authorization proves what the user can do.

Both are required.

A logged-in user is not automatically allowed to access everything.

Every protected action must check:

```text id="lln57p"
Authenticated session
↓
Trusted user profile
↓
Role
↓
Permission
↓
Ownership or assignment
↓
Business rule
```

---

# 2. Auth Provider

The project uses:

```text id="ay0e8m"
Supabase Auth
```

Supported login methods:

```text id="cc49vz"
Email/password
Google OAuth
```

Do not use:

```text id="x0l1ey"
Clerk
Firebase Auth
NextAuth
Custom password system
```

unless the owner explicitly changes the stack.

---

# 3. Role List

Version 1 has exactly three roles:

```text id="06sc9m"
owner
technician
customer
```

No custom roles in version 1.

No editable permission UI in version 1.

No role builder in version 1.

No multi-owner system in version 1 unless owner explicitly changes scope.

---

# 4. Permission Strategy

Version 1 uses a hardcoded permission map in code.

Do not store editable permission tables in database for v1.

Reason:

* Only three roles exist.
* Permissions are stable.
* Simpler security model.
* Easier for AI agents to maintain.
* Reduces risk of accidental permission misconfiguration.

Permission map must be centralized.

Do not scatter raw role checks throughout the codebase.

---

# 5. Role Source of Truth

Supabase Auth owns identity.

Supabase Postgres owns business profile and role metadata.

Recommended structure:

```text id="qpp9rs"
auth.users
↓
public.profiles / users table
↓
role-specific tables
```

Example conceptual model:

```text id="tw4gdf"
auth.users
public.user_profiles
public.customer_profiles
public.technician_profiles
```

The frontend does not own role.

The browser does not decide role.

The user cannot submit role during normal signup except as an ignored/untrusted value.

Server assigns and verifies role.

---

# 6. Owner Account Rule

Owner account is created manually before launch.

Recommended owner safety rule:

```text id="yzb1ig"
OWNER_EMAIL
```

Owner role must be assigned server-side.

First registered user must never automatically become owner.

Do not create public “become owner” flow.

Do not create “first user is admin” logic.

If a one-time owner setup flow is ever added, it must use:

* One-time setup token
* Server-side validation
* Expiry
* Audit logging
* Disabled after use

For v1, manual owner setup is preferred.

---

# 7. Customer Account Rule

Customers can self-register.

Allowed customer signup methods:

```text id="qcv3zc"
Email/password
Google OAuth
```

After signup, customer role is assigned by trusted server-side logic.

Customer must complete profile before booking.

Google OAuth does not bypass profile completion.

Customer cannot select technician or owner role.

Customer cannot edit their role.

---

# 8. Technician Account Rule

Technicians cannot self-register.

Only owner can create technician accounts.

Technician account creation must include:

```text id="bh549u"
Name
Email
Phone
Role = technician
Active/disabled status
Temporary password or invite flow
Skill/service category metadata if needed
```

Technician does not complete profile like customer.

Owner provides required technician details.

Disabled technicians must be blocked server-side.

---

# 9. Required Customer Profile

Customer profile completion is mandatory before booking.

Required customer fields:

```text id="til0ba"
Full name
Email
Phone number
Full address
City / area
PIN code
Landmark optional
```

Customer cannot create service request until profile is complete.

This must be enforced:

```text id="aeg6t5"
In UI
In route/proxy where possible
In server action/service
```

Server enforcement is mandatory.

---

# 10. Auth Routes

Approved auth routes:

```text id="bd34jk"
/auth/login
/auth/signup
/auth/callback
```

## `/auth/login`

Purpose:

* Existing user login
* Email/password login
* Google login button
* Redirect after login based on role/profile status

## `/auth/signup`

Purpose:

* Customer self-registration only
* Email/password signup
* Google signup
* No technician signup
* No owner signup

## `/auth/callback`

Purpose:

* OAuth callback handling
* Session establishment
* Role/profile lookup
* Redirect to correct dashboard or profile completion

---

# 11. Dashboard Routes

Approved dashboard roots:

```text id="i2p6xs"
/dashboard/owner
/dashboard/technician
/dashboard/customer
```

Role redirects after login:

```text id="7jq4ls"
owner      → /dashboard/owner
technician → /dashboard/technician
customer   → /dashboard/customer
```

If customer profile incomplete:

```text id="qgixce"
/dashboard/customer/complete-profile
```

If technician is disabled:

```text id="vjrjvz"
Show disabled-account message
Block dashboard mutations
```

---

# 12. Route Protection Strategy

Use:

```text id="ot932j"
Next.js Proxy
+
Server-side guards
```

Proxy handles route-level protection.

Server-side guards handle real security.

Proxy must not be treated as complete authorization.

Every mutation still checks session, role, permission, ownership, and business rules.

AI agents must check current Next.js documentation before implementing Proxy.

Do not assume old middleware patterns.

---

# 13. Public Route Access

Public routes do not require login:

```text id="5r666n"
/
 /services
 /services/[slug]
 /about
 /contact
 /blog
 /blog/[slug]
 /locations/[slug]
 /auth/login
 /auth/signup
```

Public routes must not fetch protected dashboard data.

Public routes must not expose business data.

Public CTA “Book Service” behavior:

```text id="kpdepe"
If logged out → /auth/login or /auth/signup
If customer logged in and profile complete → /dashboard/customer/book-new-service
If customer logged in and profile incomplete → /dashboard/customer/complete-profile
If owner/technician logged in → their dashboard or role-safe route
```

---

# 14. Protected Route Access Matrix

| Route                                  | Owner |              Technician |              Customer | Public |
| -------------------------------------- | ----: | ----------------------: | --------------------: | -----: |
| `/dashboard/owner`                     |   Yes |                      No |                    No |     No |
| `/dashboard/technician`                |    No |                     Yes |                    No |     No |
| `/dashboard/customer`                  |    No |                      No |                   Yes |     No |
| `/dashboard/customer/book-new-service` |    No |                      No | Yes, profile complete |     No |
| `/dashboard/customer/complete-profile` |    No |                      No |                   Yes |     No |
| `/dashboard/owner/reports`             |   Yes |                      No |                    No |     No |
| `/dashboard/owner/ai`                  |   Yes |                      No |                    No |     No |
| `/dashboard/owner/settings`            |   Yes |                      No |                    No |     No |
| `/dashboard/owner/technicians`         |   Yes |                      No |                    No |     No |
| `/dashboard/technician/tickets`        |    No |      Yes, assigned only |                    No |     No |
| `/dashboard/customer/invoices`         |    No |                      No |              Own only |     No |
| `/invoices/[id]`                       |   Yes | Related only if allowed |              Own only |     No |

---

# 15. Permission Map

Use a centralized permission map.

Example:

```ts id="4tgvua"
export const ROLE_PERMISSIONS = {
  owner: [
    "manage_technicians",
    "manage_settings",
    "manage_service_categories",
    "review_service_requests",
    "create_estimates",
    "revise_estimates",
    "create_repair_tickets",
    "assign_technicians",
    "generate_invoices",
    "verify_payments",
    "manage_amc",
    "view_reports",
    "view_audit_logs",
    "use_ai_assistant",
    "export_data",
    "manage_public_content",
  ],

  technician: [
    "view_assigned_tickets",
    "update_assigned_ticket_status",
    "add_internal_notes",
    "upload_repair_photos",
    "mark_payment_received",
    "view_assigned_amc_visits",
    "view_own_notifications",
  ],

  customer: [
    "complete_profile",
    "create_service_request",
    "upload_request_photos",
    "view_own_requests",
    "view_own_tickets",
    "approve_own_estimates",
    "reject_own_estimates",
    "view_own_invoices",
    "confirm_completion",
    "report_issue",
    "view_own_notifications",
  ],
} as const;
```

Permission names should be action-focused.

Avoid vague permissions like:

```text id="r76lly"
admin
manage_all
access
```

---

# 16. Permission Helper

Use helper functions.

Example:

```ts id="v3yzf8"
export function hasPermission(params: {
  role: UserRole;
  permission: Permission;
}) {
  return ROLE_PERMISSIONS[params.role].includes(params.permission);
}
```

Server guard example:

```ts id="i42jxn"
export async function requirePermission(
  userId: string,
  permission: Permission
) {
  const profile = await getUserProfileById(userId);

  if (!profile) {
    throw new AppError("User profile not found.");
  }

  if (!profile.isActive) {
    throw new AppError("Account is disabled.");
  }

  if (!hasPermission({ role: profile.role, permission })) {
    throw new AppError("You do not have permission to perform this action.");
  }

  return profile;
}
```

---

# 17. Forbidden Permission Pattern

Do not write this everywhere:

```ts id="xcx80w"
if (user.role === "owner") {
  // allowed
}
```

Do not write this in components:

```tsx id="6na2qf"
{user.role === "owner" && <DangerousActionButton />}
```

UI hiding is okay for UX, but not security.

Server-side permission is mandatory.

Allowed UI helper:

```tsx id="zbj0fb"
{canCreateEstimate && <CreateEstimateButton />}
```

But the server action must still check permission.

---

# 18. Session Guard

All protected server actions need session guard.

Example:

```ts id="1vjfgf"
const session = await requireSession();
```

The session guard should:

* Verify authenticated Supabase session
* Return user ID
* Throw safe error if unauthenticated
* Never rely on frontend user ID

---

# 19. Role Redirect Helper

Centralize redirects.

Example:

```ts id="7b1x6l"
export function getRoleRedirectPath(params: {
  role: UserRole;
  isProfileComplete?: boolean;
}) {
  if (params.role === "owner") {
    return "/dashboard/owner";
  }

  if (params.role === "technician") {
    return "/dashboard/technician";
  }

  if (params.role === "customer") {
    if (!params.isProfileComplete) {
      return "/dashboard/customer/complete-profile";
    }

    return "/dashboard/customer";
  }

  return "/auth/login";
}
```

Do not duplicate redirect logic in many files.

---

# 20. Customer Profile Guard

Before customer booking, check profile completion.

Example:

```ts id="0o5uly"
await requireCustomerProfileComplete(session.user.id);
```

This guard should check:

* User exists
* User role is customer
* Customer profile exists
* Required fields are complete
* Account active

Booking must fail server-side if profile incomplete.

---

# 21. Technician Active Guard

Technician account can be disabled by owner.

Before technician actions, check:

```text id="ezqvnw"
User is technician
Technician profile exists
Technician is active
User is assigned to this ticket/visit
```

Disabled technician must not update records even if they still have a browser session.

---

# 22. Owner Guard

Owner-only actions require owner permission.

Owner guard should check:

* Authenticated session
* User profile exists
* Role is owner
* Account active
* Required permission exists

Do not rely only on `OWNER_EMAIL`.

`OWNER_EMAIL` is a safety check, not a full auth system.

---

# 23. Customer Ownership Checks

Customer action examples:

## Create service request

Must check:

```text id="zjaz8u"
Authenticated
Role = customer
Profile complete
Service category active
Input valid
```

## Approve estimate

Must check:

```text id="wljmrb"
Authenticated
Role = customer
Estimate belongs to customer
Estimate is sent/approvable
Request is not closed/cancelled
Estimate not expired/cancelled
```

## View invoice

Must check:

```text id="ef21oc"
Authenticated
Role = customer or owner
If customer: invoice belongs to customer
Invoice not deleted
```

---

# 24. Technician Assignment Checks

Technician ticket update must check:

```text id="9hgm46"
Authenticated
Role = technician
Technician active
Ticket assigned to technician
Assignment active
Transition allowed
Ticket not closed/deleted
```

Technician photo upload must check:

```text id="nyigyr"
Authenticated
Role = technician
Ticket assigned to technician
File valid
Upload allowed for current ticket state
```

Technician payment marking must check:

```text id="mw1y72"
Authenticated
Role = technician
Technician active
Ticket/invoice assigned or collectable
Payment not already verified
Amount based on invoice
```

---

# 25. Owner Action Checks

Owner can perform high-control actions, but still validate.

Owner estimate creation:

```text id="2oxb3r"
Authenticated owner
Permission create_estimates
Request exists
Request is under review / valid
Line items valid
Totals calculated server-side
```

Owner technician creation:

```text id="8ks0dh"
Authenticated owner
Permission manage_technicians
Email valid
No duplicate active technician
Role assigned server-side
Audit log written
```

Owner payment verification:

```text id="61m0fx"
Authenticated owner
Permission verify_payments
Payment exists
Payment marked received
Invoice exists
Payment not already verified
Audit log written
```

Owner hard delete:

```text id="cd6ko5"
Authenticated owner
Permission hard_delete_record if used
Exact confirmation matches
Record can be deleted safely
Audit log written
```

---

# 26. Supabase Auth Callback Rule

OAuth callback must:

* Establish session
* Load or create trusted profile if allowed
* Assign customer role only for public signup
* Never assign owner automatically
* Never assign technician automatically
* Redirect based on role/profile completion

If user signs in with Google for first time:

```text id="71uvn6"
Create customer profile shell
↓
Redirect to customer profile completion
```

Do not let Google users bypass required fields.

---

# 27. Signup Rule

Signup page is for customer signup only.

The signup form must not include:

```text id="brc70b"
Role selector
Technician signup option
Owner signup option
Permission selector
```

Allowed signup data:

```text id="pyngb7"
Email
Password
Google OAuth
Basic name if collected
```

Profile completion handles full customer data.

---

# 28. Login Rule

Login page supports all existing users:

* Owner
* Technician
* Customer

After login:

```text id="8wulx4"
Load trusted profile
Check active status
Redirect by role
Check customer profile completion
```

If no valid profile exists, show safe error or recovery flow.

Do not infer owner from email in client UI.

---

# 29. Disabled Account Behavior

If technician disabled:

```text id="65rnht"
Show: Account disabled. Contact owner.
Block dashboard actions.
Block server mutations.
```

If owner disables technician while technician is logged in, next protected request must fail.

UI should also reflect disabled state after refresh.

Server-side block is mandatory.

---

# 30. Profile Tables Concept

Recommended conceptual tables:

```text id="3qvzz9"
user_profiles
customer_profiles
technician_profiles
```

`user_profiles` may include:

```text id="3k50f3"
id
auth_user_id
role
display_name
email
phone
is_active
created_at
updated_at
deleted_at
```

`customer_profiles` may include:

```text id="w97laa"
id
user_profile_id
customer_type
full_name
phone
address_id
city_area
pin_code
landmark
is_profile_complete
created_at
updated_at
```

`technician_profiles` may include:

```text id="k63pr7"
id
user_profile_id
full_name
phone
is_active
created_by_owner_id
created_at
updated_at
```

Exact database schema will be defined in database docs.

---

# 31. Service Role Usage

Supabase service-role key may be needed for privileged server operations, such as owner creating technician accounts.

Rules:

* Server-only
* Never exposed to browser
* Never logged
* Never sent in response
* Never imported into client components
* Never used where normal user-scoped server client is enough

Privileged operations must still check owner permission before using service role.

---

# 32. Technician Account Creation Flow

Recommended flow:

```text id="6ayr4i"
Owner opens technician management
↓
Owner submits technician details
↓
Server validates owner permission
↓
Server creates Supabase Auth user using admin/service role
↓
Server creates user profile with technician role
↓
Server creates technician profile
↓
Audit log written
↓
Owner sees temporary credentials/invite status
```

Technician account creation must not be available publicly.

---

# 33. Customer Signup Flow

Recommended flow:

```text id="3jv80k"
Customer opens signup
↓
Customer creates Supabase Auth account
↓
Server/profile hook creates user profile with customer role
↓
Customer redirects to complete profile
↓
Customer fills phone/address/PIN/etc.
↓
Server validates and marks profile complete
↓
Customer can book service
```

---

# 34. Google Signup Flow

Recommended flow:

```text id="9fh2p5"
Customer clicks Google signup/login
↓
Supabase OAuth callback
↓
Server checks profile
↓
If no profile, create customer profile shell
↓
Redirect to complete profile
↓
Customer fills required fields
↓
Booking unlocked
```

Google email alone is not a complete customer profile.

---

# 35. Booking Access Rule

Customer booking route:

```text id="fs8xhz"
/dashboard/customer/book-new-service
```

Access requirements:

```text id="zlbi8h"
Authenticated
Role = customer
Account active
Customer profile complete
```

If not authenticated:

```text id="z0ke3d"
/auth/login
```

If authenticated but profile incomplete:

```text id="r0rlcs"
/dashboard/customer/complete-profile
```

If wrong role:

```text id="o5dgf6"
Redirect to correct dashboard or show access denied
```

---

# 36. Invoice Access Rule

Invoice route:

```text id="ssy7gw"
/invoices/[id]
```

Access requirements:

Owner:

```text id="44s5zj"
Authenticated owner
Can view any invoice
```

Customer:

```text id="2i55a7"
Authenticated customer
Invoice belongs to customer
```

Technician:

```text id="5k6mbx"
Authenticated technician
Invoice related to assigned ticket/payment collection
```

No public invoice access in v1.

---

# 37. AI Assistant Access Rule

AI route/page:

```text id="uujfyt"
/dashboard/owner/ai
/api/ai/owner-assistant
```

Access requirements:

```text id="zktacm"
Authenticated
Role = owner
Permission = use_ai_assistant
```

Technician and customer must be rejected.

AI must receive only safe summarized report context.

---

# 38. Export Access Rule

Export route/page:

```text id="0esj6m"
/dashboard/owner/exports
/api/exports
```

Access requirements:

```text id="p2vw3m"
Authenticated
Role = owner
Permission = export_data
```

Export types must be allowlisted.

Do not allow arbitrary table name from user input.

Export must be audit-logged.

---

# 39. Sanity Studio Access

Sanity Studio is separate.

Route:

```text id="54wwxe"
/studio
```

or:

```text id="whuxjw"
/cms
```

Sanity Studio access should be protected.

Sanity content is for public website only.

Sanity Studio must not use business dashboard role system unless explicitly integrated.

Do not expose Sanity editing to customers or technicians.

---

# 40. RBAC UI Rule

UI may hide actions based on permission.

Example:

```text id="0gdb9j"
Only owner sees Create Estimate button.
Only assigned technician sees Update Status button.
Only customer sees Approve Estimate button.
```

But UI hiding is not security.

The server action must still enforce permission and ownership.

---

# 41. RBAC Error Messages

Use safe error messages.

Good:

```text id="gzlc6j"
You do not have permission to perform this action.
This ticket is not assigned to you.
This estimate is not available.
Please complete your profile before booking a service.
```

Avoid revealing too much:

```text id="4ekgrc"
This invoice belongs to user abc123 and you are user xyz789.
```

---

# 42. Auth Feature Folder

Recommended structure:

```text id="6bbzut"
features/auth/
├── actions/
│   ├── login.ts
│   ├── signup.ts
│   └── logout.ts
├── components/
│   ├── LoginForm.tsx
│   ├── SignupForm.tsx
│   └── GoogleAuthButton.tsx
├── screens/
│   ├── LoginScreen.tsx
│   └── SignupScreen.tsx
├── services/
│   ├── require-session.server.ts
│   ├── require-permission.server.ts
│   ├── get-current-user-profile.server.ts
│   └── handle-auth-callback.server.ts
├── utils/
│   ├── has-permission.ts
│   └── get-role-redirect-path.ts
├── constants/
│   └── role-permissions.constants.ts
├── types/
│   └── auth.types.ts
├── schemas/
│   ├── login.schema.ts
│   └── signup.schema.ts
└── index.ts
```

---

# 43. Auth Public Exports

Example `features/auth/index.ts`:

```ts id="wkesu5"
export { LoginScreen } from "./screens/LoginScreen";
export { SignupScreen } from "./screens/SignupScreen";
export { requireSession } from "./services/require-session.server";
export { requirePermission } from "./services/require-permission.server";
export { getCurrentUserProfile } from "./services/get-current-user-profile.server";
export { hasPermission } from "./utils/has-permission";
export { getRoleRedirectPath } from "./utils/get-role-redirect-path";
export { ROLE_PERMISSIONS } from "./constants/role-permissions.constants";

export type {
  UserRole,
  Permission,
  AuthenticatedUserProfile,
} from "./types/auth.types";
```

No `export *`.

---

# 44. Required Tests

Auth/RBAC must test:

```text id="zlhw21"
Owner has owner permissions.
Technician does not have owner permissions.
Customer does not have owner permissions.
Customer cannot book without complete profile.
Customer cannot approve another customer's estimate.
Technician cannot update unassigned ticket.
Disabled technician cannot update assigned ticket.
Role redirect sends owner to owner dashboard.
Role redirect sends technician to technician dashboard.
Role redirect sends incomplete customer to complete-profile page.
Unknown role is rejected.
```

---

# 45. Manual Security Checklist

Before auth/RBAC is considered complete:

```text id="enex0i"
Can a customer sign up?
Can a customer complete profile?
Can a customer book only after profile completion?
Can Google signup still require profile completion?
Can owner create technician account?
Can technician login?
Can disabled technician be blocked?
Can owner access owner dashboard?
Can technician be blocked from owner dashboard?
Can customer be blocked from owner dashboard?
Can customer be blocked from technician dashboard?
Can unauthenticated user be redirected to login?
Can wrong-role users be redirected safely?
Are all important server actions protected?
```

---

# 46. Forbidden Auth/RBAC Patterns

Never do:

```text id="u5pz08"
First user becomes owner automatically
Frontend assigns role
Signup form includes role selector
Technician self-registration
Customer role upgrade from browser
Owner role based only on client email
Permission checks only in UI
Server action trusts userId from form
Server action trusts role from form
Route protection without server authorization
Prisma query before permission check
Service-role key in client
Public invoice access without checks
Customer booking without profile completion
```

---

# 47. Final Auth/RBAC Rule

Authentication and RBAC are central to the application.

If auth is weak, the whole project is unsafe.

Every protected page must be guarded.

Every mutation must be permission-checked.

Every customer/technician action must be ownership- or assignment-scoped.

Every role decision must be server-trusted.

Frontend role state is only for display.

Server authorization is the source of truth.
