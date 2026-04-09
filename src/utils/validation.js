export function validateUser(user) {
  const errors = {};

  if (!user.firstName || user.firstName.trim() === '') {
    errors.firstName = 'First name is required';
  }

  if (!user.lastName || user.lastName.trim() === '') {
    errors.lastName = 'Last name is required';
  }

  if (!user.email || user.email.trim() === '') {
    errors.email = 'Email is required';
  } else if (!isValidEmail(user.email)) {
    errors.email = 'Invalid email format';
  }

  return errors;
}

export function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
