import { CheckCircle2, Info } from 'lucide-react';

export default function HelpView() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Help &amp; Eligibility Guidelines
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Quick reference for completing your microfinance loan onboarding.
        </p>
      </div>

      <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
        <p className="text-sm text-emerald-900 dark:text-emerald-200">
          This is a frontend portfolio demo. All form drafts and submitted applications are stored
          exclusively in your browser&apos;s <code className="font-semibold">localStorage</code>—do
          not enter real Aadhaar, PAN, or bank account numbers.
        </p>
      </div>

      <div className="space-y-2.5">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
          Eligibility &amp; Validation Rules
        </h3>
        {[
          'Applicant must be at least 18 years old.',
          'Valid 10-digit Indian mobile number and 6-digit PIN code.',
          '12-digit Aadhaar format and 10-character PAN (e.g., ABCDE1234F).',
          'Loan amount between ₹10,000 and ₹2,00,000 with tenure from 6 to 36 months.',
          'Valid bank account number (9–18 digits) and IFSC code (e.g., SBIN0001234).',
        ].map((item) => (
          <div key={item} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
