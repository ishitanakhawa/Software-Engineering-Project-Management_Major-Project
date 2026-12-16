# Software Requirements Specification (SRS)

## ScholarLink – Scholarship Application and Disbursement Portal for a Trust

**Standard:** IEEE Std 830-1998 Style
**Case Study:** No. 113
**Prepared By:** Ishita Nakhawa (Roll No: 150096725213)
**Course:** B.Tech CSE 2025–29, Semester III — Software Engineering & Project Management

---

## 1. Introduction

This Software Requirements Specification (SRS) defines the functional, non-functional, interface, database, and operational requirements for **ScholarLink**, a planned web-based scholarship application, verification, trustee review, and simulated direct bank disbursement portal for a charitable trust.

## 2. Purpose

The purpose of this SRS is to establish a clear, testable, and unambiguous agreement between the charitable trust stakeholders (students, verification staff, elderly trustees, administration, and bank integration team) and the 3-member development team before system implementation and verification.

## 3. Scope

ScholarLink replaces a slow manual postal-and-cheque scholarship workflow (~3,000 scholarships/year, up to 5 months turnaround) with a centralized digital portal. Release 1 covers:

- Role-based authentication (`Student`, `Verification Staff`, `Trustee`, `Admin`)
- Online scholarship application submission and tracking
- Supporting document upload and staff verification workflow
- Admin-configurable eligibility rule evaluation
- Trustee review queue and elderly-friendly printable summaries
- Loosely coupled simulated bank transfer module (clearly labelled demo gateway)
- Immutable audit log and printable/CSV reports

## 4. Project Overview

- **Annual Volume:** Approximately 3,000 student scholarship applications per year.
- **Schedule Window:** Next application cycle opens in **15 weeks**.
- **Cycle-Time Objective:** Reduce end-to-end application-to-disbursement time from up to 5 months down to **under 6 weeks**.

## 5. Existing System

In the current manual system:

1. Students mail physical paper forms and photocopied certificates by post.
2. Verification staff manually sort, track, and verify documents without centralized status visibility.
3. Trustees review large paper bundles during scheduled physical board meetings.
4. Approved scholarships are issued via physical cheques, causing postal and clearing delays.
5. Students wait **up to 5 months** to receive scholarship funds.
6. Audit records are scattered across paper registers and spreadsheets, making compliance reporting slow.

## 6. Proposed System

ScholarLink digitizes the entire lifecycle in a single beginner-friendly Python Flask + SQLite web application:

1. Students apply online, upload scanned documents (PDF/PNG/JPG), and track status in real time.
2. Verification staff review each of the 6 required documents online and record approval, rejection, or resubmission remarks.
3. An automated Eligibility Engine evaluates applications against Admin-configurable income and marks thresholds.
4. Trustees inspect verified applications online or print **large-font, black-and-white printable summaries** for physical board meetings.
5. Approved scholarships flow to an isolated bank disbursement module (`SimulatedBankGateway` in Release 1) that records transaction reference IDs and supports retry on failed transfers.
6. Every critical action is recorded in an append-only Audit Log.

## 7. User Classes and Characteristics

| User Class                   | Role Key    | Characteristics & Primary Responsibilities                                                                                                                                     |
| ---------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Student**            | `student` | College students applying for scholarships; moderate digital literacy; submits applications, uploads/resubmits 6 documents, tracks status and notifications.                   |
| **Verification Staff** | `staff`   | Trust office staff; familiar with web forms; inspects uploaded documents, verifies authenticity, records remarks, requests resubmission, forwards verified files.              |
| **Trustee**            | `trustee` | Elderly charitable trust board members; prefer **large-font, black-and-white printable summaries**; review verified applications and approve/reject with remarks.        |
| **Admin**              | `admin`   | Trust operations administrator; manages configurable eligibility rules, initiates/retries simulated bank transfers, views KPI dashboard, searches audit logs, exports reports. |

### Requirement Elicitation Instruments (Case Study Objective)

To gather accurate requirements without fabricating stakeholder interviews, structured **Questionnaires** and **Prototype Walkthrough Guides** were prepared for each stakeholder group under `documentation/Requirements_Elicitation/`. These are **prepared instruments ready for stakeholder consultation** — no stakeholder interviews have been conducted and no responses have been collected for this academic submission:

| Stakeholder                  | Questionnaire                                         | Prototype Walkthrough Guide                                   | Focus Areas                                                                                                                                        |
| ---------------------------- | ----------------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Student**            | `Requirements_Elicitation/Student_Questionnaire.md` | `Requirements_Elicitation/Student_Prototype_Walkthrough.md` | Mobile/browser upload issues, clarity of status steps, resubmission turnaround                                                                     |
| **Verification Staff** | `Requirements_Elicitation/Staff_Questionnaire.md`   | `Requirements_Elicitation/Staff_Prototype_Walkthrough.md`   | Side-by-side document preview, mandatory rejection remarks, queue filtering                                                                        |
| **Trustee**            | `Requirements_Elicitation/Trustee_Questionnaire.md` | `Requirements_Elicitation/Trustee_Prototype_Walkthrough.md` | Font readability (>= 17px), black-and-white print contrast, single-page summary completeness, simple Approve/Reject controls                       |
| **Bank Liaison**       | `Requirements_Elicitation/Bank_Questionnaire.md`    | `Requirements_Elicitation/Bank_Prototype_Walkthrough.md`    | Required NEFT fields (Beneficiary Name, 9–18 digit Account Number, 11-character IFSC), transaction reference tracking, and failure-retry handling |

---

## 8. Functional Requirements (FR-01 to FR-11)

_This SRS documents 11 functional requirements to cover the case study's 10 functional requirements; FR-09 and FR-11 are Should-Have enhancements prioritised under MoSCoW (§15)._

| FR ID           | Requirement Description                                | Priority (MoSCoW) | User Role                    | Expected Behaviour                                                                                                                                                                                                                                                                                                                                    | Acceptance Criteria                                                                                                                                                            |
| --------------- | ------------------------------------------------------ | ----------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **FR-01** | Role-Based Authentication & Access Control             | Must Have         | All Roles                    | Users log in with email/password and are redirected to their role-specific dashboard (`student`, `staff`, `trustee`, `admin`). Unauthorized routes are blocked.                                                                                                                                                                               | Valid login succeeds and creates `USER_LOGIN` audit entry; student accessing `/admin/dashboard` receives access denial redirect.                                           |
| **FR-02** | Online Scholarship Application Submission & Validation | Must Have         | Student                      | Student fills personal, academic, income, marks, bank account, IFSC, category, and declaration fields, then saves as Draft or Submits.                                                                                                                                                                                                                | Missing declaration or invalid email/phone/IFSC/account/income/marks shows validation errors; valid submission generates unique code `SL-2026-XXXX` and confirmation screen. |
| **FR-03** | Supporting Document Upload & Resubmission              | Must Have         | Student                      | Student uploads PDF/PNG/JPG files for 6 required types (`Aadhaar Card`, `Income Certificate`, `College ID`, `Previous Academic Marksheet`, `Bank Passbook`, `Bonafide Certificate`).                                                                                                                                                      | Allowed file formats save to server and appear as `Pending`; disallowed formats (e.g., `.exe`) are rejected with error message.                                            |
| **FR-04** | Document Verification & Resubmission Request           | Must Have         | Verification Staff           | Staff views uploaded files and marks each document `Approved`, `Rejected`, or `Resubmission Required` with remarks.                                                                                                                                                                                                                             | Rejecting/requesting resubmission requires non-empty remarks and notifies student; approving all 6 transitions application to `Verified`.                                    |
| **FR-05** | Configurable Eligibility Checking                      | Must Have         | Staff, Admin                 | System evaluates `family_income <= max_family_income`, `academic_marks >= min_marks_percentage`, and all 6 documents verified. Admin configures thresholds (demo defaults clearly labelled: maximum family income ₹2,50,000 and minimum marks 75.0%, set by the Trust Admin before use because the case study specifies no official thresholds). | Displays `Eligible`, `Not Eligible`, or `Pending Verification` with exact numerical reason; Admin rule edits re-evaluate matching applications.                          |
| **FR-06** | Trustee Review & Approval Workflow                     | Must Have         | Trustee                      | Trustees inspect verified applications, student metrics, eligibility result, and document summary, then record `Approved` or `Rejected` with remarks.                                                                                                                                                                                             | Decision requires remarks (and rejection reason if rejected), updates application status, notifies student, and writes audit entry.                                            |
| **FR-07** | Elderly-Friendly Printable Trustee Summary             | Must Have         | Trustee, Staff, Admin        | System renders a high-contrast black-and-white printable sheet with large fonts (`17px–26px`) showing student, income, marks, verification, eligibility, grant amount, and decision box.                                                                                                                                                           | Opens clean print layout with working Print / Save as PDF triggers and zero distracting color chrome when printed.                                                             |
| **FR-08** | Simulated Bank Transfer & Retry Disbursement           | Must Have         | Admin                        | Admin views approved applications, executes a simulated demo transfer (`Success` or `Simulate Failure` for QA), inspects receipt, and retries failed transfers.                                                                                                                                                                                   | Success generates `DEMO-NEFT-YYYYMMDD-XXXXXX` and marks application `Disbursed`; failure generates `DEMO-FAIL-...` and keeps `Payment Pending` for retry.              |
| **FR-09** | Admin Operations Dashboard                             | Should Have       | Admin                        | Displays total, approved, rejected, pending applications, docs awaiting verification, total disbursed, pending transfers, and college-wise charts.                                                                                                                                                                                                    | All 7 KPI counts and Chart.js visualizations accurately reflect current SQLite records.                                                                                        |
| **FR-10** | Immutable Audit Trail                                  | Must Have         | Admin (View), All (Auto-log) | System appends timestamped audit entries for logins, submissions, uploads, verifications, rule changes, trustee decisions, and transfers.                                                                                                                                                                                                             | Admin can search/filter logs by keyword and role; no user has UI or API access to edit or delete audit rows.                                                                   |
| **FR-11** | Reports & Analytics with CSV Export                    | Should Have       | Admin, Trustee               | Generates 7 printable reports (Application Summary, Eligibility, Verification, Trustee Approval, Disbursement, Pending Applications, Audit) with CSV download.                                                                                                                                                                                        | Selecting any report renders tabular rows and `Download CSV` returns HTTP 200 `text/csv` attachment.                                                                       |

---

## 9. Non-Functional Requirements (Measurable Targets)

| NFR ID           | Category                               | Measurable Requirement & Target                                                                                                                                                                                                                                                                                        |
| ---------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **NFR-01** | **Security**                     | 100% of user passwords must be stored as salted cryptographic hashes (`PBKDF2-SHA256`), and 100% of protected routes must enforce server-side session and role verification before returning data.                                                                                                                   |
| **NFR-02** | **Auditability**                 | 100% of state-changing operations (login, submit, upload, verify, rule update, trustee decision, bank transfer) must write an append-only `audit_logs` record containing `user_id`, `user_role`, `action`, `entity_id`, and `created_at` (to 1-second resolution), with 0 update/delete endpoints exposed. |
| **NFR-03** | **Accuracy**                     | Eligibility boundary evaluation (`income <= max_income`, `marks >= min_marks`) and rupee/percentage calculations must achieve 100% deterministic accuracy across all Boundary Value and Decision Table test cases (`0` rounding/off-by-one defects).                                                             |
| **NFR-04** | **Performance**                  | For up to 3,000 annual applications in SQLite, 95% of page loads and search queries must respond in under **1.5 seconds** locally, and CSV report exports must complete in under **3.0 seconds**.                                                                                                          |
| **NFR-05** | **Availability**                 | During active application and disbursement windows, the portal must target **99.5% uptime** (maximum ~3.6 hours planned maintenance/downtime per month).                                                                                                                                                         |
| **NFR-06** | **Usability**                    | Elderly-friendly printable trustee summaries must use a minimum **17px** body font size, >= **7:1** black-on-white contrast ratio, and require **<= 2 clicks** from the Trustee Dashboard to print or save as PDF.                                                                                   |
| **NFR-07** | **Reliability & Recoverability** | All database mutations must execute inside atomic SQLite transactions (`PRAGMA foreign_keys = ON`) with **0 orphaned child records**, and daily database backups must guarantee RPO <= 24 hours.                                                                                                               |

---

## 10. System Constraints

1. **Schedule Constraint:** Complete Release 1 within **15 weeks** before the next scholarship cycle opens.
2. **Budget Constraint:** Total budget capped at **₹8,00,000** for a **3-person** team at **₹65,000/person/month**.
3. **Banking Constraint:** No real banking API credentials are available in academic/Release-1 development; transfers must use a clearly labelled simulated demo adapter (`SimulatedBankGateway`).
4. **Technology Constraint:** Beginner-friendly stack (Python Flask, SQLite, HTML5, CSS3, JavaScript, Chart.js).

## 11. Assumptions and Dependencies

- Students have access to a modern web browser and PDF/image scans of their 6 required documents.
- Admin configures official trust income/marks thresholds before production launch (pre-seeded values are demonstration defaults only).
- 1 month equals **4.33 weeks** for budget-to-schedule conversion.
- Real banking integration (NEFT/PFMS) depends on external trust bank onboarding and is decoupled into the planned `bank_service` module (`SimulatedBankGateway`).

## 12. External Interface Requirements

- **User Interfaces:** Responsive HTML5/CSS3 web templates (`1440×900` desktop and mobile-friendly) plus `@media print` B&W summary layout.
- **Software Interfaces:** SQLite 3 database engine via Python `sqlite3`, Chart.js 4.x for Admin analytics, `SimulatedBankGateway` adapter interface for future banking REST APIs.
- **Hardware Interfaces:** Standard student/staff PC or smartphone browser; standard laser/inkjet office printer for trustee meeting sheets.

## 13. Hardware and Software Requirements

- **Server / Dev Hardware:** Dual-core CPU, 4 GB RAM minimum, 500 MB free disk storage.
- **Client Hardware:** Any device with Chrome/Edge/Safari/Firefox browser and PDF reader.
- **Software Stack:** Python 3.9+, Flask 3.x, SQLite 3, HTML5, CSS3, Vanilla JS, Chart.js.

## 14. Database Requirements

Planned SQLite relational schema with foreign-key integrity enabled (`PRAGMA foreign_keys = ON`) across 8 normalized tables:
`users`, `eligibility_rules`, `scholarship_applications`, `documents`, `trustee_reviews`, `bank_transfers`, `audit_logs`, and `notifications`.

---

## 15. MoSCoW Prioritization

| Priority                         | Requirements / Features                                                                                                                                                                                                                                                     |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Must Have**              | FR-01 (Auth & RBAC), FR-02 (Online Application), FR-03 (Document Upload), FR-04 (Verification Workflow), FR-05 (Eligibility Rules & Check), FR-06 (Trustee Review), FR-07 (Printable Trustee Summary), FR-08 (Simulated Bank Transfer & Retry), FR-10 (Immutable Audit Log) |
| **Should Have**            | FR-09 (Admin KPI Dashboard & Charts), FR-11 (7 Printable Reports & CSV Export), In-app Notifications                                                                                                                                                                        |
| **Could Have**             | Batch PDF bundle download for trustee meetings, application draft auto-save                                                                                                                                                                                                 |
| **Won't Have (Release 1)** | Production bank NEFT/PFMS API integration, SMS/OTP gateway, native Android/iOS mobile app, AI OCR document parsing                                                                                                                                                          |

---

## 16. Requirements Traceability Matrix (RTM)

| Req ID          | Requirement Summary                      | Priority    | Related Module (planned)                               | Test Case ID(s)     | Verification Status |
| --------------- | ---------------------------------------- | ----------- | ------------------------------------------------------ | ------------------- | ------------------- |
| **FR-01** | Role-Based Login & Access Control        | Must Have   | planned `auth_routes.py`                             | TC-01, TC-02, TC-03 | Planned             |
| **FR-02** | Online Application & Validation          | Must Have   | planned `student_routes.py`, `validators.py`       | TC-04, TC-05, TC-06 | Planned             |
| **FR-03** | Document Upload & File Type Validation   | Must Have   | planned `student_routes.py`                          | TC-07, TC-08        | Planned             |
| **FR-04** | Staff Verification & Resubmission        | Must Have   | planned `staff_routes.py`                            | TC-09, TC-10        | Planned             |
| **FR-05** | Configurable Eligibility Engine (BVA/DT) | Must Have   | planned `eligibility_engine.py`, `admin_routes.py` | TC-11, TC-12, TC-13 | Planned             |
| **FR-06** | Trustee Review & Approval/Rejection      | Must Have   | planned `trustee_routes.py`                          | TC-14               | Planned             |
| **FR-07** | Elderly-Friendly Printable Summary       | Must Have   | planned `trustee_routes.py`                          | TC-15               | Planned             |
| **FR-08** | Simulated Bank Transfer & Failure Retry  | Must Have   | planned `bank_routes.py`, `bank_service.py`        | TC-16, TC-17        | Planned             |
| **FR-09** | Admin Dashboard & College Stats          | Should Have | planned `admin_routes.py`                            | TC-18               | Planned             |
| **FR-10** | Immutable Searchable Audit Trail         | Must Have   | planned `audit_service.py`, `admin_routes.py`      | TC-19               | Planned             |
| **FR-11** | Printable Reports & CSV Export           | Should Have | planned `admin_routes.py`                            | TC-20               | Planned             |
