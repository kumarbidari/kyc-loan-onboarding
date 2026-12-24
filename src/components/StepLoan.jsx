import { calculateEMI } from '../utils/validation';

const CATEGORIES = [
  'Micro-Enterprise',
  'Agriculture',
  'Education',
  'Home Improvement',
];

const TENURES = [6, 12, 18, 24, 36];

export default function StepLoan({ data, errors, onChange }) {
  const estimatedEMI = calculateEMI(Number(data.loanAmount) || 0, 18, Number(data.tenureMonths) || 12);

  const inputClass = (field) =>
    `w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition ${
      errors[field]
        ? 'border-red-500 bg-red-50 dark:bg-red-950/30 focus:ring-2 focus:ring-red-200'
        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-900 dark:text-slate-100 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-950'
    }`;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          Loan, Bank &amp; Co-Applicant Details
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Select your loan terms and disbursement bank account.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Loan Category *
          </label>
          <select
            value={data.loanCategory}
            onChange={(e) => onChange('loanCategory', e.target.value)}
            className={inputClass('loanCategory')}
          >
            <option value="">Select category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.loanCategory && <p className="mt-1 text-xs text-red-500">{errors.loanCategory}</p>}
        </div>

        <div className="sm:col-span-2">
          <div className="flex justify-between items-center mb-1">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Requested Amount *
            </label>
            <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              ₹{Number(data.loanAmount).toLocaleString('en-IN')}
            </span>
          </div>
          <input
            type="range"
            min={10000}
            max={200000}
            step={5000}
            value={data.loanAmount}
            onChange={(e) => onChange('loanAmount', Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
          <div className="flex justify-between text-xs text-slate-400 mt-1">
            <span>₹10,000</span>
            <span>₹2,00,000</span>
          </div>
          {errors.loanAmount && <p className="mt-1 text-xs text-red-500">{errors.loanAmount}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Repayment Tenure *
          </label>
          <select
            value={data.tenureMonths}
            onChange={(e) => onChange('tenureMonths', Number(e.target.value))}
            className={inputClass('tenureMonths')}
          >
            {TENURES.map((m) => (
              <option key={m} value={m}>{m} months</option>
            ))}
          </select>
          {errors.tenureMonths && <p className="mt-1 text-xs text-red-500">{errors.tenureMonths}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Monthly Income (₹) *
          </label>
          <input
            type="number"
            min={0}
            placeholder="e.g., 25000"
            value={data.monthlyIncome}
            onChange={(e) => onChange('monthlyIncome', e.target.value)}
            className={inputClass('monthlyIncome')}
          />
          {errors.monthlyIncome && <p className="mt-1 text-xs text-red-500">{errors.monthlyIncome}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Bank Account Number *
          </label>
          <input
            type="text"
            maxLength={18}
            placeholder="9 to 18 digits"
            value={data.bankAccount}
            onChange={(e) => onChange('bankAccount', e.target.value.replace(/\D/g, ''))}
            className={inputClass('bankAccount')}
          />
          {errors.bankAccount && <p className="mt-1 text-xs text-red-500">{errors.bankAccount}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            IFSC Code *
          </label>
          <input
            type="text"
            maxLength={11}
            placeholder="e.g., SBIN0001234"
            value={data.ifsc}
            onChange={(e) => onChange('ifsc', e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
            className={`${inputClass('ifsc')} uppercase tracking-wider`}
          />
          {errors.ifsc && <p className="mt-1 text-xs text-red-500">{errors.ifsc}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Co-Applicant Name (Optional)
          </label>
          <input
            type="text"
            placeholder="Spouse / parent / guarantor"
            value={data.coApplicantName}
            onChange={(e) => onChange('coApplicantName', e.target.value)}
            className={inputClass('coApplicantName')}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Co-Applicant Mobile (Optional)
          </label>
          <input
            type="tel"
            maxLength={10}
            placeholder="10-digit mobile number"
            value={data.coApplicantMobile}
            onChange={(e) => onChange('coApplicantMobile', e.target.value.replace(/\D/g, ''))}
            className={inputClass('coApplicantMobile')}
          />
          {errors.coApplicantMobile && (
            <p className="mt-1 text-xs text-red-500">{errors.coApplicantMobile}</p>
          )}
        </div>
      </div>

      <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
            Estimated Monthly EMI (18% p.a.)
          </p>
          <p className="text-xs text-emerald-600 dark:text-emerald-500 mt-0.5">
            Indicative calculation for {data.tenureMonths} months
          </p>
        </div>
        <p className="text-2xl font-bold text-emerald-800 dark:text-emerald-300">
          ₹{estimatedEMI.toLocaleString('en-IN')}
        </p>
      </div>
    </div>
  );
}
