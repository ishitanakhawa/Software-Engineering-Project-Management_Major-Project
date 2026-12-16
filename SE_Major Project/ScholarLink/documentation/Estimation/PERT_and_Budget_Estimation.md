# PERT & Budget Estimation Sheet

## ScholarLink – Scholarship Application and Disbursement Portal for a Trust

---

## 1. PERT Expected Time (TE) Estimation (Given Project Data)

All input estimates ($O$, $M$, $P$) are fixed by **Case Study No. 113** in **weeks**.

### Formulas Used

- **PERT Expected Time:**
  $$
  TE = \frac{O + 4M + P}{6}
  $$
- **Activity Standard Deviation ($\sigma$):**
  $$
  \sigma = \frac{P - O}{6}
  $$
- **Activity Variance ($\sigma^2$):**
  $$
  \sigma^2 = \left(\frac{P - O}{6}\right)^2
  $$

### Step-by-Step Activity Calculations

1. **Application Portal ($O = 2, M = 3, P = 5$):**

   - Numerator: $2 + 4(3) + 5 = 2 + 12 + 5 = 19$
   - $TE = \frac{19}{6} = 3.1667 \approx \mathbf{3.17\text{ weeks}}$
   - $\sigma = \frac{5 - 2}{6} = 0.50\text{ weeks}$, $\sigma^2 = 0.2500$
2. **Verification Workflow ($O = 2, M = 3, P = 6$):**

   - Numerator: $2 + 4(3) + 6 = 2 + 12 + 6 = 20$
   - $TE = \frac{20}{6} = 3.3333 \approx \mathbf{3.33\text{ weeks}}$
   - $\sigma = \frac{6 - 2}{6} = 0.67\text{ weeks}$, $\sigma^2 = 0.4444$
3. **Trustee Review Module ($O = 1, M = 2, P = 4$):**

   - Numerator: $1 + 4(2) + 4 = 1 + 8 + 4 = 13$
   - $TE = \frac{13}{6} = 2.1667 \approx \mathbf{2.17\text{ weeks}}$
   - $\sigma = \frac{4 - 1}{6} = 0.50\text{ weeks}$, $\sigma^2 = 0.2500$
4. **Bank Transfer Integration ($O = 2, M = 3, P = 7$):**

   - Numerator: $2 + 4(3) + 7 = 2 + 12 + 7 = 21$
   - $TE = \frac{21}{6} = \mathbf{3.50\text{ weeks}}$
   - $\sigma = \frac{7 - 2}{6} = 0.83\text{ weeks}$, $\sigma^2 = 0.6944$
5. **Testing ($O = 1, M = 2, P = 3$):**

   - Numerator: $1 + 4(2) + 3 = 1 + 8 + 3 = 12$
   - $TE = \frac{12}{6} = \mathbf{2.00\text{ weeks}}$
   - $\sigma = \frac{3 - 1}{6} = 0.33\text{ weeks}$, $\sigma^2 = 0.1111$

### Summary PERT Estimation Table

| Activity                     | Optimistic ($O$) | Most Likely ($M$) | Pessimistic ($P$) | Substitution $(O + 4M + P)/6$ | Expected Time ($TE$) | Std. Dev. ($\sigma$) | Variance ($\sigma^2$) |
| ---------------------------- | -----------------: | ------------------: | ------------------: | ------------------------------- | ---------------------: | ---------------------: | ----------------------: |
| Application Portal           |                  2 |                   3 |                   5 | $(2 + 12 + 5) / 6 = 19 / 6$   |   **3.17 weeks** |                 0.50 w |                  0.2500 |
| Verification Workflow        |                  2 |                   3 |                   6 | $(2 + 12 + 6) / 6 = 20 / 6$   |   **3.33 weeks** |                 0.67 w |                  0.4444 |
| Trustee Review Module        |                  1 |                   2 |                   4 | $(1 + 8 + 4) / 6 = 13 / 6$    |   **2.17 weeks** |                 0.50 w |                  0.2500 |
| Bank Transfer Integration    |                  2 |                   3 |                   7 | $(2 + 12 + 7) / 6 = 21 / 6$   |   **3.50 weeks** |                 0.83 w |                  0.6944 |
| Testing                      |                  1 |                   2 |                   3 | $(1 + 8 + 3) / 6 = 12 / 6$    |   **2.00 weeks** |                 0.33 w |                  0.1111 |
| **Total (Sequential)** |        **8** |        **13** |        **25** | **$85 / 6 = 14.1667$**  |  **14.17 weeks** |       **1.32 w** |        **1.7500** |

### Comparison with 15-Week Deadline, Buffer & Confidence Level

- **Total Sequential Duration:** **14.17 weeks**
- **Available Window:** **15.00 weeks**
- **Remaining Schedule Buffer (Sequential):** $15.00 - 14.17 = \mathbf{0.83\text{ weeks}}$ ($\approx 5.8\text{ days}$, only **5.53%** slack).
- **Uncertainty & Confidence Level:**
  - Sequential Path Variance: $\Sigma \sigma^2 = 0.2500 + 0.4444 + 0.2500 + 0.6944 + 0.1111 = 1.7500$
  - Sequential Path Standard Deviation: $\sigma_{\text{total}} = \sqrt{1.7500} \approx \mathbf{1.32\text{ weeks}}$
  - $Z$-score for 15-week target (sequential): $Z = \frac{15.00 - 14.17}{1.32} \approx +0.63$
  - Using standard normal distribution, $P(T \le 15.00) \approx \mathbf{73.6\%}$ under strictly sequential execution!
  - By contrast, parallelizing Bank Transfer Integration (D) with B & C (Critical Path = `10.67 weeks`, $\sigma_{\text{CP}} = \sqrt{0.25 + 0.4444 + 0.25 + 0.1111} = 1.03\text{ weeks}$) raises confidence of finishing before 15 weeks to **>99%**.

### Assumptions & Why This Result Is an Estimate, Not a Promise

1. **Sequential Estimation Assumptions:** Assumes zero overlap between the five modules, steady full-time availability of all 3 team members, and no scope creep during the 15-week cycle.
2. **Why Estimate != Promise:** PERT uses probabilistic 3-point inputs ($O, M, P$) weighted toward $M$. Unforeseen technical blockers (especially Bank Transfer Integration with $P = 7$ weeks, the highest variance at $0.6944$), late requirement clarifications from elderly trustees, or bug-fix rework can push actual duration toward $P$. Thus, $14.17\text{ weeks}$ is a statistical mean (50% confidence), not a guaranteed deadline commitment—which is why decoupling Bank Transfer into a parallel simulated adapter is essential.

---

## 2. Budget Estimation & Financial Feasibility (Given Data)

### Given Baseline Data

- **Total Available Budget:** **₹8,00,000** (₹8 lakh)
- **Team Size:** **3 people**
- **Monthly Salary per Person:** **₹65,000**
- **Time Conversion Assumption:** **4.33 weeks per month** ($52\text{ weeks} / 12\text{ months} \approx 4.333\text{ weeks/month}$)

### Step-by-Step Budget Calculations

1. **Monthly Team Cost (Monthly Burn Rate):**

   $$
   \text{Monthly Team Cost} = \text{Team Size} \times \text{Monthly Salary per Person} = 3 \times ₹65,000 = \mathbf{₹1,95,000\text{ per month}}
   $$
2. **Number of Months the Budget Can Support the Team (Budget Runway):**

   $$
   \text{Affordable Months} = \frac{\text{Total Budget}}{\text{Monthly Team Cost}} = \frac{₹8,00,000}{₹1,95,000} = \frac{160}{39} \approx \mathbf{4.10\text{ months}}
   $$

   *(In weeks: $4.1026 \times 4.33 \approx \mathbf{17.76\text{ weeks}}$ of payroll runway.)*
3. **Estimated Project Duration in Months (14.17 weeks):**

   $$
   \text{Estimated Duration (Months)} = \frac{14.17\text{ weeks}}{4.33\text{ weeks/month}} \approx \mathbf{3.27\text{ months}}\ (3.2725\text{ months})
   $$
4. **Estimated Team Cost for the 14.17-Week Project:**

   $$
   \text{Cost}_{14.17w} = \left(\frac{14.17}{4.33}\right) \times ₹1,95,000 = 3.2725 \times ₹1,95,000 \approx \mathbf{₹6,38,141}
   $$

   *(Using rounded 2-decimal months $3.27 \times ₹1,95,000 = \mathbf{₹6,37,650}$.)*
5. **Estimated Team Cost for the Complete 15-Week Window:**

   - Duration in months: $\frac{15.00}{4.33} = 3.4642 \approx \mathbf{3.46\text{ months}}$
   - Cost: $\left(\frac{15.00}{4.33}\right) \times ₹1,95,000 = 3.4642 \times ₹1,95,000 \approx \mathbf{₹6,75,520}$
     *(Using rounded 2-decimal months $3.46 \times ₹1,95,000 = \mathbf{₹6,74,700}$.)*
6. **Remaining Budget (Contingency Reserve):**

   - **After 14.17-week sequential estimate:** $₹8,00,000 - ₹6,38,141 = \mathbf{₹1,61,859}$ (**20.23%** reserve)
   - **After complete 15-week window:** $₹8,00,000 - ₹6,75,520 = \mathbf{₹1,24,480}$ (**15.56%** reserve)
7. **Budget Feasibility Conclusion:**
   The project is **financially feasible** under the stated salary and duration assumptions. The ₹8,00,000 budget would sustain the 3-person team for **4.10 months (~17.76 weeks)**, exceeding both the **3.27-month (14.17-week)** sequential PERT estimate and the **3.46-month (15-week)** deadline window. If all 15 weeks are fully utilized, **₹1,24,480** would remain available for non-payroll operational expenses (cloud hosting, SSL certificate, backup storage, or minor schedule extension).

---

## 3. Cycle-Time Estimate (target: application-to-disbursement under 6 weeks)

This section estimates **operational** turnaround for one scholarship application after the portal exists. It is **not** the 15-week project-delivery PERT schedule in §1.

**Assumptions (labelled as assumptions, not measured times):**

| Stage                                                | Assumption                        |         Days |
| ---------------------------------------------------- | --------------------------------- | -----------: |
| Student application + document upload                | assumed 3 days                    |            3 |
| Staff verification, including one resubmission round | assumed 10 days                   |           10 |
| Trustee review                                       | assumed 7 days                    |            7 |
| Bank transfer, including one retry                   | assumed 3 days                    |            3 |
| **Total**                                      | sum of the four stage assumptions | **23** |

**Arithmetic, step by step:**

1. Application + upload = **3** days (assumption).
2. Staff verification including one resubmission round = **10** days (assumption).
3. Trustee review = **7** days (assumption).
4. Bank transfer including one retry = **3** days (assumption).
5. Total = $3 + 10 + 7 + 3 = \mathbf{23}$ days.
6. In weeks: $23 / 7 \approx \mathbf{3.29}$ weeks, reported as **about 3.3 weeks**.
7. Comparison with the business target: **3.3 weeks < 6 weeks**.

This is an estimate based on the stated assumptions, not a promise.
