import { useState } from 'react';
import { Eye, EyeOff, UploadCloud, FileCheck2 } from 'lucide-react';
import { formatAadhaar, maskAadhaar } from '../utils/validation';

export default function StepKYC({ data, errors, onChange }) {
  const [showAadhaar, setShowAadhaar] = useState(true);

  const inputClass = (field) =>
    `w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition ${
      errors[field]
        ? 'border-red-500 bg-red-50 dark:bg-red-950/30 focus:ring-2 focus:ring-red-200'
        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-900 dark:text-slate-100 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-950'
    }`;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onChange('idFileName', file.name);
    onChange('idFileSize', `${(file.size / 1024).toFixed(1)} KB`);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">KYC Verification</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Simulated KYC entry for demo purposes. Do not enter real sensitive documents.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Aadhaar Number *
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="XXXX XXXX XXXX"
              value={showAadhaar ? data.aadhaar : maskAadhaar(data.aadhaar)}
              onChange={(e) => {
                setShowAadhaar(true);
                onChange('aadhaar', formatAadhaar(e.target.value));
              }}
              className={`${inputClass('aadhaar')} pr-10 tracking-wider`}
            />
            <button
              type="button"
              onClick={() => setShowAadhaar((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              aria-label="Toggle Aadhaar visibility"
            >
              {showAadhaar ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.aadhaar && <p className="mt-1 text-xs text-red-500">{errors.aadhaar}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            PAN Number *
          </label>
          <input
            type="text"
            maxLength={10}
            placeholder="ABCDE1234F"
            value={data.pan}
            onChange={(e) => onChange('pan', e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
            className={`${inputClass('pan')} uppercase tracking-wider`}
          />
          {errors.pan && <p className="mt-1 text-xs text-red-500">{errors.pan}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
          Upload Sample ID Proof (JPG, PNG, or PDF) *
        </label>
        <label
          className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 cursor-pointer transition ${
            errors.idFileName
              ? 'border-red-400 bg-red-50 dark:bg-red-950/20'
              : data.idFileName
              ? 'border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20'
              : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:border-emerald-500'
          }`}
        >
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          {data.idFileName ? (
            <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-400">
              <FileCheck2 className="w-6 h-6" />
              <div>
                <p className="text-sm font-medium">{data.idFileName}</p>
                <p className="text-xs opacity-80">{data.idFileSize} • Click to replace</p>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <UploadCloud className="w-8 h-8 mx-auto text-slate-400 mb-2" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Click to select a sample ID file
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Only file name &amp; size are stored locally
              </p>
            </div>
          )}
        </label>
        {errors.idFileName && <p className="mt-1 text-xs text-red-500">{errors.idFileName}</p>}
      </div>
    </div>
  );
}
