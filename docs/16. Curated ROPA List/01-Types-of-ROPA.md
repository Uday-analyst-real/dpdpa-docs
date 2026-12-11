---
sidebar_position: 1
title: Types of ROPA
---

# Types of ROPA (Records of Processing Activities)

## A short story: why an organisation must know what ROPAs it needs

A mid-sized company, "Acme Services," grew quickly. HR hired people through email and spreadsheets, Finance processed vendor payments in an accounting tool, Marketing ran campaigns on social media, and IT gave everyone system access on day one. Each team handled personal data every day, but no one maintained a clear record of *what* personal data was collected, *why* it was collected, *who* could access it, *where* it was stored, or *how long* it was kept.

One day, a customer asked, "What personal data do you hold about me, and why?" At the same time, an ex-employee complained that their old access was still active, and a laptop used by support staff went missing. Leadership realized they could not answer basic questions quickly: Which systems contain customer data? Which vendors receive employee data? Which activities use sensitive personal data? Who is responsible for each process?

Acme was not careless on purpose — they simply never identified the **types of ROPA** they needed. Once they created a generic ROPA register by business function (HR, Finance, IT, Sales, Marketing, Support, Admin, Security), they could assign owners, document lawful purpose, track vendors, set retention periods, and respond confidently to requests and incidents.

**Lesson:** An organisation should know which ROPAs it needs before an audit, customer request, or incident forces the question.

---

## What is ROPA?

**ROPA (Record of Processing Activities)** is a structured inventory of how an organisation collects, uses, stores, shares, retains, and deletes personal data.

A ROPA typically documents:

- **Process/activity name** (e.g., Employee Onboarding, Customer Billing)
- **Business function/owner** (e.g., HR, Finance)
- **Purpose of processing** (why the data is used)
- **Data principals** (whose data: employees, candidates, customers, vendors, visitors, etc.)
- **Categories of personal data** (name, contact details, ID numbers, bank details, location, etc.)
- **Sensitive/special category data** (if any: health, biometrics, financial credentials, etc.)
- **Source of data** (directly from person, employer, vendor, public source, system logs)
- **Lawful basis / consent / notice reference** (as applicable under relevant law/policy)
- **Systems/applications used** (HRMS, CRM, ERP, ticketing tool, email, etc.)
- **Internal access** (roles/teams with access)
- **External recipients/vendors** (payroll provider, cloud host, insurer, courier, etc.)
- **Cross-border transfers** (if data leaves the country)
- **Retention period** (how long data is kept)
- **Deletion/anonymization method** (how data is disposed)
- **Security controls** (access control, encryption, logging, masking, etc.)

ROPA is not just a compliance document. It is an operational map of personal-data handling.

---

## Why ROPA creation is sometimes missed

ROPA creation is commonly missed because:

1. **No clear owner:** Teams assume privacy/compliance will do it, while compliance assumes teams will provide details.
2. **Processing is "normal work":** Routine activities (support calls, CCTV, visitor logs, spreadsheets) are not seen as data processing.
3. **Shadow processes exist:** Departments use unapproved tools, shared drives, WhatsApp groups, or personal email.
4. **New processes start quickly:** New campaigns, vendors, apps, or forms go live without privacy review.
5. **Vendor processing is overlooked:** Payroll, cloud, CRM, marketing, and courier vendors process data on the company’s behalf.
6. **Legacy data is forgotten:** Old backups, former-employee records, archived tickets, and exported reports remain undocumented.
7. **No trigger points:** Organisations do not require a ROPA update when launching a system, onboarding a vendor, or changing a process.
8. **Assumption of "low risk":** Small datasets or internal processes are ignored, even though they contain personal data.

:::tip Rule of thumb
If a process collects, views, stores, shares, or deletes personal data, it needs a ROPA entry.
:::

---

## Generic types of ROPA (usable by any company)

Below is a generic ROPA list by business function. Any company can start with this and add/remove items based on actual operations. The full register template (all columns, ready to fill) is on the next page: [ROPA Register Template](./ROPA-Register-Template).

### 1. Human Resources (HR) ROPAs

| ROPA Type | Typical Process Covered | Typical Data Principals | Example Personal Data |
|---|---|---|---|
| Recruitment & Hiring ROPA | Job applications, screening, interviews, offers | Candidates | Name, contact, CV, education, work history, interview notes |
| Background Verification ROPA | BGV checks, reference checks | Candidates, former employers | ID details, address, employment history, verification reports |
| Employee Onboarding/Offboarding ROPA | Joining, induction, exit, access removal | Employees, contractors | Employee ID, contact, bank/tax IDs, joining/exit documents |
| Employee Records ROPA | HR file and HRMS record maintenance | Employees, ex-employees | Personal details, employment records, documents, emergency contacts |
| Payroll & Benefits ROPA | Salary, reimbursements, insurance, PF/ESI | Employees, dependents | Bank details, salary, tax IDs, benefit nominations, claims |
| Performance & Training ROPA | Appraisals, training, promotions | Employees | Performance reviews, goals, training records, feedback |
| Employee Grievance/Disciplinary ROPA | Complaints, investigations, actions | Employees, witnesses | Complaint details, statements, investigation records |

### 2. Finance and Accounts ROPAs

| ROPA Type | Typical Process Covered | Typical Data Principals | Example Personal Data |
|---|---|---|---|
| Customer Billing & Collections ROPA | Invoicing, payments, receipts, reminders | Customers, billing contacts | Name, billing address, email, phone, transaction details |
| Vendor Payments ROPA | Vendor onboarding, invoices, payments | Vendor contacts, consultants | Contact details, bank account, tax IDs, payment history |
| Employee Expense & Reimbursement ROPA | Claims, approvals, payouts | Employees | Employee details, expense proofs, bank details |
| Tax & Statutory Compliance ROPA | Tax filing, PF/ESI, statutory records | Employees, vendors | Tax identifiers, statutory records, payment details |
| Fraud/Dispute Investigation ROPA | Payment fraud checks, disputes, chargebacks | Customers, employees, vendors | Transaction records, account identifiers, investigation notes |

### 3. Information Technology (IT) ROPAs

| ROPA Type | Typical Process Covered | Typical Data Principals | Example Personal Data |
|---|---|---|---|
| Identity & Access Management ROPA | Account creation, access grants, revocation | Employees, contractors | User ID, email, role, access logs, authentication data |
| IT Helpdesk ROPA | Tickets, support requests, device issues | Employees, customers | Name, contact, device ID, issue details, logs |
| Endpoint & Device Management ROPA | Laptop/mobile allocation, MDM, recovery | Employees | Device identifiers, assigned user, usage/security logs |
| Email & Collaboration ROPA | Corporate email, chat, collaboration tools | Employees, external contacts | Email address, messages metadata, account identifiers |
| Backup & Recovery ROPA | Data backups, restore tests | Employees, customers, vendors | Personal data present in backed-up systems |
| Cloud & Infrastructure Administration ROPA | Hosting, storage, admin operations | All data principals in systems | Account identifiers, logs, stored personal data |
| IT Asset Disposal ROPA | Wiping, decommissioning, disposal | Employees, customers | Residual data on devices/media, asset assignment records |

### 4. Information Security & Cybersecurity ROPAs

| ROPA Type | Typical Process Covered | Typical Data Principals | Example Personal Data |
|---|---|---|---|
| Security Monitoring ROPA | SIEM, logs, alerts, threat detection | Employees, users, customers | IP address, device ID, login logs, activity logs |
| Incident Response ROPA | Security incidents, breach handling | Affected individuals, employees | Incident details, contact data, impacted records |
| DFIR/Investigation ROPA | Forensic analysis, evidence handling | Suspects, employees, affected users | Device data, logs, files, investigation evidence |
| DLP & Email Security ROPA | DLP alerts, email scanning/quarantine | Employees, recipients | Email metadata, content snippets, alert logs |
| Security Awareness ROPA | Training, phishing simulations | Employees, contractors | Name, email, training status, simulation results |

### 5. Sales and Business Development ROPAs

| ROPA Type | Typical Process Covered | Typical Data Principals | Example Personal Data |
|---|---|---|---|
| Lead Management ROPA | Lead capture, qualification, follow-up | Prospects | Name, business contact, company, communication history |
| CRM ROPA | Customer/prospect records management | Customers, prospects | Contact details, account notes, meeting records |
| Customer Onboarding ROPA | KYC/onboarding, account setup | Customers, authorized users | Identity/contact details, verification records |
| Contract & Proposal ROPA | Proposals, quotes, contracts | Customer contacts, signatories | Name, email, phone, signature/contract details |
| Partner/Reseller ROPA | Partner onboarding and management | Partner contacts | Contact details, business identifiers, payout details |

### 6. Marketing ROPAs

| ROPA Type | Typical Process Covered | Typical Data Principals | Example Personal Data |
|---|---|---|---|
| Marketing Lead Collection ROPA | Forms, events, downloads, inquiries | Prospects, website visitors | Name, email, phone, company, interests |
| Campaign Management ROPA | Email/SMS/ads campaigns | Prospects, customers | Contact details, campaign interactions, preferences |
| Website Tracking & Analytics ROPA | Cookies, analytics, visitor tracking | Website visitors | IP address, device/browser data, cookie IDs, usage data |
| Social Media Management ROPA | Social pages, messages, comments | Followers, users | Profile name, messages, public/social interaction data |
| Event/Webinar ROPA | Registrations, attendance, recordings | Attendees | Name, contact, registration details, attendance logs |
| Consent & Preference Management ROPA | Opt-in/opt-out, preferences | Prospects, customers | Consent status, timestamp, channel preferences |

### 7. Customer Support and Service ROPAs

| ROPA Type | Typical Process Covered | Typical Data Principals | Example Personal Data |
|---|---|---|---|
| Customer Support Ticket ROPA | Tickets, complaints, service requests | Customers, users | Name, contact, account ID, issue description |
| Contact Center/Chat Support ROPA | Calls, chat, email support | Customers | Phone/email, chat transcripts, call recordings (if used) |
| Customer Verification ROPA | Identity verification for support | Customers | Account identifiers, verification answers/tokens |
| Returns/Refunds/Warranty ROPA | Returns, refunds, warranty claims | Customers | Contact details, order details, bank/refund details |
| Customer Feedback ROPA | Surveys, ratings, feedback | Customers | Contact details (if collected), responses, satisfaction scores |

### 8. Administration and Facilities ROPAs

| ROPA Type | Typical Process Covered | Typical Data Principals | Example Personal Data |
|---|---|---|---|
| Visitor Management ROPA | Visitor entry/exit, badges | Visitors, hosts | Name, phone, company, ID proof details, entry logs |
| Physical Access & ID ROPA | Access cards, ID issuance | Employees, contractors | Photo, employee ID, access permissions, access logs |
| CCTV Surveillance ROPA | Video monitoring, footage retention | Employees, visitors, contractors | Video footage, location/time metadata |
| Biometric Attendance ROPA | Biometric punch-in/out | Employees, contractors | Biometric template/identifier (as used), attendance logs |
| Transport/Parking/Travel ROPA | Cab, parking, travel bookings | Employees, visitors | Name, contact, travel details, vehicle number |
| Vendor/Contractor Management ROPA | Facility vendor staff access and records | Contractor staff | Name, contact, ID details, attendance/access logs |
| Incident & Emergency ROPA | Workplace incidents, emergency contacts | Employees, visitors | Incident reports, emergency contact details, medical info if reported |

### 9. Cross-cutting / Organization-wide ROPAs (often missed)

| ROPA Type | Typical Process Covered | Typical Data Principals | Example Personal Data |
|---|---|---|---|
| Website/Account User Management ROPA | User registration, login, profile | Users, customers | Account identifiers, credentials metadata, profile data |
| Cookie/Tracking ROPA | Cookies, SDKs, pixels | Website/app users | Cookie IDs, device IDs, IP, usage events |
| Vendor/Processor Management ROPA | Third-party processing inventory | All affected data principals | Data categories shared with vendors |
| Data Subject Request ROPA | Access/correction/deletion/grievance requests | Customers, employees, users | Request details, identity verification, response records |
| Data Breach Register ROPA | Breach incidents and notifications | Affected individuals | Incident facts, affected data, notification records |
| Data Retention & Disposal ROPA | Retention schedules, deletion logs | All data principals | Records/logs showing retention and deletion actions |
| Legal/Compliance/Investigations ROPA | Legal holds, disputes, regulatory requests | Employees, customers, others | Case records, identifiers, relevant evidence |

---

## How to use this generic list

1. **Start with functions that exist in your company** (HR, Finance, IT, Sales, Marketing, Support, Admin, Security).
2. **Create one ROPA per processing activity** where purpose, data, system, or vendor differs.
3. **Assign a process owner** for each ROPA (business owner + system owner).
4. **Validate with reality:** confirm with teams what tools, spreadsheets, vendors, and manual steps are actually used.
5. **Mark high-risk ROPAs:** biometrics, health data, financial data, children's data, large-scale monitoring, or cross-border transfers.
6. **Review triggers:** update ROPA when a new system, vendor, form, API, campaign, or process change is introduced.
7. **Review periodically:** at least annually, or after major business/technology changes.

A simple starting point is better than no ROPA. Begin with this generic list, then tailor it to the company's actual processes.
