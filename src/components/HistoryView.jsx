import { ArrowLeft, Download, Trash2 } from 'lucide-react';
import { calculateEMI, maskAadhaar } from '../utils/validation';

export default function HistoryView({ applications, onBack, onDelete, onClearAll }) {
  const handleExportCSV = () => {
    const headers = [
      'App ID',
      'Submitted At',
      'Applicant Name',
      'Mobile',
      'Email',
      'City',
      'Aadhaar (Masked)',
      'PAN',
      'Category',
      'Amount',
      'Tenure (Months)',
      'Est. EMI',
      'IFSC',
    ];
    const rows = applications.map((a) => [
      a.appId,
      `"${a.submittedAt}"`,
      `"${a.fullName}"`,
      a.mobile,
      a.email,
      `"${a.city}"`,
      maskAadhaar(a.aadhaar),
      a.pan,
      `"${a.loanCategory}"`,
      a.loanAmount,
      a.tenureMonths,
      calculateEMI(Number(a.loanAmount), 18, Number(a.tenureMonths)),
      a.ifsc,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'submitted_loan_applications.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Submitted Applications ({applications.length})
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Stored locally in your browser&apos;s localStorage.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {applications.length > 0 && (
            <>
              <button
                type="button"
                onClick={handleExportCSV}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 dark:border-red-900 px-3 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition"
              >
                Clear All
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 dark:hover:bg-emerald-700 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Form
          </button>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="text-center py-12 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm">
          No applications submitted yet. Complete the 4-step form to see them here.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs uppercase">
              <tr>
                <th className="px-4 py-3">Ref ID</th>
                <th className="px-4 py-3">Applicant</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Tenure</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {applications.map((app) => (
                <tr key={app.appId} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="px-4 py-3 font-medium text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                    {app.appId}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900 dark:text-white">{app.fullName}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{app.mobile} • {app.city}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {app.loanCategory}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                    ₹{Number(app.loanAmount).toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {app.tenureMonths} mo
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(app.appId)}
                      className="text-slate-400 hover:text-red-600 transition"
                      aria-label={`Delete ${app.appId}`}
                    >
                      <Trash2 className="w-4 h-4 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
