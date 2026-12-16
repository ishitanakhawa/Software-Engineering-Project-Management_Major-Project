# Business Requirements Document (BRD)

## ScholarLink – Scholarship Application and Disbursement Portal for a Trust

**Case Study:** No. 113 — Software Engineering & Project Management
**Prepared By:** Ishita Nakhawa (Roll No: 150096725213), B.Tech CSE 2025–29, Semester III
**Status:** Design and planning package — compiled from the IEEE 830 SRS (`documentation/SRS/ScholarLink_SRS.md`) and Project Plan. No new facts are introduced; detailed technical requirements remain in the SRS.

---

## 1. Business Background and Problem Statement

The charitable trust awards approximately **3,000 scholarships per year**. The current process is fully manual:

- Students mail paper application forms and photocopied certificates by post.
- Verification staff sort, track, and verify documents without centralized visibility.
- Trustees review large paper bundles during scheduled physical board meetings.
- Approved scholarships are paid by physical cheque, causing postal and bank-clearing delays.
- Students wait **up to 5 months** to receive funds, and audit records are scattered across paper registers and spreadsheets.

## 2. Business Objectives

1. Reduce end-to-end **application-to-disbursement cycle time from up to 5 months to under 6 weeks** (operational cycle-time target — distinct from the 15-week project delivery deadline).
2. Digitize the full lifecycle: online application, document upload, staff verification, configurable eligibility checking, trustee review, and disbursement.
3. Give trustees an **elderly-friendly, large-font, black-and-white printable summary** for board meetings.
4. Establish an **immutable audit trail** and printable/CSV reports for transparency and compliance.
5. Keep bank integration loosely coupled so external banking delays cannot block delivery.

## 3. Stakeholders and User Classes

| Stakeholder                          | Business Need                                                                                  |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- |
| **Students**                         | Apply online, upload documents, track status, receive funds faster.                            |
| **Verification Staff**               | A single queue to verify 6 documents per application with remarks and resubmission requests.   |
| **Trustees (elderly board members)** | Readable printable summaries and simple approve/reject decisions.                              |
| **Trust Admin / Operations**         | Configurable eligibility rules, disbursement management, KPI dashboard, audit search, reports. |
| **Bank / Finance Liaison**           | Clean transaction records (reference IDs, failure retry) for disbursement reconciliation.      |
| **Development Team (3 members)**     | Deliver Release 1 within 15 weeks on ₹8,00,000.                                                |

## 4. Business Scope (Release 1)

**In scope:** role-based authentication; online scholarship application with validation; upload/resubmission of 6 document types; staff verification workflow; admin-configurable eligibility rules; trustee review with printable summary; simulated bank transfer module with retry; immutable audit log; admin dashboard and 7 printable/CSV reports.

**Out of scope (Release 1):** production NEFT/PFMS bank API, SMS/WhatsApp gateway, native mobile apps, AI/OCR document parsing. (Full impact analysis in `documentation/Project_Planning/Project_Plan.md` §1.)

## 5. Business Constraints

- **Schedule:** Release 1 must be complete within **15 weeks** before the next application cycle opens.
- **Budget:** Total budget capped at **₹8,00,000** for a **3-person** team at **₹65,000/person/month**.
- **Banking:** Production banking credentials are not assumed for Release 1; transfers must use a clearly labelled simulated demo adapter.
- **Technology (planned stack):** Python Flask, SQLite, HTML5/CSS3, JavaScript, Chart.js.

## 6. Success Criteria (Business Level)

- Planned portal available before the next cycle opens (≤ 15 weeks).
- Application-to-disbursement target of **under 6 weeks** achievable through the digital workflow and parallel bank simulation. See the labelled assumptions and arithmetic in `documentation/Estimation/PERT_and_Budget_Estimation.md` §3 (Cycle-Time Estimate).
- 100% of critical actions captured in an auditable, non-editable log.
- All Must-Have functional requirements (FR-01 to FR-08, FR-10) covered by planned modules; **all 20 designed test cases must pass at acceptance testing**.
- Budget remains within ₹8,00,000 with contingency reserve (₹1,24,480–₹1,61,859 depending on schedule outcome).

## 7. Assumptions

- Students have browser access and PDF/image scans of the 6 required documents.
- The trust admin configures official income/marks thresholds before production launch (pre-seeded values are demonstration defaults).
- 1 month = 4.33 weeks for budget-to-schedule conversion.
- Real bank integration depends on external trust bank onboarding and is deferred to a Release-2 adapter in the planned bank module.

---

_Traceability: Every business requirement above maps to the SRS (sections 1–16), the Project Plan scope table, and the Requirements Traceability Matrix (RTM) in `ScholarLink_SRS.md` §16._
