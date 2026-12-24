# KYC Loan Portal — Multi-Step Loan Application & Onboarding

A responsive microfinance onboarding portal built with **React.js, Vite, Tailwind CSS, and Lucide React**. Applicants can complete a validated 4-step loan application, preview monthly EMIs, download acknowledgement receipts, and manage submitted applications stored locally in the browser.

## Live Demo

- **Deployed App:** [https://kyc-loan-onboarding.vercel.app](https://kyc-loan-onboarding.vercel.app)


## Features

- **Responsive Sidebar Navigation:** Multi-view portal layout with a collapsible mobile drawer (*Apply for Loan*, *Download Ack*, *Application History*, *EMI Calculator*, and *Help & Guidelines*).
- **4-Step Loan Onboarding Wizard:**
  1. **Personal Details** — Age verification (18+), 10-digit Indian mobile validation, email validation, and 6-digit PIN code checks.
  2. **KYC Verification** — 12-digit Aadhaar auto-formatting with mask/unmask toggle, PAN regex validation (`ABCDE1234F`), and sample ID document upload feedback.
  3. **Loan & Bank Details** — Loan category, interactive amount slider (`₹10,000`–`₹2,00,000`), tenure selection, live estimated EMI preview, Bank Account & IFSC validation, and optional co-applicant fields.
  4. **Review & Submit** — Read-only summary with section-level **Edit** jump-back controls, declaration checkbox, and auto-generated Application Reference ID (`APP-2026-XXXX`).
- **Auto-Save & Local Persistence:** Draft progress and submitted applications are automatically persisted in browser `localStorage`.
- **Download & Print Receipts:** Export individual acknowledgements as `.txt` files or print/save as PDF directly from the portal.
- **Application History & CSV Export:** View submitted applications with a live count badge in the sidebar, delete individual entries, clear all records, or export the full list to CSV.
- **Standalone EMI Calculator:** Interactive sliders for loan amount, interest rate, and tenure with a visual Principal vs. Interest breakdown bar.
- **Dark / Light Mode:** Persisted theme toggle in the sidebar.

## Screenshots

### 1. Personal Details & KYC Verification (Steps 1 & 2)

| Personal Details (Step 1) | KYC Verification (Step 2) |
| :---: | :---: |
| ![Personal Details Form](screenshots/apply-form.png) | ![KYC Verification Step](screenshots/kyc-step.png) |

The onboarding wizard guides applicants through Personal Details (with 18+ age verification, 10-digit mobile, and 6-digit PIN checks) and KYC Verification (12-digit Aadhaar auto-formatting with a mask/unmask toggle, PAN regex validation, and simulated ID proof upload). Drafts auto-save to `localStorage` as you type.

### 2. Loan, Bank & Co-Applicant Details (Step 3)

![Loan, Bank & Co-Applicant Details](screenshots/loan-bank.png)

Applicants select a loan category, adjust the requested amount (`₹10,000`–`₹2,00,000`) with an interactive slider, choose a repayment tenure, and enter their bank account number and IFSC code alongside optional co-applicant details. A live **Estimated Monthly EMI** preview updates automatically at 18% p.a.

### 3. Application History & CSV Export

![Application History & CSV Export](screenshots/history.png)

All submitted applications are persisted locally with a live count badge in the sidebar. Reviewers can inspect reference IDs, applicant details, categories, amounts, and tenures, delete individual records, clear all data, or export the entire table as a `.csv` file.

### 4. Standalone EMI Calculator & Dark Mode

| Standalone EMI Calculator | Dark Mode (Help & Guidelines) |
| :---: | :---: |
| ![Standalone EMI Calculator](screenshots/emi-calculator.png) | ![Dark Mode Help & Guidelines](screenshots/dark-mode.png) |

The standalone EMI Calculator features interactive sliders for loan amount, interest rate, and tenure with a visual Principal vs. Interest breakdown bar. The portal also supports a persistent Dark / Light Mode toggle, showcased here on the Help & Eligibility Guidelines view.

## Tech Stack

- **Frontend:** React.js (Hooks, State Management), Vite
- **Styling:** Tailwind CSS (with Dark Mode support)
- **Icons:** Lucide React
- **Storage:** Browser `localStorage`
- **Deployment:** GitHub & Vercel

## Run Locally

```bash
git clone https://github.com/kumarbidari/kyc-loan-onboarding.git
cd kyc-loan-onboarding
npm install
npm run dev
```

## Project Structure

```text
kyc-loan-onboarding/
├── screenshots/
│   ├── apply-form.png
│   ├── kyc-step.png
│   ├── loan-bank.png
│   ├── history.png
│   ├── emi-calculator.png
│   └── dark-mode.png
├── src/
│   ├── components/
│   │   ├── AckView.jsx
│   │   ├── EmiCalculatorView.jsx
│   │   ├── HelpView.jsx
│   │   ├── HistoryView.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StepKYC.jsx
│   │   ├── StepLoan.jsx
│   │   ├── Stepper.jsx
│   │   ├── StepPersonal.jsx
│   │   ├── StepReview.jsx
│   │   └── SuccessScreen.jsx
│   ├── utils/
│   │   └── validation.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Demo Notice

This is a frontend portfolio project using simulated KYC entry. All data stays locally in your browser's `localStorage`—do not enter real Aadhaar, PAN, or bank account numbers.
