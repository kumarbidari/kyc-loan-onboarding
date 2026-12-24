import { CheckCircle2, RotateCcw, Printer, Download, History } from 'lucide-react';
import { calculateEMI, maskAadhaar } from '../utils/validation';

export default function SuccessScreen({ record, onReset, onViewHistory }) {
  const emi = calculateEMI(Number(record.loanAmount), 18, Number(record.tenureMonths));

  const handleDownloadTxt = () => {
    const content = [
      'MICROFINANCE LOAN APPLICATION RECEIPT',
      '=====================================',
      `Reference ID   : ${record.appId}`,
      `Submitted At   : ${record.submittedAt}`,
      `Applicant Name : ${record.fullName}`,
      `Mobile         : ${record.mobile}`,
      `Email          : ${record.email}`,
      `Location       : ${record.city} - ${record.pinCode}`,
      `Aadhaar (mask) : ${maskAadhaar(record.aadhaar)}`,
      `PAN            : ${record.pan}`,
      `Loan Category  : ${record.loanCategory}`,
      `Loan Amount    : Rs. ${Number(record.loanAmount).toLocaleString('en-IN')}`,
      `Tenure         : ${record.tenureMonths} months`,
      `Estimated EMI  : Rs. ${emi.toLocaleString('en-IN')} / month`,
      `IFSC           : ${record.ifsc}`,
      record.coApplicantName ? `Co-Applicant   : ${record.coApplicantName}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${record.appId}_Receipt.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="text-center py-6 space-y-5">
      <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center">
        <CheckCircle2 className="w-9 h-9 text-emerald-600 dark:text-emerald-400" />
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Application Submitted!</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Thank you, <span className="font-medium text-slate-800 dark:text-slate-200">{record.fullName}</span>.
          Your loan application for{' '}
          <span className="font-medium text-slate-800 dark:text-slate-200">
            ₹{Number(record.loanAmount).toLocaleString('en-IN')}
          </span>{' '}
          has been recorded.
        </p>
      </div>

      <div className="inline-block rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-6 py-3">
        <p className="text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-medium">
          Application Reference ID
        </p>
        <p className="text-xl font-bold text-emerald-900 dark:text-emerald-200 tracking-wide mt-0.5">
          {record.appId}
        </p>
        <p className="text-xs text-emerald-700/80 dark:text-emerald-400/80 mt-1">
          Est. EMI: ₹{emi.toLocaleString('en-IN')} / mo • {record.tenureMonths} months
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 no-print">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
        >
          <Printer className="w-4 h-4" />
          Print / Save PDF
        </button>

        <button
          type="button"
          onClick={handleDownloadTxt}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
        >
          <Download className="w-4 h-4" />
          Download Receipt
        </button>

        <button
          type="button"
          onClick={onViewHistory}
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 dark:border-emerald-700 px-4 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition"
        >
          <History className="w-4 h-4" />
          View History
        </button>
      </div>

      <div className="pt-2 no-print">
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800 dark:hover:bg-emerald-700 transition"
        >
          <RotateCcw className="w-4 h-4" />
          Start New Application
        </button>
      </div>
    </div>
  );
}
