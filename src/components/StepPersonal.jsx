export default function StepPersonal({ data, errors, onChange }) {
  const inputClass = (field) =>
    `w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition ${
      errors[field]
        ? 'border-red-500 bg-red-50 dark:bg-red-950/30 focus:ring-2 focus:ring-red-200'
        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-900 dark:text-slate-100 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-950'
    }`;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Personal Details</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Applicant must be 18+ years old with a valid Indian mobile number.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            placeholder="e.g., Ramesh Gowda"
            value={data.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
            className={inputClass('fullName')}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Date of Birth * (18+)
          </label>
          <input
            type="date"
            value={data.dob}
            onChange={(e) => onChange('dob', e.target.value)}
            className={inputClass('dob')}
          />
          {errors.dob && <p className="mt-1 text-xs text-red-500">{errors.dob}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Gender *
          </label>
          <select
            value={data.gender}
            onChange={(e) => onChange('gender', e.target.value)}
            className={inputClass('gender')}
          >
            <option value="">Select gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <p className="mt-1 text-xs text-red-500">{errors.gender}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Mobile Number *
          </label>
          <input
            type="tel"
            maxLength={10}
            placeholder="10-digit mobile number"
            value={data.mobile}
            onChange={(e) => onChange('mobile', e.target.value.replace(/\D/g, ''))}
            className={inputClass('mobile')}
          />
          {errors.mobile && <p className="mt-1 text-xs text-red-500">{errors.mobile}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Email Address *
          </label>
          <input
            type="email"
            placeholder="name@example.com"
            value={data.email}
            onChange={(e) => onChange('email', e.target.value)}
            className={inputClass('email')}
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Village / City *
          </label>
          <input
            type="text"
            placeholder="e.g., Vijayapura"
            value={data.city}
            onChange={(e) => onChange('city', e.target.value)}
            className={inputClass('city')}
          />
          {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            PIN Code *
          </label>
          <input
            type="text"
            maxLength={6}
            placeholder="6-digit PIN code"
            value={data.pinCode}
            onChange={(e) => onChange('pinCode', e.target.value.replace(/\D/g, ''))}
            className={inputClass('pinCode')}
          />
          {errors.pinCode && <p className="mt-1 text-xs text-red-500">{errors.pinCode}</p>}
        </div>
      </div>
    </div>
  );
}
