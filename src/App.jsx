import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Send, Menu } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Stepper from './components/Stepper';
import StepPersonal from './components/StepPersonal';
import StepKYC from './components/StepKYC';
import StepLoan from './components/StepLoan';
import StepReview from './components/StepReview';
import SuccessScreen from './components/SuccessScreen';
import HistoryView from './components/HistoryView';
import AckView from './components/AckView';
import EmiCalculatorView from './components/EmiCalculatorView';
import HelpView from './components/HelpView';
import { validateStep } from './utils/validation';

const DRAFT_KEY = 'kyc_loan_onboarding_draft_v2';
const HISTORY_KEY = 'kyc_loan_submitted_apps_v1';
const THEME_KEY = 'kyc_loan_theme';

const INITIAL_DATA = {
  fullName: '',
  dob: '',
  gender: '',
  mobile: '',
  email: '',
  city: '',
  pinCode: '',
  aadhaar: '',
  pan: '',
  idFileName: '',
  idFileSize: '',
  loanCategory: '',
  loanAmount: 50000,
  tenureMonths: 12,
  monthlyIncome: '',
  bankAccount: '',
  ifsc: '',
  coApplicantName: '',
  coApplicantMobile: '',
  declared: false,
};

export default function App() {
  const [step, setStep] = useState(1);
  const [activeView, setActiveView] = useState('apply'); // apply | acknowledgement | history | calculator | help
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem(THEME_KEY) === 'dark');

  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      return saved ? { ...INITIAL_DATA, ...JSON.parse(saved) } : INITIAL_DATA;
    } catch {
      return INITIAL_DATA;
    }
  });

  const [applications, setApplications] = useState(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    if (!submittedRecord) {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
    }
  }, [formData, submittedRecord]);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(applications));
  }, [applications]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleNext = () => {
    const stepErrors = validateStep(step, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    const stepErrors = validateStep(4, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newRecord = {
      ...formData,
      appId: `APP-2026-${randomCode}`,
      submittedAt: new Date().toLocaleString('en-IN'),
    };
    setSubmittedRecord(newRecord);
    setApplications((prev) => [newRecord, ...prev]);
    localStorage.removeItem(DRAFT_KEY);
  };

  const handleReset = () => {
    setFormData(INITIAL_DATA);
    setErrors({});
    setSubmittedRecord(null);
    setStep(1);
    setActiveView('apply');
    localStorage.removeItem(DRAFT_KEY);
  };

  const handleDeleteApp = (appId) => {
    setApplications((prev) => prev.filter((a) => a.appId !== appId));
  };

  const handleClearAll = () => {
    if (window.confirm('Delete all submitted applications from local storage?')) {
      setApplications([]);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        appCount={applications.length}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 no-print">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="text-sm font-bold text-slate-900 dark:text-white">KYC Loan Portal</span>
          <div className="w-9" />
        </header>

        <main className="flex-1 p-4 sm:p-8 lg:p-10 overflow-y-auto">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sm:p-8 transition-colors">
              {activeView === 'apply' &&
                (submittedRecord ? (
                  <SuccessScreen
                    record={submittedRecord}
                    onReset={handleReset}
                    onViewHistory={() => setActiveView('history')}
                  />
                ) : (
                  <>
                    <div className="mb-6">
                      <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        Apply for a Loan
                      </h1>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        Progress auto-saves in your browser as you complete each step.
                      </p>
                    </div>

                    <Stepper currentStep={step} />

                    {step === 1 && (
                      <StepPersonal data={formData} errors={errors} onChange={handleChange} />
                    )}
                    {step === 2 && (
                      <StepKYC data={formData} errors={errors} onChange={handleChange} />
                    )}
                    {step === 3 && (
                      <StepLoan data={formData} errors={errors} onChange={handleChange} />
                    )}
                    {step === 4 && (
                      <StepReview
                        data={formData}
                        errors={errors}
                        onChange={handleChange}
                        onJumpToStep={(target) => {
                          setErrors({});
                          setStep(target);
                        }}
                      />
                    )}

                    <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between no-print">
                      <button
                        type="button"
                        onClick={handleBack}
                        disabled={step === 1}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>

                      {step < 4 ? (
                        <button
                          type="button"
                          onClick={handleNext}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition"
                        >
                          Next Step
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleSubmit}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition"
                        >
                          Submit Application
                          <Send className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </>
                ))}

              {activeView === 'acknowledgement' && (
                <AckView
                  applications={applications}
                  onGoToApply={() => setActiveView('apply')}
                />
              )}

              {activeView === 'history' && (
                <HistoryView
                  applications={applications}
                  onBack={() => setActiveView('apply')}
                  onDelete={handleDeleteApp}
                  onClearAll={handleClearAll}
                />
              )}

              {activeView === 'calculator' && <EmiCalculatorView />}

              {activeView === 'help' && <HelpView />}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
