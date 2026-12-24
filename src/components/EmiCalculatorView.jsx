import { useState } from 'react';
import { calculateEMI } from '../utils/validation';

export default function EmiCalculatorView() {
  const [amount, setAmount] = useState(50000);
  const [rate, setRate] = useState(18);
  const [tenure, setTenure] = useState(12);

  const emi = calculateEMI(amount, rate, tenure);
  const totalPayable = emi * tenure;
  const totalInterest = totalPayable - amount;
  const principalPct = Math.round((amount / totalPayable) * 100);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">EMI Calculator</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Estimate your monthly repayment before starting an application.
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <div className="flex justify-between text-sm mb-1.5">
            <span className="font-medium text-slate-700 dark:text-slate-300">Loan Amount</span>
            <span className="font-bold text-emerald-700 dark:text-emerald-400">
              ₹{amount.toLocaleString('en-IN')}
            </span>
          </div>
          <input
            type="range"
            min={10000}
            max={200000}
            step={5000}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1.5">
            <span className="font-medium text-slate-700 dark:text-slate-300">Interest Rate (% p.a.)</span>
            <span className="font-bold text-emerald-700 dark:text-emerald-400">{rate}%</span>
          </div>
          <input
            type="range"
            min={8}
            max={30}
            step={0.5}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-sm mb-1.5">
            <span className="font-medium text-slate-700 dark:text-slate-300">Tenure (Months)</span>
            <span className="font-bold text-emerald-700 dark:text-emerald-400">{tenure} months</span>
          </div>
          <input
            type="range"
            min={6}
            max={36}
            step={6}
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 uppercase">Monthly EMI</p>
          <p className="text-xl font-bold text-emerald-900 dark:text-emerald-200 mt-1">
            ₹{emi.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">Total Interest</p>
          <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            ₹{totalInterest.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">Total Payable</p>
          <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            ₹{totalPayable.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <div>
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
          <span>Principal ({principalPct}%)</span>
          <span>Interest ({100 - principalPct}%)</span>
        </div>
        <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-700">
          <div className="bg-emerald-600 h-full" style={{ width: `${principalPct}%` }} />
          <div className="bg-amber-500 h-full" style={{ width: `${100 - principalPct}%` }} />
        </div>
      </div>
    </div>
  );
}
