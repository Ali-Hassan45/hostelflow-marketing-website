export interface FormErrors {
  [key: string]: string | undefined;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\+?[\d\s\-()]{7,20}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidOptionalPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!trimmed) return true;
  const digitCount = trimmed.replace(/\D/g, '').length;
  return PHONE_REGEX.test(trimmed) && digitCount >= 7 && digitCount <= 15;
}

export interface DemoFormValues {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  branches: string;
  message: string;
}

export function validateDemoForm(values: DemoFormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!values.businessName.trim() || values.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your hostel or business name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidOptionalPhone(values.phone)) {
    errors.phone = 'Please enter a valid phone number (7–15 digits) or leave it blank.';
  }
  if (!values.branches.trim()) {
    errors.branches = 'Please select or enter the number of hostel branches.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief note about your requirements (at least 10 characters).';
  }

  return errors;
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export function validateContactForm(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidOptionalPhone(values.phone)) {
    errors.phone = 'Please enter a valid phone number (7–15 digits) or leave it blank.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject for your inquiry.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }

  return errors;
}
