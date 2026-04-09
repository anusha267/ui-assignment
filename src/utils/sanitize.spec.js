import { sanitizeInput } from './sanitize';

test('removes script tags', () => {
  const input = "<script>alert('xss')</script>";
  const result = sanitizeInput(input);

  expect(result).not.toContain('<script>');
});
