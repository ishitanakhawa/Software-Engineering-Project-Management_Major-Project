
# ScholarLink – Design and Planning Package

**Academic Case Study:** No. 113 – Software Engineering & Project Management
**Author:** Ishita Nakhawa
**Roll Number:** 150096725213
**Course:** B.Tech CSE 2025–29, Semester III

## Project Overview

This repository contains the **design, documentation, and planning package** for ScholarLink. It describes the proposed Scholarship Application and Disbursement Portal for a charitable trust.

**Important:** This is a documents-and-diagrams submission. It does not contain an implemented frontend, backend, or executable test suite. The modules, workflows, and technical architecture described in the documents represent the planned system design.

**ScholarLink (Planned):** A web-based portal for scholarship application submission, document verification, trustee review, and simulated bank disbursement.

The proposed system aims to replace manual postal forms, physical trustee document bundles, and cheque disbursements with a digital workflow.

### Project Objectives

- Support a trust that awards approximately **3,000 scholarships annually**.
- Reduce the application-to-disbursement turnaround time to **under 6 weeks**.
- Complete the planned project within a **15-week development cycle**.
- Work within the estimated project budget of **₹8,00,000**.

### Planned Technology Stack

- **Backend:** Python Flask
- **Database:** SQLite
- **Frontend:** HTML5, CSS3, JavaScript
- **Charts:** Chart.js

These technologies represent the proposed design choices and are not implemented components in this repository.

---

## Document Map

| Package                                 | Repository Location                         | Contents                                                                                                                                                                                                                              |
| --------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Business Requirements (BRD)**   | `documentation/BRD/`                      | Business problem, objectives, stakeholders, scope, constraints, and success criteria. PDF: `BRD - ScholarLink.pdf`                                                                                                                  |
| **Software Requirements (SRS)**   | `documentation/SRS/`                      | IEEE 830-style SRS, functional and non-functional requirements, MoSCoW prioritization, and Requirements Traceability Matrix (RTM). PDF: `SOFTWARE REQUIREMENTS SPECIFICATION (SRS) - ScholarLink .pdf`                              |
| **Requirements Elicitation Plan** | `documentation/Requirements_Elicitation/` | Prepared questionnaires and prototype walkthrough guides for Student, Staff, Trustee, and Bank Liaison. Consultations are planned and have not yet been conducted.                                                                    |
| **UML & System Design**           | `documentation/UML/`                      | Use Case, Class, Sequence, Dedicated Bank Transfer Sequence, Activity, and State Diagrams, along with Cohesion and Coupling explanations. Includes `ScholarLink_UML_Package.md`, PNG diagrams (`01_`–`06_`), and related PDFs. |
| **Project Planning**              | `documentation/Project_Planning/`         | Project scope, WBS, network diagram, critical path, Gantt chart, and resource plan. Includes `06_wbs_diagram.png`, `07_network_diagram.png`, and `08_gantt_chart.png`.                                                          |
| **PERT & Budget Estimation**      | `documentation/Estimation/`               | PERT expected-time calculations, schedule buffer, budget feasibility, and application-to-disbursement cycle-time estimate.                                                                                                            |
| **Test Plan (Designed Cases)**    | `documentation/Testing/`                  | Boundary Value Analysis (BVA), Equivalence Partitioning (EP), Decision Table Testing, and 20 designed test cases (TC-01 to TC-20). All test case statuses are **Planned**.                                                      |
| **Risk Management**               | `documentation/Risk_Management/`          | Risk register, RMMM plan for major risks, issue-log template, planned project closure note, and `09_risk_matrix.png`.                                                                                                               |

---

## Planned Module Structure

The documentation refers to the following planned modules. These modules are included as part of the system design and are not implemented in this repository.

| Module                               | Planned Components                                          | Responsibility                                                      |
| ------------------------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------- |
| Authentication and Role-Based Access | `auth_routes`                                             | Login, registration, and role-based access control.                 |
| Student Application and Documents    | `student_routes`, `validators`                          | Application submission, document uploads, and input validation.     |
| Staff Verification                   | `staff_routes`                                            | Document inspection, approval, rejection, and resubmission.         |
| Eligibility Management               | `eligibility_engine`, `eligibility_rules`               | Eligibility evaluation and configurable scholarship rules.          |
| Trustee Review                       | `trustee_routes`                                          | Application review, decisions, and printable summaries.             |
| Bank Transfer                        | `bank_service`, `SimulatedBankGateway`, `bank_routes` | Simulated bank transfers and retry handling.                        |
| Audit and Notifications              | `audit_service`                                           | Append-only audit logging and student notifications.                |
| Administration                       | `admin_routes`                                            | Dashboard analytics, eligibility configuration, and report exports. |

---

## Project Status

- **Documentation:** Prepared.
- **Requirements:** Documented in the BRD and SRS.
- **UML Diagrams:** Prepared.
- **Project Planning:** Prepared.
- **Test Cases:** Designed; execution is pending.
- **Requirements Elicitation:** Instruments prepared; stakeholder consultations are pending.
- **Frontend and Backend:** Not implemented in this repository.
- **Test Execution:** Not included in this submission.

## Important Note

All eligibility thresholds, workflows, system modules, technical components, and performance targets described in this repository belong to the planned ScholarLink design. They should not be interpreted as verified operational results or completed implementation features.
