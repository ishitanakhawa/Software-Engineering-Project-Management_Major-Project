# Bank Liaison Prototype Walkthrough Guide (prepared instrument)

**Project:** ScholarLink  
**Stakeholder:** Bank / finance liaison  
**Status:** Prepared for planned walkthrough. No walkthrough has been conducted and no observations exist.

Facilitator script for a future session:

1. Explain that Release 1 uses a planned `SimulatedBankGateway`, not a production NEFT/PFMS API.
2. Show the planned disbursement queue (Approved and Payment Pending).
3. Walk through success (`DEMO-NEFT-…`, status Disbursed) and failure (`DEMO-FAIL-…`, status stays Payment Pending) paths.
4. Show the retry path after a failed transfer.
5. Show the planned CSV disbursement export columns.
6. Confirm whether the CSV is sufficient for finance to originate NEFT outside the portal.
