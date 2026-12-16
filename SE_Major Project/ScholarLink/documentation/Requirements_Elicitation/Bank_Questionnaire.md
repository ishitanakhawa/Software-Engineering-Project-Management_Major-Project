# Bank Liaison Questionnaire (prepared instrument)

**Project:** ScholarLink  
**Stakeholder:** Bank / finance liaison  
**Status:** Prepared for planned consultation. No responses have been collected.

1. Which beneficiary fields are mandatory for NEFT (name, account number, IFSC, amount)?
2. Confirm account number length (design assumes 9–18 digits) and IFSC format (11 characters).
3. What transaction reference format should appear on receipts?
4. If a transfer fails, who retries, and after how many days?
5. Must the portal wait for a production bank API in Release 1, or is a labelled simulation plus CSV export acceptable?
6. Which failure reasons should be stored for reconciliation?
7. Should students see the demo reference IDs (`DEMO-NEFT-…` / `DEMO-FAIL-…`)?
8. What export columns does finance need for batch NEFT?
9. Are there compliance constraints on storing Aadhaar next to bank details?
10. What is a realistic bank-side turnaround including one retry (design assumption: 3 days)?
