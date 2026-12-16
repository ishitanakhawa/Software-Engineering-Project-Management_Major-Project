# ScholarLink – UML Diagrams and Software Design Package

**Project:** ScholarLink – Scholarship Application and Disbursement Portal for a Trust
**Case Study:** No. 113
**Design Consistency:** All actors, classes, methods, states, and workflows in this package map to the planned module structure and the IEEE 830 SRS.

---

## 1. Use Case Diagram

### Actors

1. **Student**: Registers/logs in, submits scholarship application, uploads 6 required documents, resubmits rejected documents, tracks application and disbursement status, views notifications.
2. **Verification Staff**: Logs in, views verification queue, inspects uploaded documents, approves/rejects/requests resubmission, triggers automated eligibility evaluation, forwards verified applications to Trustees.
3. **Trustee**: Logs in, reviews verified applications and eligibility results, opens elderly-friendly Printable Trustee Summary, approves or rejects applications with remarks.
4. **Admin**: Configures eligibility thresholds, manages simulated bank disbursements and retries failed transfers, views dashboard analytics, searches immutable audit logs, exports reports/CSV.

### PlantUML / Mermaid Specification

```plantuml
@startuml
left to right direction
actor Student
actor "Verification Staff" as Staff
actor Trustee
actor Admin

rectangle "ScholarLink Portal" {
  usecase "Login / Authenticate" as UC1
  usecase "Register" as UCREG
  usecase "Submit Scholarship Application" as UC2
  usecase "Upload / Resubmit Documents" as UC3
  usecase "Track Status & Notifications" as UC4
  usecase "Verify Documents & Remarks" as UC5
  usecase "Forward Verified Application to Trustee" as UCFWD
  usecase "Evaluate Eligibility Rules" as UC6
  usecase "Review Verified Applications" as UC7
  usecase "Generate Printable Trustee Summary" as UC8
  usecase "Approve / Reject Scholarship" as UC9
  usecase "Execute / Retry Simulated Bank Transfer" as UC10
  usecase "Configure Eligibility Rules" as UC11
  usecase "View Audit Logs & Export Reports" as UC12
}

Student --> UC1
Student --> UCREG
Student --> UC2
Student --> UC3
Student --> UC4
UC2 ..> UC6 : <<include>>

Staff --> UC1
Staff --> UC5
Staff --> UCFWD
UC5 ..> UC6 : <<include>>

Trustee --> UC1
Trustee --> UC7
Trustee --> UC8
Trustee --> UC9

Admin --> UC1
Admin --> UC10
Admin --> UC11
Admin --> UC12
@enduml
```

![ScholarLink – Use Case Diagram](01_use_case_diagram.png)

---

## 2. Class Diagram

### Key Classes & Mapping to the SQLite Tables

- `User` — `users` table; `role` specializes a user as `Student`, `VerificationStaff`, `Trustee`, or `Admin`.
- `ScholarshipApplication` — `scholarship_applications` table.
- `Document` — `documents` table; staff verification fields and the `verified_by` foreign key are stored here.
- `TrusteeReview` — `trustee_reviews` table.
- `EligibilityRule` — `eligibility_rules` table.
- `EligibilityEngine` — evaluates applications against eligibility rules.
- `SimulatedBankGateway` — creates and retries simulated `BankTransfer` records.
- `BankTransfer` — `bank_transfers` table.
- `AuditLog` — append-only `audit_logs` table.
- `Notification` — `notifications` table.

The diagram reflects the implemented foreign keys and role responsibilities. Document verification is represented on `Document`, rather than as a separate database entity.

```mermaid
classDiagram
    class User {
        +int id
        +string full_name
        +string email
        +string password_hash
        +string role
        +string phone
        +string college_or_dept
        +string created_at
        +login()
        +logout()
    }

    class Student {
        +submitApplication()
        +uploadDocument()
        +resubmitDocument()
        +trackStatus()
    }

    class VerificationStaff {
        +inspectDocument()
        +approveDocument()
        +rejectDocument()
        +requestResubmission()
        +forwardToTrustee()
    }

    class Trustee {
        +reviewApplication()
        +printSummary()
        +recordDecision()
    }

    class Admin {
        +configureRules()
        +initiateTransfer()
        +retryTransfer()
        +viewAuditLogs()
        +exportReports()
    }

    class ScholarshipApplication {
        +int id
        +string application_code
        +int student_id
        +string student_name
        +float family_income
        +float academic_marks
        +string bank_account_number
        +string ifsc_code
        +string category
        +string status
        +string eligibility_status
        +validateFields()
        +evaluateEligibility()
        +updateStatus()
    }

    class Document {
        +int id
        +int application_id
        +string doc_type
        +string file_name
        +string file_path
        +string verification_status
        +string remarks
        +int verified_by
        +string verified_at
        +uploadFile()
        +updateVerification()
    }

    class TrusteeReview {
        +int id
        +int application_id
        +int trustee_id
        +string decision
        +string remarks
        +string rejection_reason
        +string reviewed_at
        +submitDecision()
    }

    class EligibilityRule {
        +int id
        +string category
        +float max_family_income
        +float min_marks_percentage
        +float scholarship_amount
        +bool is_demo_rule
        +updateRule()
    }

    class EligibilityEngine {
        +evaluateEligibility(application, rule, documents)
    }

    class SimulatedBankGateway {
        +executeTransfer(application, amount, outcome)
        +validatePayload()
    }

    class BankTransfer {
        +int id
        +int application_id
        +string beneficiary_name
        +string account_number
        +string ifsc_code
        +float amount
        +string status
        +string transaction_ref
        +bool is_simulated
        +int initiated_by
        +executeTransfer()
        +retryTransfer()
    }

    class AuditLog {
        +int id
        +int user_id
        +string user_name
        +string user_role
        +string action
        +string entity_type
        +string entity_id
        +string details
        +string created_at
        +appendAuditRecord()
    }

    class Notification {
        +int id
        +int user_id
        +string title
        +string message
        +bool is_read
        +string created_at
        +markRead()
    }

    User <|-- Student
    User <|-- VerificationStaff
    User <|-- Trustee
    User <|-- Admin

    ScholarshipApplication "0..*" --> "1" Student : submitted by
    ScholarshipApplication "1" o-- "0..6" Document : contains
    Document "0..*" --> "0..1" VerificationStaff : verified by

    ScholarshipApplication "1" --> "0..*" TrusteeReview : reviewed in
    TrusteeReview "0..*" --> "1" Trustee : decided by

    ScholarshipApplication "0..*" --> "1" EligibilityEngine : evaluated by
    EligibilityEngine ..> Document : checks
    EligibilityEngine ..> EligibilityRule : reads
    Admin "1" --> "0..*" EligibilityRule : manages

    ScholarshipApplication "1" --> "0..*" BankTransfer : paid via
    BankTransfer "0..*" --> "1" Admin : initiated by
    SimulatedBankGateway ..> BankTransfer : creates

    User "1" --> "0..*" AuditLog : produces
    User "1" --> "0..*" Notification : receives
```

---

![ScholarLink – UML Class Diagram](02_class_diagram.png)

---

## 3. Sequence Diagram — Apply for a Scholarship and Receive a Transfer

_Simplified view — the detailed 15-step workflow is described in §3A for the bank transfer portion._

```mermaid
sequenceDiagram
    actor S as Student
    participant P as ScholarLink Portal
    participant E as EligibilityEngine
    actor V as Verification Staff
    actor T as Trustee
    participant B as SimulatedBankGateway

    S->>P: 1. Login (email, password)
    P-->>S: Authenticated Student Dashboard
    S->>P: 2. Submit Scholarship Application
    P->>E: Preliminary threshold check (status only)
    E-->>P: Preliminary Eligibility Status
    S->>P: 3. Upload 6 Required Documents

    V->>P: 4. Verify Documents (Approve / Reject)
    alt Document Rejected -> Resubmission Required
        P-->>S: Notify Resubmission + Remarks
        S->>P: Re-upload Document (loop)
    else All 6 Documents Approved
        P->>E: 5. Final eligibility evaluation (after 6 docs approved)
        E-->>P: Eligible / Not Eligible Result
    end

    T->>P: 6. Review Application & Printable Summary
    T->>P: 7. Approve Scholarship (+ Remarks)
    P->>B: 8. Execute Bank Transfer (amount, A/C, IFSC)
    B-->>P: 9. Confirmation (DEMO-NEFT-XXXX)
    P-->>S: 10. Notify Student (Disbursed)

    alt Trustee Rejects Application
        T->>P: Reject + Reason
        P-->>S: Notify Rejection
    else Simulated Bank Transfer Failed
        B-->>P: Failure (DEMO-FAIL-XXXX)
        P-->>S: Notify Pending Retry (stays Payment Pending)
    end
```

![Sequence Diagram – Apply for a Scholarship and Receive a Bank Transfer](03_sequence_diagram.png)

---

## 3A. Sequence Diagram — Bank Transfer & Disbursement Workflow (Dedicated)

The diagram above shows the complete application lifecycle including disbursement. The dedicated diagram below isolates **only** the bank transfer sequence, matching the planned Bank Transfer module, `SimulatedBankGateway.executeTransfer`, and the planned audit/notification module:

1. **Prior context:** the Trustee has already approved the application (`status = 'Approved'`), which is the precondition enforced by the Bank Transfer Module.
2. The **Admin** submits `POST /bank/transfer/<id>` with a `simulate_outcome` (`success`/`fail`) for QA.
3. The **Bank Transfer Module** loads the application and its category's `eligibility_rules` row to resolve the scholarship amount (default ₹50,000), then sets `status = 'Payment Pending'` _before_ calling the gateway.
4. **SimulatedBankGateway** validates beneficiary payload (9–18 digit account number, 11-character IFSC, positive amount) and returns either `{Completed, DEMO-NEFT-YYYYMMDD-XXXXXX}` or `{Failed, DEMO-FAIL-YYYYMMDD-XXXXXX, reason}`.
5. The module persists the attempt in `bank_transfers`, then branches:
   - **`[alt: Completed]`** → application becomes `Disbursed`, `BANK_TRANSFER_COMPLETED` is appended to the immutable audit log, a notification is created for the student, and the Admin is redirected to the transaction receipt.
   - **`[else: Failed]`** → `BANK_TRANSFER_FAILED` is audited, the student is notified that the transfer is pending retry, the application **stays `Payment Pending`**, and the Admin may retry — matching the state diagram's `Payment Pending` self-loop.

```plantuml
@startuml
actor Trustee
actor Admin
participant "Bank Transfer Module" as M
participant "SimulatedBankGateway" as G
participant "SQLite Database" as DB
participant "Audit & Notification" as A
actor Student

Trustee -> M : 0. Prior: Approve app (status=Approved)
Admin -> M : 1. POST /bank/transfer/<id> (simulate_outcome)
M -> DB : 2. SELECT application + eligibility rule (amount)
DB --> M : App row + amount (default ₹50,000)
M -> DB : 3. UPDATE status='Payment Pending'
DB --> M : Status updated
M -> G : 4. execute_transfer(app, amount, outcome)
G -> G : 5. Validate A/C (9-18 digits), IFSC (11 chars), amount>0
alt valid payload
  G --> M : {Completed, DEMO-NEFT-YYYYMMDD-XXXXXX}
else invalid / simulate fail
  G --> M : {Failed, DEMO-FAIL-..., reason}
end
M -> DB : 6. INSERT INTO bank_transfers (ref, amount, status)
DB --> M : Transaction row saved
alt Completed
  M -> DB : 7a. UPDATE status='Disbursed'
  DB --> M : Status = Disbursed
  M -> A : 8a. log_audit(BANK_TRANSFER_COMPLETED)
  M -> A : 9a. create_notification -> Student
  A --> Student : In-app notification
  M --> Admin : 10a. Receipt (Completed)
else Failed
  M -> A : 8b. log_audit(BANK_TRANSFER_FAILED)
  M -> A : 9b. create_notification -> Student (Pending Retry)
  A --> Student : In-app notification
  M --> Admin : 10b. Receipt (Failed); stays Payment Pending
end
@enduml
```

![Sequence Diagram – Bank Transfer & Disbursement Workflow (Dedicated)](06_bank_transfer_sequence_diagram.png)

---

## 4. Activity Diagram

Covers the complete flow from Student Registration/Login -> Fill Application -> Upload 6 Documents -> Verification Staff Check -> Decision (`All 6 Docs Approved?` -> Reject/Request Resubmission loops back to student re-upload) -> `Final eligibility evaluation (after all 6 docs approved)` -> Trustee Review (with optional Printable Summary) -> Decision (`Trustee Approved?` -> Rejection is recorded and joins the final node) -> `Execute Simulated Bank Transfer` -> Decision (`Transfer successful?`) -> Yes: `Mark Disbursed, Log Audit & Notify Student` -> final node; No: `Status stays Payment Pending & Notify Student (Retry)` -> loops back to `Execute Simulated Bank Transfer` for Admin retry.

![ScholarLink – End-to-End Activity Diagram](04_activity_diagram.png)

---

## 5. State Diagram — Scholarship Application Lifecycle

Valid states planned for `scholarship_applications.status` (matching the state diagram):

- `Draft` -> `Submitted` (when student submits)
- `Submitted` -> `Under Verification` (when documents are uploaded/opened for review)
- `Under Verification` -> `Documents Rejected` or `Resubmission Required` (when staff rejects a document)
- `Documents Rejected` -> `Under Verification` via `reupload()` (student re-uploads the rejected document)
- `Resubmission Required` -> `Submitted` (student edits and resubmits) or -> `Under Verification` (student re-uploads directly)
- `Under Verification` -> `Verified` (when all 6 required documents are Approved)
- `Verified` -> `Under Trustee Review` (forwarded by staff or opened for review)
- `Verified` -> `Approved` or `Rejected` (direct trustee decision without the intermediate state)
- `Under Trustee Review` -> `Approved` or `Rejected` (trustee decision)
- `Approved` -> `Payment Pending` (bank transfer initiated)
- `Payment Pending` -> `Disbursed` (transfer succeeded); self-loop `transfer failed / retry` keeps `Payment Pending` (if transfer failed, allowing Admin retry)
- `Disbursed` and `Rejected` are final (terminal) states

![ScholarLink – Scholarship Application State Diagram](05_state_diagram.png)

---

## 6. Cohesion and Coupling Explanation

### What is Cohesion?

**Cohesion** measures how strongly the responsibilities inside a single module belong together. High cohesion means every function in a module focuses on one well-defined task, making the module easy to understand, test, and maintain.

### What is Coupling?

**Coupling** measures how strongly one module depends on the internal details of another module. Low (loose) coupling means modules interact only through simple, well-defined interfaces or database states, so changing one module does not break others.

### How ScholarLink Keeps Modules Highly Cohesive

Each planned module would have a single, clear responsibility:

- `eligibility_engine.py` would contain only threshold comparison and document-completeness rules (`evaluate_eligibility`).
- `validators.py` would contain only input-format validation (`validate_application_form`, `allowed_file`).
- `bank_service.py` would contain only the bank transfer adapter (`SimulatedBankGateway`).
- `audit_service.py` would handle only append-only audit logging and notifications.
- Route blueprints (`student_routes.py`, `staff_routes.py`, `trustee_routes.py`, `bank_routes.py`, `admin_routes.py`) would each encapsulate one stakeholder's workflow.

### How Verification Workflow and Bank Transfers Are Kept Loosely Coupled

In ScholarLink, `staff_routes` would not import `bank_service` or `bank_routes`. Instead:

1. Verification Staff would only update `documents.verification_status` and move `scholarship_applications.status` up to `Verified` / `Under Trustee Review`.
2. Trustee Review (`trustee_routes`) would independently evaluate verified applications and set `status = 'Approved'`.
3. `bank_routes` would query only applications with `status IN ('Approved', 'Payment Pending')` and delegate payment execution to `SimulatedBankGateway.execute_transfer(...)` inside `bank_service`.

### Why This Design Is Suitable for ScholarLink

Because Case Study No. 113 identifies **bank integration delays** as a key risk and requires that real banking APIs (e.g., NEFT/PFMS) must not block core portal development, loose coupling would allow the trust to exercise applications, document verification, and elderly-trustee printable summaries using `SimulatedBankGateway`, and swap in a bank API adapter later by modifying only `bank_service.py` without touching verification, eligibility, or trustee code.
