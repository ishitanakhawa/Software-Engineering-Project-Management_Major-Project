# Project Planning and Management
## ScholarLink – Scholarship Application and Disbursement Portal for a Trust

---

## 1. Scope Management (Release 1 Boundary)

The trust needs a reliable working portal before the next application cycle opens in **15 weeks**, on a **₹8,00,000** budget with a **3-member** team. Release 1 prioritizes all essential workflow requirements while deferring high-complexity external integrations.

### In-Scope vs Out-of-Scope Table & Impact Analysis

| Item | Scope Status | Time Impact | Cost Impact | Quality Impact | Justification |
|---|---|---|---|---|---|
| Role-based Auth (Student, Staff, Trustee, Admin) | **In-Scope** | +0.5w | Within payroll | High security & accountability | Essential foundation for access separation |
| Online Scholarship Application & Validation | **In-Scope** | +3.17w (PERT A) | Within payroll | Eliminates postal errors & missing fields | Replaces paper mail-in forms |
| Document Upload & Verification Workflow | **In-Scope** | +3.33w (PERT B) | Within payroll | Reduces manual verification bottlenecks | Replaces manual physical file checking |
| Admin-Configurable Eligibility Engine | **In-Scope** | Included in A/B | Within payroll | 100% deterministic boundary accuracy | Prevents hardcoded threshold rework |
| Trustee Review & Elderly Printable Summaries | **In-Scope** | +2.17w (PERT C) | Within payroll | High readability (`>=17px` B&W) for elderly trustees | Explicit Case Study 113 requirement |
| Simulated Bank Transfer Layer + Retry | **In-Scope** | +3.50w (PERT D) | ₹0 bank API fee | Clean modular adapter ready for future API | Isolates payment workflow without external delays |
| Immutable Audit Log & 7 Printable/CSV Reports | **In-Scope** | Included in C/D | Within payroll | Complete audit trail & transparency | Fixes disorganized audit records |
| Production Bank NEFT/PFMS API | **Out-of-Scope (R1)** | Saves 3–5w external approvals | Avoids gateway/compliance fees | Prevents blocking R1 on bank delays | Bank onboarding exceeds 15-week window; isolated adapter allows Release 2 drop-in |
| SMS / WhatsApp Gateway Integration | **Out-of-Scope (R1)** | Saves 1–1.5w | Saves DLT/SMS vendor costs | Relies on reliable in-app notifications | Non-critical when students track status online |
| Native Android / iOS Mobile App | **Out-of-Scope (R1)** | Saves 6–8w | Would exceed ₹8,00,000 budget | Focuses QA on single responsive web UI | Responsive HTML5/CSS3 works on mobile browsers |
| AI / OCR Automated Document Reading | **Out-of-Scope (R1)** | Saves 3–4w | Avoids GPU/API operational cost | Prevents false automated approvals | Human staff verification remains safer |

---

## 2. Work Breakdown Structure (WBS)

- **1.0 ScholarLink Portal Project**
  - **1.1 Initiation, Requirement Gathering & SRS**
    - 1.1.1 Stakeholder Questionnaires & Prototype Walkthrough Guides (Student, Staff, Trustee, Bank) — prepared instruments in `documentation/Requirements_Elicitation/` (8 documents; consultations not yet conducted)
    - 1.1.2 IEEE 830 SRS, Measurable NFRs, MoSCoW & RTM
    - 1.1.3 Release-1 Scope, WBS, PERT & Budget Plan
  - **1.2 UI & Database Design**
    - 1.2.1 Responsive HTML5/CSS3 Wireframes & Elderly Print Layout
    - 1.2.2 Normalized SQLite Schema (8 Tables)
    - 1.2.3 Consistent UML Package (Use Case, Class, Sequence, Activity, State)
  - **1.3 Core Application Development**
    - 1.3.1 Authentication, Role-Based Access & Student Dashboard (Module A)
    - 1.3.2 Application Form, Validation & Document Upload (Module A)
    - 1.3.3 Verification Staff Workflow & Eligibility Engine (Module B)
    - 1.3.4 Trustee Review Queue & Printable Summary Sheet (Module C)
  - **1.4 Bank Transfer Simulation & Admin Module**
    - 1.4.1 Loosely Coupled `SimulatedBankGateway` Adapter (Module D)
    - 1.4.2 Disbursement Queue, Failure Simulation & Retry (Module D)
    - 1.4.3 Admin KPIs, Configurable Rules, Audit Log & 7 Reports/CSV
  - **1.5 Testing, Documentation & Deployment**
    - 1.5.1 Boundary Value Analysis, Equivalence Partitioning & Decision Table Tests (Module E)
    - 1.5.2 End-to-End Integration Testing, Defect Log, Density & DRE (Module E)
    - 1.5.3 User Manuals, Final Academic Report (DOCX/PDF) & Local/Server Deployment

![ScholarLink – Work Breakdown Structure (WBS)](06_wbs_diagram.png)

---

## 3. Network Diagram, Dependencies & Critical Path

> **Important Distinction:** The Case Study specifies five PERT activities whose **sequential sum** is `14.17 weeks`. In the planned schedule, **loose coupling** allows `Bank Transfer Integration (D)` to run in **parallel** with `Verification Workflow (B)` and `Trustee Review Module (C)` once `Application Portal (A)` defines the database schema and bank fields. Both calculations are shown separately below.

### Dependency Assumptions
1. **A (Application Portal, TE = 3.17w):** Predecessor = None. Establishes Flask skeleton, SQLite schema, authentication, and student application/bank-detail fields.
2. **B (Verification Workflow, TE = 3.33w):** Predecessor = A. Requires submitted applications and uploaded documents from A.
3. **C (Trustee Review Module, TE = 2.17w):** Predecessor = B. Requires verified application states and eligibility evaluation from B.
4. **D (Bank Transfer Integration, TE = 3.50w):** Predecessor = A. Only requires application bank fields and an isolated `SimulatedBankGateway` interface; decoupled from Verification/Trustee internals so it executes **in parallel** with B and C.
5. **E (Testing, TE = 2.00w):** Predecessors = C, D. Full integration, BVA, and end-to-end UAT begin once all modules are integrated.

### CPM Forward & Backward Pass Table (Using PERT TE)

| Activity | Predecessors | Duration (TE) | ES | EF | LS | LF | Slack (LS − ES) | Critical? |
|---|---|---:|---:|---:|---:|---:|---:|---|
| **A: Application Portal** | — | 3.17 w | 0.00 | 3.17 | 0.00 | 3.17 | **0.00 w** | **Yes** |
| **B: Verification Workflow** | A | 3.33 w | 3.17 | 6.50 | 3.17 | 6.50 | **0.00 w** | **Yes** |
| **C: Trustee Review Module** | B | 2.17 w | 6.50 | 8.67 | 6.50 | 8.67 | **0.00 w** | **Yes** |
| **D: Bank Transfer Integration** | A | 3.50 w | 3.17 | 6.67 | 5.17 | 8.67 | **2.00 w** | No |
| **E: Testing** | C, D | 2.00 w | 8.67 | 10.67 | 8.67 | 10.67 | **0.00 w** | **Yes** |

- **Critical Path (Parallel Schedule):** **A → B → C → E**
- **Critical Path Duration:** $3.17 + 3.33 + 2.17 + 2.00 = \mathbf{10.67\text{ weeks}}$
- **Sequential PERT Sum (All 5 Activities End-to-End):** $3.17 + 3.33 + 2.17 + 3.50 + 2.00 = \mathbf{14.17\text{ weeks}}$

![ScholarLink – PERT/CPM Network Diagram & Critical Path](07_network_diagram.png)

---

## 4. Gantt Chart Schedule & Milestones (15-Week Cycle)

By scheduling Requirement Gathering/SRS (Weeks 0.0–1.5) and DB/UI Design (Weeks 1.0–2.5) upfront, starting PERT Module A at Week 2.0, running D in parallel with B+C, and concluding with Documentation & Deployment (Weeks 12.67–14.17), the entire project finishes cleanly before the **15-week deadline** with a **0.83-week final contingency buffer**.

| WBS Task / PERT Activity | Start (Wk) | End (Wk) | Duration (Wk) | Dependencies | Milestone | Lead / Owner |
|---|---:|---:|---:|---|---|---|
| 1. Req. Gathering & SRS | 0.00 | 1.50 | 1.50 | None | **M1:** SRS Signed Off (Wk 1.5) | Dev 1, Dev 2, QA/Doc |
| 2. DB & UI Design | 1.00 | 2.50 | 1.50 | Task 1 (overlap) | **M2:** Schema & UML Frozen (Wk 2.5) | Dev 1, Dev 2 |
| 3. A: Application Portal | 2.00 | 5.17 | 3.17 | Task 2 | **M3:** Portal Alpha planned (Wk 5.17) | Dev 1 (Lead), Dev 2 |
| 4. B: Verification Workflow | 5.17 | 8.50 | 3.33 | A | Verification planned (Wk 8.5) | Dev 2 (Lead), Dev 1 |
| 5. D: Bank Transfer Sim | 5.17 | 8.67 | 3.50 | A (Parallel) | **M4:** Bank Sim Ready (Wk 8.67) | Dev 1 (Lead) |
| 6. C: Trustee Review Module | 8.50 | 10.67 | 2.17 | B | Trustee Printable Ready (Wk 10.67) | Dev 2 (Lead) |
| 7. E: Testing & QA | 10.67 | 12.67 | 2.00 | C, D | **M5:** QA Sign-Off (Wk 12.67) | QA/Doc (Lead), Dev 1, 2 |
| 8. Docs, Deploy & Training | 12.67 | 14.17 | 1.50 | E | **M6:** Handover planned before Wk 15 | All 3 Members |

---

## 5. Three-Person Team Resource Allocation

No additional team members are assumed; workload is distributed strictly across the **3-person team**:

| Team Member | Primary Role | Allocated Modules & Responsibilities | Effort Split |
|---|---|---|---|
| **Member 1 (Full-Stack Developer 1)** | Backend Architecture, Auth, Student Portal & Bank Gateway | Flask app setup, SQLite schema, Auth/RBAC, Scholarship Application form & validation, `SimulatedBankGateway` & Disbursement UI | ~70% Dev, 15% Design, 15% Support |
| **Member 2 (Full-Stack Developer 2)** | Verification Workflow, Eligibility, Trustee & Admin Modules | Document Upload & Staff Verification routes, planned `eligibility_engine.py`, Trustee Review & Elderly Printable Summary, Admin Dashboard, Audit Log & Reports | ~70% Dev, 15% Design, 15% Support |
| **Member 3 (Analyst, QA & Documentation Lead)** | Requirements Engineering, UML, Testing & Project Management | Elicitation Questionnaires, IEEE 830 SRS, UML Diagrams, PERT/Budget/Gantt tracking, BVA/EP/Decision Table QA, designed test cases (TC-01 to TC-20), Defect Log template, Risk Register, Final Report | ~20% Analysis, 45% QA/Testing, 35% Documentation |

![ScholarLink – 15-Week Project Gantt Chart](08_gantt_chart.png)

**Gantt note:** Gantt end of Week 14.17 = 2.00 weeks of SRS and design before Module A + 10.67 weeks critical path (A->B->C->E) + 1.50 weeks documentation and deployment. This matches the sequential PERT sum of 14.17 weeks by coincidence, not because parallel execution was ignored. Sequential PERT still leaves only **0.83 weeks** of buffer against the 15-week window (`15.00 − 14.17`); the parallel critical path of 10.67 weeks is the schedule used on the Gantt for Modules A–E.

