export function validateContactForm({ name, email, message }) {
  const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (
    !name ||
    !emailLooksValid ||
    !message ||
    name.length > 100 ||
    email.length > 120 ||
    message.length < 20 ||
    message.length > 2000
  ) {
    return false;
  }

  return true;
}
