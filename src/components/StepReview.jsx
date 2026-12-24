import { Pencil } from 'lucide-react';
import { calculateEMI, maskAadhaar } from '../utils/validation';

function SummarySection({ title, onEdit, items }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <Pencil className="w-3.5 h-3.5" /> Edit
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-sm">
        {items.map(([label, value]) => (
          <div key={label}>
            <span className="text-slate-500 dark:text-slate-400">{label}: </span>
            <span className="font-medium text-slate-900 dark:text-slate-100">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function StepReview({ data, errors, onChange, onJumpToStep }) {
  const emi = calculateEMI(Number(data.loanAmount), 18, Number(data.tenureMonths));
  const maskedBank = data.bankAccount ? `••••${data.bankAccount.slice(-4)}` : '—';

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Review &amp; Submit</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Verify all details before submitting your application.
        </p>
      </div>

      <SummarySection
        title="Personal Details"
        onEdit={() => onJumpToStep(1)}
        items={[
          ['Full Name', data.fullName],
          ['Date of Birth', data.dob],
          ['Gender', data.gender],
          ['Mobile', data.mobile],
          ['Email', data.email],
          ['Location', `${data.city} - ${data.pinCode}`],
        ]}
      />

      <SummarySection
        title="KYC Verification"
        onEdit={() => onJumpToStep(2)}
        items={[
          ['Aadhaar', maskAadhaar(data.aadhaar)],
          ['PAN', data.pan],
          ['ID Document', data.idFileName],
        ]}
      />

      <SummarySection
        title="Loan & Bank Details"
        onEdit={() => onJumpToStep(3)}
        items={[
          ['Category', data.loanCategory],
          ['Amount', `₹${Number(data.loanAmount).toLocaleString('en-IN')}`],
          ['Tenure', `${data.tenureMonths} months`],
          ['Monthly Income', `₹${Number(data.monthlyIncome).toLocaleString('en-IN')}`],
          ['Estimated EMI', `₹${emi.toLocaleString('en-IN')} / mo`],
          ['Bank Account', `${maskedBank} (${data.ifsc})`],
          ...(data.coApplicantName ? [['Co-Applicant', `${data.coApplicantName}${data.coApplicantMobile ? ` (${data.coApplicantMobile})` : ''}`]] : []),
        ]}
      />

      <label className="flex items-start gap-2.5 pt-2 cursor-pointer">
        <input
          type="checkbox"
          checked={data.declared}
          onChange={(e) => onChange('declared', e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-emerald-600"
        />
        <span className="text-sm text-slate-700 dark:text-slate-300">
          I confirm that the above details are accurate for this demo loan application.
        </span>
      </label>
      {errors.declared && <p className="text-xs text-red-500">{errors.declared}</p>}
    </div>
  );
}
