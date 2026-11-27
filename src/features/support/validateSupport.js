const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns { fieldName: message } for every invalid field, in form order. An empty object means valid. */
export function validateSupportForm(v) {
  const errors = {};
  if (!v.firstName.trim()) errors.firstName = 'Enter your first name.';
  if (!v.lastName.trim()) errors.lastName = 'Enter your last name.';
  if (!v.email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL.test(v.email.trim())) errors.email = 'Enter a valid email address, like name@example.com.';
  const phone = v.phone.trim(); // optional
  if (phone) {
    const digits = phone.replace(/\D/g, '').length;
    if (!/^[0-9+\s().-]+$/.test(phone) || digits < 6 || digits > 15) errors.phone = 'Enter a valid phone number (6 to 15 digits).';
  }
  if (!v.message.trim()) errors.message = 'Enter a message so we know how to help.';
  if (!v.consent) errors.consent = 'Please accept the Terms of Use and Privacy Policy to continue.';
  return errors;
}
