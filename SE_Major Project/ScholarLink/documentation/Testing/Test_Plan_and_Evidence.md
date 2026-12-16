# Software Test Plan, Test Cases & Quality Assurance Design

## ScholarLink – Scholarship Application and Disbursement Portal for a Trust

This document specifies **designed** test cases for acceptance testing. There are **20 designed test cases (TC-01 to TC-20)**. Status values are **Planned**. Real outcomes are to be recorded in the test log during execution.

---

## 1. Boundary Value Analysis (BVA)

*Disclaimer: Case Study No. 113 does not fix official trust thresholds. The designs below use the **demonstration rule** configured for the `Merit-cum-Means` category (`Max Family Income = ₹2,50,000`, `Min Academic Marks = 75.0%`) with all 6 required documents approved in the design scenario.*

### 1.1 Family Annual Income BVA (Configured Demo Limit: ₹2,50,000)

| BVA Case ID    | Boundary Condition             | Test Input (Income) | Marks (Fixed Valid) | Expected Result    | Status    |
| -------------- | ------------------------------ | ------------------: | ------------------: | ------------------ | --------- |
| **BVA-INC-01** | Just below limit (`Limit - 1`) |          ₹2,49,999 |               80.0% | **Eligible**       | Planned   |
| **BVA-INC-02** | Exactly at limit (`Limit`)     |          ₹2,50,000 |               80.0% | **Eligible**       | Planned   |
| **BVA-INC-03** | Just above limit (`Limit + 1`) |          ₹2,50,001 |               80.0% | **Not Eligible**   | Planned   |

### 1.2 Academic Marks / Percentage BVA (Configured Demo Minimum: 75.0%)

| BVA Case ID    | Boundary Condition            | Income (Fixed Valid) | Test Input (Marks) | Expected Result    | Status    |
| -------------- | ----------------------------- | -------------------: | -----------------: | ------------------ | --------- |
| **BVA-MRK-01** | Minimum minus one (`Min - 1`) |           ₹2,00,000 |              74.0% | **Not Eligible**   | Planned   |
| **BVA-MRK-02** | Exactly at minimum (`Min`)    |           ₹2,00,000 |              75.0% | **Eligible**       | Planned   |
| **BVA-MRK-03** | Minimum plus one (`Min + 1`)  |           ₹2,00,000 |              76.0% | **Eligible**       | Planned   |

---

## 2. Equivalence Partitioning (EP)

| Input Field                    | Valid Equivalence Class(es)                            | Invalid Equivalence Class(es)                                   | Representative Test Inputs                                  | Expected Result                                             |
| ------------------------------ | ------------------------------------------------------ | --------------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| **Family Annual Income** | `0 <= income <= 10,00,00,000` (numeric)              | Negative (`< 0`), non-numeric text, `> 10,00,00,000`, blank | Valid: `200000`; Invalid: `-500`, `"abc"`               | Valid accepted; Invalid shows validation error              |
| **Academic Marks (%)**   | `0.0 <= marks <= 100.0` (numeric)                    | `< 0`, `> 100`, non-numeric text                            | Valid: `82.5`; Invalid: `-4`, `105`                     | Valid accepted; Invalid shows `0 to 100` error            |
| **Bank Account Number**  | `9–18` numeric digits (`^\d{9,18}$`)              | `< 9` digits, `> 18` digits, contains letters/symbols       | Valid: `123456789012`; Invalid: `12345`, `1234ABCD90`   | Valid accepted; Invalid rejected with digit-length error    |
| **IFSC Code**            | 11 chars `^[A-Z]{4}0[A-Z0-9]{6}$`                    | Length != 11, 5th char != `0`, special chars                  | Valid: `SBIN0001234`; Invalid: `INVALID`, `SBIN1001234` | Valid auto-uppercased & accepted; Invalid rejected          |
| **Email Address**        | Standard `user@domain.tld` format                    | Missing `@`, missing TLD, spaces, blank                       | Valid: `valid@college.edu`; Invalid: `bad-email`          | Valid accepted; Invalid rejected                            |
| **Uploaded Documents**   | `.pdf`, `.png`, `.jpg`, `.jpeg` (`<= 10 MB`) | `.exe`, `.zip`, `.txt`, empty file                        | Valid: `Aadhaar Card.pdf`; Invalid: `script.exe`          | Valid saved; Invalid rejected (`Unsupported file format`) |

---

## 3. Decision Table Testing (Scholarship Eligibility)

**Conditions:**

- $C_1$: Family Annual Income $\le$ Configured Limit (`₹2,50,000` demo)
- $C_2$: Academic Marks $\ge$ Configured Minimum (`75.0%` demo)
- $C_3$: All 6 Required Documents Approved (`Approved`)

| Condition / Action                          | Rule 1      | Rule 2      | Rule 3      | Rule 4      | Rule 5      | Rule 6      | Rule 7      | Rule 8      |
| ------------------------------------------- | ----------- | ----------- | ----------- | ----------- | ----------- | ----------- | ----------- | ----------- |
| **$C_1$: Income $\le$ Limit**     | **T** | **T** | **T** | **T** | **F** | **F** | **F** | **F** |
| **$C_2$: Marks $\ge$ Minimum**    | **T** | **T** | **F** | **F** | **T** | **T** | **F** | **F** |
| **$C_3$: All 6 Docs Approved**      | **T** | **F** | **T** | **F** | **T** | **F** | **T** | **F** |
| **Outcome: `Eligible`**             | **X** |             |             |             |             |             |             |             |
| **Outcome: `Pending Verification`** |             | **X** |             |             |             |             |             |             |
| **Outcome: `Not Eligible`**         |             |             | **X** | **X** | **X** | **X** | **X** | **X** |

*Design note: Rules 1–8 are the planned decision-table coverage. Rules 4 and 6 share the short-circuit branch in which failed income/marks reasons are evaluated before document completeness. Execution results are recorded in the test log when acceptance testing is performed.*

---

## 4. Designed Test Case Documentation (TC-01 to TC-20)

There are **20 designed test cases**. Status is **Planned**. Expected results below are design oracles for acceptance testing, not outcomes of a run.

| TC ID         | Module        | Test Scenario                                   | Preconditions                                           | Test Input                                                                                  | Expected Result                                          | Status    |
| ------------- | ------------- | ----------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------- | --------- |
| **TC-01**     | Auth          | Valid login across roles                        | Seeded user accounts exist                              | `student1@scholarlink.org` / `Student@123`                                              | Redirect to Student Dashboard & audit log `USER_LOGIN` | Planned   |
| **TC-02**     | Auth          | Invalid password login                          | User exists in DB                                       | `student1@scholarlink.org` / `WrongPass`                                                | Flash error `"Invalid email or password"`              | Planned   |
| **TC-03**     | Auth (RBAC)   | Student attempts Admin route                    | Logged in as Student                                    | `GET /admin/dashboard`                                                                    | Blocked with `"Access denied"` & redirected            | Planned   |
| **TC-04**     | Application   | Valid scholarship submission                    | Logged in as Student                                    | Valid student, income `190000`, marks `86.0`, IFSC `HDFC0000512`, declaration checked | Code `SL-2026-XXXX` generated & confirmation shown     | Planned   |
| **TC-05**     | Application   | Invalid EP fields rejected                      | Validation helper called                                | Invalid email, account `12345`, IFSC `INVALID`, income `-500`, marks `105`          | >= 5 validation errors returned                          | Planned   |
| **TC-06**     | Application   | Missing declaration check                       | Application form open                                   | `declaration_accepted` unchecked on Submit                                                | Submission blocked with error                            | Planned   |
| **TC-07**     | Documents     | Valid PDF upload (6 docs)                       | Application exists                                      | Upload `.pdf` for each of 6 required doc types                                            | All 6 saved with `Pending` status                      | Planned   |
| **TC-08**     | Documents     | Invalid file format upload                      | Application exists                                      | `script.exe` uploaded for Aadhaar Card                                                    | Upload rejected (`Unsupported file format`)            | Planned   |
| **TC-09**     | Verification  | Staff approves all 6 documents                  | Logged in as Staff                                      | Click `Approve` on each of 6 docs with remarks                                            | All docs `Approved`, app moves to `Verified`         | Planned   |
| **TC-10**     | Verification  | Staff rejects/requests resubmit without remarks | Logged in as Staff                                      | Select `Resubmission Required` with blank remarks                                         | Blocked requiring non-empty remarks                      | Planned   |
| **TC-11**     | Eligibility   | Income BVA (`249999, 250000, 250001`)         | Demo limit `₹2,50,000`, marks `80%`, docs approved | `249999`, `250000`, `250001`                                                          | `Eligible`, `Eligible`, `Not Eligible`             | Planned   |
| **TC-12**     | Eligibility   | Marks BVA (`74.0, 75.0, 76.0`)                | Demo min `75.0%`, income `200000`, docs approved    | `74.0`, `75.0`, `76.0`                                                                | `Not Eligible`, `Eligible`, `Eligible`             | Planned   |
| **TC-13**     | Eligibility   | Decision Table (6 combos)                       | Rules & mock doc states                                 | `(T,T,T)`, `(T,T,F)`, `(T,F,T)`, `(F,T,T)`, `(F,F,T)`, `(F,F,F)`                | Matches Decision Table Rules 1–8                        | Planned   |
| **TC-14**     | Trustee       | Trustee approves application after verification | Logged in as Trustee; app `Verified`                  | Remarks entered + `Approve` clicked                                                       | Status becomes `Approved`, student notified            | Planned   |
| **TC-15**     | Trustee       | Elderly Printable Summary                       | Application exists                                      | Open printable trustee summary                                                            | High-contrast B&W large-font sheet rendered              | Planned   |
| **TC-16**     | Bank Transfer | Simulated failed transfer                       | Logged in as Admin; app `Approved`                    | Initiate transfer with simulate-failure outcome                                           | Generates `DEMO-FAIL-...`, keeps `Payment Pending`   | Planned   |
| **TC-17**     | Bank Transfer | Retry failed transfer -> Success                | App in `Payment Pending`                              | Retry transfer with simulate-success outcome                                              | Generates `DEMO-NEFT-...`, marks `Disbursed`         | Planned   |
| **TC-18**     | Admin         | Admin KPI & Chart.js dashboard                  | Logged in as Admin                                      | Open admin dashboard                                                                      | Displays 7 KPIs & college/status charts                  | Planned   |
| **TC-19**     | Audit Log     | Search immutable audit trail                    | Logged in as Admin                                      | Search audit log by application code                                                      | Matching audit entries returned; no edit control         | Planned   |
| **TC-20**     | Reports       | Disbursement CSV export                         | Logged in as Admin                                      | Download disbursement report as CSV                                                       | HTTP 200 `text/csv` containing demo transfer refs    | Planned   |

---

## 5. Defect Log Template, Defect Density & Defect Removal Efficiency (DRE)

### 5.1 Defect Log (to be maintained during execution)

No confirmed product defects are recorded at the planning and design stage. Rows are added when defects are found during execution.

| Defect ID | Description | Severity | Priority | Module | Status | Resolution |
| --------- | ----------- | -------- | -------- | ------ | ------ | ---------- |
| *(none yet)* | — | — | — | — | — | — |

### 5.2 Defect Density Formula

- **Formula:**
  $$
  \text{Defect Density} = \frac{\text{Total Confirmed Defects}}{\text{Software Size (KLOC)}}
  $$

### 5.3 Defect Removal Efficiency (DRE) Formula

- **Formula:**
  $$
  \text{DRE} = \left( \frac{\text{Defects Removed Before Release}}{\text{Defects Removed Before Release} + \text{Defects Found After Release}} \right) \times 100
  $$

Real values for both metrics come from the test log during execution (measured KLOC of the delivered system, defects found before release, defects found after release).

### 5.4 Illustrative Worked Example (hypothetical data, not project results)

The numbers in this subsection are **assumed for method demonstration only**. They are **not** measurements from ScholarLink.

- Assumed size: **4.0 KLOC**
- Assumed defects found before release: **3**
- Assumed defects found after release: **1**

**Defect density (illustrative):**

$$
\text{Defect Density} = \frac{3}{4.0\text{ KLOC}} = \mathbf{0.75\text{ defects / KLOC}}
$$

**DRE (illustrative):**

$$
\text{DRE} = \frac{3}{3 + 1} \times 100 = \mathbf{75.0\%}
$$
