export function calculateEMI(principal, annualRate = 18, tenureMonths = 12) {
  const r = annualRate / 12 / 100;
  if (r === 0) return Math.round(principal / tenureMonths);
  const emi =
    (principal * r * Math.pow(1 + r, tenureMonths)) /
    (Math.pow(1 + r, tenureMonths) - 1);
  return Math.round(emi);
}

export function formatAadhaar(value) {
  const digits = value.replace(/\D/g, '').slice(0, 12);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function maskAadhaar(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.length < 4) return digits;
  return `XXXX XXXX ${digits.slice(-4)}`;
}

export function isAtLeast18(dobString) {
  if (!dobString) return false;
  const dob = new Date(dobString);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age >= 18;
}

export function validateStep(step, data) {
  const errors = {};

  if (step === 1) {
    if (!data.fullName.trim() || data.fullName.trim().length < 3) {
      errors.fullName = 'Enter your full name (at least 3 characters).';
    }
    if (!data.dob) {
      errors.dob = 'Date of birth is required.';
    } else if (!isAtLeast18(data.dob)) {
      errors.dob = 'Applicant must be at least 18 years old.';
    }
    if (!/^[6-9]\d{9}$/.test(data.mobile)) {
      errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.email = 'Enter a valid email address.';
    }
    if (!data.gender) {
      errors.gender = 'Please select a gender.';
    }
    if (!data.city.trim()) {
      errors.city = 'Village or city is required.';
    }
    if (!/^\d{6}$/.test(data.pinCode)) {
      errors.pinCode = 'Enter a valid 6-digit PIN code.';
    }
  }

  if (step === 2) {
    const aadhaarDigits = data.aadhaar.replace(/\D/g, '');
    if (aadhaarDigits.length !== 12) {
      errors.aadhaar = 'Aadhaar number must be exactly 12 digits.';
    }
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(data.pan.toUpperCase())) {
      errors.pan = 'Enter a valid PAN (e.g., ABCDE1234F).';
    }
    if (!data.idFileName) {
      errors.idFileName = 'Please upload a sample ID document (JPG, PNG, or PDF).';
    }
  }

  if (step === 3) {
    if (!data.loanCategory) {
      errors.loanCategory = 'Select a loan category.';
    }
    if (Number(data.loanAmount) < 10000 || Number(data.loanAmount) > 200000) {
      errors.loanAmount = 'Loan amount must be between ₹10,000 and ₹2,00,000.';
    }
    if (!data.tenureMonths) {
      errors.tenureMonths = 'Select a tenure.';
    }
    if (!data.monthlyIncome || Number(data.monthlyIncome) < 5000) {
      errors.monthlyIncome = 'Enter a valid monthly income (minimum ₹5,000).';
    }
    if (!/^\d{9,18}$/.test(data.bankAccount)) {
      errors.bankAccount = 'Enter a valid account number (9–18 digits).';
    }
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(data.ifsc.toUpperCase())) {
      errors.ifsc = 'Enter a valid IFSC code (e.g., SBIN0001234).';
    }
    if (data.coApplicantMobile && !/^[6-9]\d{9}$/.test(data.coApplicantMobile)) {
      errors.coApplicantMobile = 'Enter a valid 10-digit mobile number.';
    }
  }

  if (step === 4) {
    if (!data.declared) {
      errors.declared = 'Please confirm that the information provided is accurate.';
    }
  }

  return errors;
}
