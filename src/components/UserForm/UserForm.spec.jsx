import { render, screen, fireEvent } from '@testing-library/react';
import UserForm from './UserForm';

describe('UserForm', () => {
  test('renders form in add mode', () => {
    render(<UserForm onSubmit={jest.fn()} />);

    expect(
      screen.getByRole('heading', { name: /add user/i })
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  test('updates input values', () => {
    render(<UserForm onSubmit={jest.fn()} />);

    const firstName = screen.getByLabelText(/first name/i);

    fireEvent.change(firstName, { target: { value: 'John' } });

    expect(firstName.value).toBe('John');
  });

  test('calls onSubmit with valid data', () => {
    const handleSubmit = jest.fn();
    render(<UserForm onSubmit={handleSubmit} />);

    fireEvent.change(screen.getByLabelText(/first name/i), {
      target: { value: 'John' },
    });

    fireEvent.change(screen.getByLabelText(/last name/i), {
      target: { value: 'Doe' },
    });

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'john@example.com' },
    });

    fireEvent.click(screen.getByRole('button', { name: /add user/i }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
      })
    );
  });

  test('shows validation errors on empty submit', () => {
    render(<UserForm onSubmit={jest.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: /add user/i }));

    const errors = screen.getAllByRole('alert');

    expect(errors.length).toBeGreaterThan(0);
  });

  test('renders edit mode when editingUser is provided', () => {
    const user = {
      id: 1,
      firstName: 'Jane',
      lastName: 'Doe',
      email: 'jane@example.com',
      status: 'active',
    };

    render(<UserForm onSubmit={jest.fn()} editingUser={user} />);

    expect(
      screen.getByRole('heading', { name: /edit user/i })
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/first name/i).value).toBe('Jane');
    expect(screen.getByLabelText(/email/i).value).toBe('jane@example.com');
  });
});
