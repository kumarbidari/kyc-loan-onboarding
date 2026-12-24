import { Download, Printer, FileText } from 'lucide-react';
import { calculateEMI, maskAadhaar } from '../utils/validation';

export default function AckView({ applications, onGoToApply }) {
  const downloadReceipt = (record) => {
    const emi = calculateEMI(Number(record.loanAmount), 18, Number(record.tenureMonths));
    const content = [
      'MICROFINANCE LOAN APPLICATION ACKNOWLEDGEMENT',
      '=============================================',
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
    a.download = `${record.appId}_Acknowledgement.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Download Acknowledgement
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Print or download your official demo acknowledgement receipt for any submitted application.
        </p>
      </div>

      {applications.length === 0 ? (
        <div className="text-center py-12 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
          <FileText className="w-8 h-8 mx-auto text-slate-400" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No submitted applications found yet.
          </p>
          <button
            type="button"
            onClick={onGoToApply}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition"
          >
            Apply for a Loan
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {applications.map((app) => {
            const emi = calculateEMI(Number(app.loanAmount), 18, Number(app.tenureMonths));
            return (
              <div
                key={app.appId}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 p-4"
              >
                <div>
                  <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                    {app.appId}
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {app.fullName} • {app.loanCategory}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    ₹{Number(app.loanAmount).toLocaleString('en-IN')} • {app.tenureMonths} mo • Est. EMI ₹{emi.toLocaleString('en-IN')} • {app.submittedAt}
                  </p>
                </div>

                <div className="flex items-center gap-2 no-print">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 transition"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadReceipt(app)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download .TXT
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
