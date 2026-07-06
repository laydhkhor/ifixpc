# 01 — Project Overview

This document defines the business purpose, product scope, user roles, core workflows, public website strategy, dashboard strategy, and success criteria for the computer repair shop management system.

Every AI agent must read this file after `00-ai-operating-rules.md`.

This file explains **what the project is** and **why it exists**.

Technical implementation rules live in architecture, security, database, API, and feature-specific documents.

---

# 1. Project Name

Working project name:

```text
RepairFlow
```

The final brand name can be changed later.

The system is a full-stack repair shop management platform for a single computer repair and service business in **Purba Medinipur / East Medinipur, West Bengal**.

The product has two major parts:

```text
SEO Public Website
+
Protected Business Management Platform
```

---

# 2. Project Purpose

The purpose of this project is to help a single computer repair shop manage customer service requests, estimates, repair tickets, technicians, invoices, payments, AMC contracts, notifications, reports, and customer communication from one system.

The public website helps customers discover the business through Google search.

The protected dashboard helps the owner, technicians, and customers manage the repair lifecycle.

The application must be:

* Mobile-first
* PWA-ready
* SEO-focused
* Secure
* Feature-first
* Database-efficient
* Easy for AI agents to maintain
* Simple enough for a non-technical owner to use

---

# 3. Business Type

This system is for one repair business only.

It is not a SaaS platform.

It is not multi-tenant.

It is not for multiple shops.

It is not for franchise management.

It is not for inventory management.

It is not for POS.

It is not for online payments.

The business provides:

* Desktop repair
* Laptop repair
* Printer repair
* CCTV installation
* CCTV maintenance
* Networking service
* Software installation
* Data recovery
* General computer service
* Doorstep repair
* Pickup/drop service
* AMC / contract-based service

The business does **not** repair:

* Monitors
* UPS systems

---

# 4. Primary Users

The system has three user roles in version 1:

```text
Owner
Technician
Customer
```

No custom roles are required in version 1.

The backend still uses a permission-based design so the system can grow later.

---

# 5. Owner

The owner is the main administrator of the system.

The owner manages the entire repair business.

## Owner can:

* View owner dashboard
* Review new service requests
* Create estimates
* Create revised estimates
* Approve or close rejected requests
* Convert approved requests into repair tickets
* Assign technicians manually
* Override auto-assignment suggestions
* Manage service categories
* Manage urgent fee rules
* Manage technicians
* Create technician accounts
* Disable technician accounts
* Generate invoices
* Verify manual payments
* Close repair tickets
* Manage AMC contracts
* Manage AMC visit schedules
* View reports
* View charts
* Export business data
* View audit logs
* Use read-only AI assistant
* Manage business settings
* Manage invoice settings
* Manage notification settings
* Access Sanity Studio separately for public website content

## Owner cannot rely on:

* Frontend-only validation
* AI-generated business mutations
* Customer-entered pricing
* Technician-entered pricing
* Unverified payment status

Owner remains the final authority for pricing, invoices, payment verification, and ticket closure.

---

# 6. Technician

Technicians are created by the owner.

Technicians cannot self-register.

Technicians are primary mobile/PWA users.

## Technician can:

* Log in with owner-created credentials
* View assigned tickets
* View assigned AMC visits
* View today’s jobs
* View active jobs
* View completed jobs
* View pending payment collection tasks
* Update assigned ticket status
* Add internal repair notes
* Upload repair photos
* Mark payment received after collecting manual payment
* Use Get Directions button for doorstep/pickup/AMC visits
* View technician notifications
* View simple performance summary

## Technician cannot:

* Create own account
* Create technician accounts
* View all business reports
* Set repair prices
* Create estimates
* Edit estimates
* Generate invoices
* Edit invoice amount
* Verify final payment
* Close ticket finally
* Manage service categories
* Manage settings
* Access customer data unrelated to assigned work
* Access owner AI assistant
* Access Sanity Studio

---

# 7. Customer

Customers can self-register.

Customers are primary mobile/PWA users.

Customers must complete their profile before creating a service request.

Customers can use email/password or Google login.

## Customer can:

* Sign up
* Log in
* Complete required profile
* Create service request
* Select service category
* Select service mode
* Request urgent service
* Add problem description
* Upload photos
* View own requests
* View own estimates
* Approve estimate
* Reject estimate
* View own repair tickets
* View own customer-safe updates
* View own invoices
* Open invoice HTML page
* Save invoice as PDF using browser print
* Confirm repair completion
* Report issue after completion
* View notifications
* Open Google Business Profile review link after completion

## Customer cannot:

* Book as guest
* Book before profile completion
* View other customer data
* View internal notes
* View technician internal workflow
* View owner decision workflow
* View business reports
* Change ticket status
* Set prices
* Modify estimates
* Modify invoices
* Export CSV/JSON data
* Access Sanity Studio
* Access owner AI assistant

---

# 8. Public Website

The public website is for SEO and lead generation.

It is separate from the protected business dashboard.

Public website pages:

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

The public website must be:

* SEO-first
* Static-first
* Fast
* Mobile-friendly
* English + Bengali for discovery
* Optimized for Purba Medinipur / East Medinipur
* Managed through Sanity CMS
* Updated through Sanity webhook + deploy/revalidation flow

The public website must not fetch business dashboard data.

The public website must not expose customer, technician, request, ticket, invoice, AMC, payment, notification, or audit data.

---

# 9. Public Website Content

Sanity manages public website content only.

Sanity content includes:

* Home page hero title
* Home page hero subtitle
* Hero image
* CTA text
* Services page content
* Individual service landing pages
* About page content
* Contact page content
* FAQs
* Blog posts
* Blog categories
* Location landing pages
* SEO metadata
* Open Graph images where needed

Sanity does not manage business data.

Business data belongs in Supabase.

---

# 10. SEO Strategy

The project targets local SEO for East Medinipur / Purba Medinipur, West Bengal.

Primary SEO topics:

* Computer repair in Purba Medinipur
* Laptop repair in Purba Medinipur
* CCTV installation in Purba Medinipur
* CCTV maintenance in Purba Medinipur
* Printer repair in Purba Medinipur
* Network setup in Purba Medinipur
* Doorstep computer repair in Purba Medinipur
* Computer service near me
* Laptop service near me
* CCTV installation near me

Public content should also support important local towns/areas through location pages.

Example location pages:

```text
/locations/tamluk-computer-repair
/locations/haldia-laptop-repair
/locations/contai-cctv-installation
/locations/panskura-printer-repair
/locations/egra-network-setup
/locations/digha-computer-repair
```

Location pages use a hybrid strategy:

* System can generate basic pages from service + area data.
* Owner can customize important pages in Sanity.
* Sanity UI must stay simple and non-technical.

---

# 11. Public Language Strategy

Public website supports:

```text
English + Bengali
```

Purpose:

* Local discovery
* Trust
* SEO
* Better reach in West Bengal

Dashboard/app UI remains English only for version 1.

The project should not overbuild full dashboard i18n in version 1.

---

# 12. Protected Application

Protected application routes are inside dashboard.

Main dashboard routes:

```text
/dashboard/owner
/dashboard/technician
/dashboard/customer
```

Customer booking route:

```text
/dashboard/customer/book-new-service
```

Auth routes:

```text
/auth/login
/auth/signup
```

Sanity Studio route is separate:

```text
/studio
```

or:

```text
/cms
```

Sanity Studio must not be part of dashboard navigation.

---

# 13. Core Business Workflow

The main repair workflow is:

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
Customer may leave Google review through redirect
```

A service request and repair ticket are separate entities.

A service request is created by the customer.

A repair ticket is created only after the customer approves the estimate.

This distinction is mandatory.

---

# 14. Service Request Workflow

Customer creates service request from dashboard.

Service request includes:

* Service category
* Service mode
* Problem title
* Problem description
* Device type
* Customer address
* Urgency request
* Optional photos
* Optional customer note

Service request statuses:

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

Owner controls estimate and request resolution.

If customer rejects estimate:

```text
Customer rejects estimate
↓
Owner is notified
↓
Owner decides:
  - Create revised estimate
  - Follow up manually by phone
  - Close request
```

Customer cannot reopen a closed request.

---

# 15. Repair Ticket Workflow

Repair ticket is created only after estimate approval.

Ticket workflow depends on service mode.

Supported service modes:

```text
shop_service
doorstep_service
pickup_drop
amc_visit
```

## Shop / Pickup Ticket Flow

```text
Created
Assigned
Device Received
Diagnosis Started
In Repair
Waiting For Parts
Ready For Delivery
Delivered
Payment Received
Closed
Cancelled
```

## Doorstep Ticket Flow

```text
Created
Assigned
Visit Scheduled
Technician On The Way
Technician Reached
Diagnosis Started
Repair In Progress
Resolved On Site
Payment Received
Closed
```

If doorstep work must move to shop:

```text
Repair In Progress
↓
Needs Shop Repair
↓
Device Collected
↓
At Shop
↓
In Repair
↓
Ready For Delivery
↓
Delivered
↓
Payment Received
↓
Closed
```

Do not force one generic status flow for every service type.

---

# 16. Doorstep and Directions

The system supports doorstep service.

No live GPS tracking is required.

No background location tracking is required.

No technician movement map is required.

For address-based jobs, show:

```text
Get Directions
```

The button opens Google Maps using the stored customer address.

Example URL pattern:

```text
https://www.google.com/maps/search/?api=1&query=<encoded-address>
```

---

# 17. Pickup and Drop

The system supports pickup/drop service.

Pickup/drop flow may include:

* Pickup scheduled
* Device collected
* At shop
* In repair
* Ready for delivery
* Delivered
* Payment received
* Closed

Pickup/drop must use customer address and Get Directions.

No live tracking.

---

# 18. Waiting For Parts

There is no inventory module in version 1.

No parts table.

No stock table.

No purchase tracking.

If repair is delayed because parts are unavailable, the ticket can show:

```text
Waiting For Parts
```

Allowed data:

* Delay note
* Optional expected availability date
* Updated by owner/technician
* Customer-safe status message

Do not build inventory logic.

---

# 19. Estimate Workflow

Owner creates estimates.

Customer approves or rejects estimates.

Repair work starts only after estimate approval.

Estimates support multiple charge lines.

Examples:

* Inspection fee
* Service charge
* Labor charge
* Parts/service charge
* Urgent fee
* Discount
* Optional tax/GST

Only owner can create or edit estimate prices.

Technician cannot set prices.

Customer cannot edit estimate.

All totals must be calculated and validated on server.

---

# 20. Urgent Service

Customer can request urgent service.

Urgent booking must clearly explain:

```text
Urgent service may include extra charges.
Final urgent charge will be confirmed by the owner in the estimate.
```

The system may suggest priority.

Owner confirms final priority.

Owner sets urgent fee in the estimate.

Frontend cannot decide priority or price.

---

# 21. Invoice Workflow

Invoices are generated by owner.

Invoices are HTML pages.

No server-generated PDF files.

No stored invoice PDFs.

Customer can open invoice HTML page and use browser print/save-as-PDF.

Invoices support optional GST/tax.

GST support is simple and optional.

No full GST accounting in version 1.

No HSN/SAC.

No CGST/SGST reporting.

Owner can configure:

* Invoice prefix
* Invoice number format
* GST enabled/disabled
* GST number
* Tax label
* Tax percentage
* Invoice terms
* Optional yearly reset

Invoice numbers are generated server-side only.

---

# 22. Payment Workflow

No online payment gateway.

No Razorpay.

No Stripe.

No payment link.

Payment is manual.

Typical payment flow:

```text
Owner generates invoice
↓
Customer views invoice
↓
Customer pays technician manually
↓
Technician marks payment received
↓
Owner verifies payment
↓
Ticket can be closed
```

Payment status is stored in database.

Payment actions are audit-logged.

Technician cannot modify invoice total.

Owner verifies final payment.

---

# 23. Completion Workflow

After technician marks repair completed:

```text
Customer is notified
↓
Customer chooses:
  - Confirm Completed
  - Report Issue
```

If customer confirms:

```text
Payment status checked
↓
Owner verifies
↓
Ticket closed
↓
Customer may leave Google review
```

If customer reports issue:

```text
Owner is notified
↓
Ticket returns to owner review
↓
Owner decides next action
```

No internal star rating.

No internal review system.

---

# 24. Google Reviews

The project uses Google Business Profile reviews.

No custom review system.

No internal review table.

No star rating in the app.

After completion, customer may click:

```text
Leave a Review
```

The link redirects to the shop’s Google Business Profile review URL.

Marketing site may display Google reviews if integration is available.

---

# 25. AMC / Contract Management

AMC / contract support is required.

AMC clients may include:

* Schools
* Offices
* Small businesses
* Shops
* CCTV maintenance clients
* Network maintenance clients

AMC supports:

* Contract record
* Contract start date
* Contract end date
* Contract notes
* Priority
* Service terms
* Scheduled maintenance visits
* Monthly schedule
* Quarterly schedule
* Half-yearly schedule
* Yearly schedule
* Custom dates
* Visit history
* Renewal tracking

AMC must be its own feature.

Do not mix AMC logic directly into standard repair request logic.

AMC visits may create work records/tickets where needed.

---

# 26. Notifications

Notifications are in-app only.

No email.

No SMS.

No WhatsApp API.

Notification events include:

* New request submitted
* Estimate sent
* Estimate approved
* Estimate rejected
* Re-estimate sent
* Ticket created
* Technician assigned
* Ticket status updated
* Repair completed
* Customer reported issue
* Invoice generated
* Payment marked received
* Payment verified
* Ticket closed
* AMC visit due
* AMC contract expiring
* Data export generated

Notification bell shows unread notifications only.

Read notifications are available in simple notification history.

Realtime may be used only for notifications if free usage allows.

Database remains source of truth.

---

# 27. Dashboards

## Owner Dashboard

Owner dashboard is a command center.

It summarizes what needs attention.

Owner dashboard should include:

* New requests
* Pending estimates
* Awaiting customer approval
* Active repairs
* AMC visits due
* Payments pending
* Revenue summary
* Technician workload
* Recent activity
* Customer count
* Overdue work
* Charts
* AI insight entry point

## Technician Dashboard

Technician dashboard is mobile-first.

It should include:

* Today’s jobs
* Doorstep visits today
* AMC visits today
* Active assigned tickets
* Completed tickets
* Pending payment collection
* Notifications
* Simple performance summary
* Get Directions buttons

## Customer Dashboard

Customer dashboard is balanced.

Not too minimal.

Not overloaded.

It should include:

* Book New Service CTA
* Pending estimate approvals
* Active requests
* Active repairs
* Latest notifications
* Invoice/payment status
* Repair history shortcut
* Profile/address shortcut

Customer dashboard must not expose internal workflow.

---

# 28. Reports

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

* Requests by status
* Tickets by status
* Revenue
* Payments pending
* Payments received
* Technician workload
* Technician performance
* AMC visits due
* AMC visits completed
* Estimate approval/rejection trends
* Repair category breakdown
* Completed repairs over time
* Customer growth
* Urgent service requests
* Overdue work

Reports are owner-only.

Customer and technician cannot access business reports.

---

# 29. Owner AI Assistant

AI assistant is owner-only.

AI assistant uses Gemini free API.

AI assistant is read-only.

It helps owner avoid clicking many report screens.

Owner may ask:

* What happened today?
* Which tickets are overdue?
* Which technician is overloaded?
* Which AMC visits are due?
* Why is revenue lower this month?
* Which service category gets most requests?
* Show payment issues.
* Summarize this week.
* Review audit activity.

AI can analyze and recommend.

AI cannot mutate database.

AI cannot create, update, delete, assign, close, verify, or modify records.

AI output is advisory only.

System must work without AI.

---

# 30. Search and Filters

Search and filter support is required.

Major searchable modules:

* Service requests
* Repair tickets
* Customers
* Technicians
* Invoices
* Payments
* AMC contracts
* Notifications
* Audit logs
* Reports

Common filters:

* Status
* Date range
* Service category
* Service mode
* Priority
* Technician
* Customer
* Payment status
* AMC status
* Read/unread
* Active/deleted

Large lists must use pagination.

Do not load unnecessary full datasets into the browser.

---

# 31. Backup and Export

Owner can use both:

```text
Supabase dashboard backup
+
In-app export
```

In-app export supports:

* Customers
* Service requests
* Repair tickets
* Invoices
* Payments
* AMC contracts
* Audit logs

Export formats:

```text
CSV
JSON
```

Export must be:

* Owner-only
* Permission-protected
* Server-generated
* Date-filtered where useful
* Audit-logged

Customers do not get CSV/JSON export.

Customers can save invoices as PDF from browser print.

---

# 32. PWA

The full application is a PWA.

PWA supports:

* Installable app
* App icon
* Splash screen
* Mobile-first dashboard
* Cached shell
* Offline fallback
* Last loaded read-only data where safe

No offline write queue in version 1.

Business mutations require server confirmation.

---

# 33. Navigation

Public website:

```text
Top navbar
```

Desktop dashboard:

```text
Sidebar navigation
```

Mobile/PWA dashboard:

```text
Bottom navigation
```

Customer and technician workflows are mobile-first.

Owner workflow is dashboard-first but responsive.

---

# 34. Image Uploads

Images use Cloudinary.

Allowed image uploads:

* Customer request photos
* Device photos
* Error screenshots
* Damage photos
* Technician before/after photos
* Work completion photos
* CCTV/network installation proof photos

Photos must be compressed/resized.

Database stores only:

* Image URL
* Cloudinary public ID
* Related entity ID
* Uploaded by
* Visibility
* Created date

Default visibility is internal/private.

Owner or technician can mark selected images customer-visible.

---

# 35. Database Storage Philosophy

The system must respect Supabase free-tier database constraints.

Important rules:

* Do not store images in database.
* Do not store PDFs in database.
* Do not store base64.
* Do not store arrays.
* Avoid large JSON blobs.
* Use normalized relational tables.
* Store one row per event/action/item.
* Use Cloudinary for files.
* Use Sanity for public content.
* Use Supabase for business data.
* Use audit retention settings.

---

# 36. Soft Delete

Default delete behavior is soft delete.

Hard delete exists only as owner/admin advanced action.

Hard delete requires strict confirmation.

Important records require typing the exact record code.

Hard delete must be audit-logged.

---

# 37. Auto Numbering

All important business records use generated display codes.

Examples:

```text
REQ-2026-0001
TKT-2026-0001
EST-2026-0001
INV-2026-0001
AMC-2026-0001
PAY-2026-0001
```

UUID remains primary key.

Display codes are used for search, UI, invoice pages, and human communication.

Generated on server only.

---

# 38. Testing Scope

Version 1 requires unit tests for important business logic:

* Permissions
* Status transitions
* Estimate totals
* Invoice totals
* Auto-number generation
* Urgent fee rules
* Soft delete/hard delete guards
* Customer ownership checks
* Technician assignment checks

Full integration tests are not mandatory in version 1.

---

# 39. Design Source

Design references live in:

```text
context/design/
```

AI agents must check design images before building UI.

UI must follow:

* `ui/ui-tokens.md`
* `ui/ui-rules.md`
* `ui/ui-registry.md`

Do not invent UI style without reading design references.

---

# 40. Success Criteria

The project is successful when:

* Customer can sign up and complete profile.
* Customer can book service from mobile.
* Customer can upload photos.
* Owner can review request.
* Owner can create estimate.
* Customer can approve estimate.
* Ticket is created only after approval.
* Owner can assign technician.
* Technician can update assigned work from mobile.
* Technician can upload repair photos.
* Customer can track repair status.
* Owner can generate invoice.
* Customer can view invoice HTML page.
* Customer can save invoice as PDF through browser.
* Technician can mark payment received.
* Owner can verify payment.
* Customer can confirm completion or report issue.
* Owner can close ticket.
* Customer can open Google review link.
* Owner can manage AMC contracts.
* Owner can view reports.
* Owner can ask read-only AI assistant for summaries.
* Notifications work inside dashboard.
* Public website ranks for local SEO.
* Sanity content updates public pages through webhook flow.
* App works as installable PWA.
* Database remains optimized and secure.
* AI agents can maintain the project consistently using the docs.

---

# 41. Out of Scope for Version 1

The following are out of scope:

* Multi-shop support
* Multi-tenant SaaS
* Inventory management
* POS
* Online payment gateway
* Email notifications
* SMS notifications
* WhatsApp API
* In-app chat
* Live GPS tracking
* Internal customer reviews
* Technician self-registration
* Guest booking
* Customer CSV/JSON export
* Server-generated invoice PDFs
* AI database mutations
* Custom role builder
* Full GST accounting
* HSN/SAC tax module
* Offline write queue
* Complex notification analytics

Do not build these unless owner explicitly changes scope.

---

# 42. Final Product Summary

This project is a mobile-first PWA repair management platform with an SEO-first public website.

It helps a single computer repair shop in Purba Medinipur manage:

* Public lead generation
* Customer service requests
* Estimates
* Repair tickets
* Technician work
* Doorstep service
* Pickup/drop service
* AMC contracts
* Invoices
* Manual payments
* Notifications
* Reports
* AI-assisted owner insights

The system must remain secure, simple, optimized, and easy for AI agents to extend without breaking architecture.
