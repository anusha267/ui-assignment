import { validateUser, isValidEmail } from './validation';

describe('validateUser', () => {
  test('returns errors for empty fields', () => {
    const result = validateUser({
      firstName: '',
      lastName: '',
      email: '',
    });

    expect(result.firstName).toBeDefined();
    expect(result.lastName).toBeDefined();
    expect(result.email).toBeDefined();
  });

  test('returns error for invalid email', () => {
    const result = validateUser({
      firstName: 'John',
      lastName: 'Doe',
      email: 'invalid-email',
    });

    expect(result.email).toBe('Invalid email format');
  });

  test('returns no errors for valid input', () => {
    const result = validateUser({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@test.com',
    });

    expect(Object.keys(result).length).toBe(0);
  });
});

describe('isValidEmail', () => {
  test('valid email', () => {
    expect(isValidEmail('test@example.com')).toBe(true);
  });

  test('invalid email', () => {
    expect(isValidEmail('invalid-email')).toBe(false);
  });
});
