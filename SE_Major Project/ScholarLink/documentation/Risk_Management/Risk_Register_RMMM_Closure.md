# Risk Management, Issue Log & Project Closure Note
## ScholarLink – Scholarship Application and Disbursement Portal for a Trust

---

## 1. Risk Register (Ranked by Exposure)

**Scoring Scale:** Probability ($P$): `1` (Very Low) to `5` (Very High); Impact ($I$): `1` (Negligible) to `5` (Severe).  
**Formula:** $\text{Risk Exposure} = P \times I$ (Maximum = 25).

| Rank | Risk ID | Risk Title & Description | $P$ | $I$ | Exposure ($P \times I$) | Risk Owner | Response Strategy | Mitigation Plan | Current Status |
|---:|---|---|---:|---:|---:|---|---|---|---|
| 1 | **R1** | **Bank Integration Delays:** External bank API approvals/sandbox delays threaten the 15-week launch. | 4 | 5 | **20** | Dev 1 (Backend Lead) | **Mitigate / Isolate** | Decouple payment via `SimulatedBankGateway` in planned `bank_service` so core portal work can proceed independently. | Open - planned |
| 2 | **R2** | **Incorrect Eligibility Calculation:** Off-by-one boundary error or wrong income/marks comparison approves ineligible students or rejects eligible ones. | 4 | 4 | **16** | QA/Doc Lead (Member 3) | **Mitigate** | Admin-configurable `eligibility_rules` table will be implemented; coverage via designed BVA and Decision Table cases (TC-11 to TC-13). | Open - planned |
| 3 | **R3** | **Data Security Breach:** Unauthorized access to student Aadhaar, income, or bank account records. | 3 | 5 | **15** | Dev 1 (Backend Lead) | **Prevent / Mitigate** | PBKDF2-SHA256 password hashing, role-based access controls, student ownership checks, and immutable audit logging will be implemented. | Planned |
| 4 | **R4** | **Document Verification Delays:** High volume (~3,000 apps/cycle) overwhelms verification staff and stalls disbursement under 6 weeks. | 4 | 3 | **12** | Dev 2 (Workflow Lead) | **Mitigate** | Provide status filters (`Under Verification`, `Submitted`), per-document quick Approve/Resubmit actions, and Admin pending-doc KPIs. | Open - planned |
| 5 | **R5** | **Incorrect Bank Details:** Typos in student account numbers or IFSC codes cause failed disbursements. | 3 | 4 | **12** | Dev 1 (Backend Lead) | **Prevent / Mitigate** | Validate 9–18 digit account numbers and 11-char IFSC regex (`^[A-Z]{4}0[A-Z0-9]{6}$`) at submission + gateway pre-check & retry flow. | Planned |
| 6 | **R6** | **Data Loss:** Accidental deletion or corruption of SQLite database or uploaded documents. | 2 | 5 | **10** | Dev 1 & QA Lead | **Mitigate / Recover** | Enable `PRAGMA foreign_keys = ON`, atomic transactions, planned daily DB and uploads backups, and restrict destructive SQL. | Open - planned |
| 7 | **R7** | **Application Overload:** Peak-day surge near cycle deadline slows portal response. | 3 | 3 | **9** | Dev 2 (Workflow Lead) | **Mitigate** | Keep UI lightweight (vanilla CSS/JS, indexed queries, 10 MB upload cap) and monitor response times (<1.5s target). | Open - planned |
| 8 | **R8** | **Incomplete Student Applications:** Students submit forms missing declaration or required documents. | 3 | 3 | **9** | Dev 2 (Workflow Lead) | **Prevent** | Enforce client + server validation, mandatory declaration checkbox, and clear 6-document upload checklist status. | Planned |
| 9 | **R9** | **Trustee Availability:** Elderly trustees miss online review windows or struggle with complex digital UI. | 4 | 2 | **8** | Dev 2 & QA Lead | **Accept / Accommodate** | Provide elderly-friendly **Printable Trustee Summary** (large 17px–26px B&W layout + Save PDF) for offline meeting sign-off. | Planned |
| 10 | **R10** | **Budget Overrun:** Schedule delays push team payroll past ₹8,00,000. | 2 | 3 | **6** | QA/Doc Lead (Member 3) | **Monitor / Control** | Maintain strict Release-1 scope boundary, track weekly burn rate (`₹1,95,000/mo`), and preserve ₹1,24,480 contingency reserve. | Open - planned |

![ScholarLink – Risk Probability-Impact Matrix](09_risk_matrix.png)

---

## 2. RMMM Plan for Top Three Highest-Exposure Risks

### Risk 1 (`R1`, Exposure = 20): Bank Integration Delays
- **Owner:** Developer 1 (Backend & Bank Adapter Lead)
- **Risk Mitigation:** Separate `SimulatedBankGateway` (planned `bank_service` module) from verification, eligibility, and trustee modules through a clean method contract (`execute_transfer(application, amount, simulate_outcome)`).
- **Risk Monitoring:** Weekly milestone check at Weeks 5, 7, and 9 on external bank API readiness versus simulated adapter design coverage.
- **Risk Management (Contingency):** If production bank credentials are unavailable by Week 7, Release 1 ships with the clearly labelled simulated demo workflow + CSV disbursement export so trust finance staff can process NEFT batches without missing the 15-week cycle.

### Risk 2 (`R2`, Exposure = 16): Incorrect Eligibility Calculation
- **Owner:** QA & Documentation Lead (Member 3)
- **Risk Mitigation:** Centralize all threshold comparisons in one function (`evaluate_eligibility` in planned `eligibility_engine.py`), avoid hardcoded cutoffs in UI templates, and cover every boundary (`limit - 1`, `limit`, `limit + 1`) with designed BVA cases.
- **Risk Monitoring:** Re-run designed BVA and Decision Table cases (TC-11 to TC-13) on every change touching the planned eligibility or admin-rules modules.
- **Risk Management (Contingency):** If a rule threshold changes mid-cycle, Admin updates eligibility rules, which re-evaluate matching applications and record an audit entry (`ELIGIBILITY_RULE_UPDATED`).

### Risk 3 (`R3`, Exposure = 15): Data Security Breach
- **Owner:** Developer 1 (Backend Lead)
- **Risk Mitigation:** Hash all passwords with `pbkdf2:sha256`, enforce role checks on every non-public route, restrict file downloads to authorized roles/owners, and forbid audit log edits/deletions. These controls will be implemented in the planned auth and audit modules.
- **Risk Monitoring:** Review `audit_logs` regularly for failed/anomalous access patterns and run RBAC negative tests (student attempting `/admin/dashboard`, TC-03).
- **Risk Management (Contingency):** Rotate session secret (`SCHOLARLINK_SECRET`), invalidate active sessions, inspect `audit_logs` to scope impacted records, and restore clean state if tampering is suspected.

---

## 3. Separate Issue Log

No actual issues recorded because the project is at the planning and design stage; the log is maintained during execution.

| Issue ID | Date Observed | Module / Area | Description of Actual Issue | Severity | Resolution Taken | Status |
|---|---|---|---|---|---|---|
| — | — | — | No issues logged at the planning and design stage. | — | — | — |

---

## 4. Project Closure Note (planned template)

### Planned closure fields (to be completed at handover)

| Field | Planned content at closure |
| --- | --- |
| Project name | ScholarLink Release 1 |
| Schedule envelope | 15-week cycle |
| Budget envelope | ₹8,00,000 |
| Scope check | Online applications; 6-document upload & verification; configurable eligibility; trustee review with elderly-friendly printable summaries; loosely coupled simulated bank disbursements; immutable audit logs; 7 printable/CSV reports |
| Sign-off | To be completed after execution and acceptance testing |

This template is not a claim that Release 1 has been delivered.

### Lessons Learned from Planning and Design

1. **Loose coupling isolates the top risk:** Placing `SimulatedBankGateway` in its own planned module keeps bank-API delay (R1, exposure 20) from blocking verification, trustee, and eligibility design.
2. **The sequential PERT estimate leaves only 0.83 weeks of buffer:** Sequential TE sum is 14.17 weeks against a 15-week window (`15.00 − 14.17 = 0.83`). Parallelizing Module D with B and C (critical path 10.67 weeks) is required for schedule confidence.
3. **Elderly accessibility needs dedicated print design:** Standard dashboard layouts are not assumed to print well; a separate 17px–26px high-contrast black-and-white print summary is a first-class design item for elderly trustees.

### Known Design Limitations

- Release 1 designs bank transfers as **simulated demonstration mode** (`SimulatedBankGateway`) without a production NEFT/PFMS banking API.
- Eligibility thresholds are specified as **demonstration defaults** until an authorized trust administrator configures official values.
- Local SQLite is specified for academic/pilot scale (~3,000 annual applications); a later PostgreSQL migration remains a design option for higher concurrency.
- Defect density and DRE cannot be computed from product data until execution; formulas and a hypothetical worked example are in the Test Plan.
