import { render, screen, fireEvent } from "@testing-library/react";
import UserForm from "./UserForm";

test("renders form fields", () => {
  render(<UserForm onSubmit={jest.fn()} />);

  expect(screen.getByPlaceholderText(/first name/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
});

test("calls onSubmit when valid", () => {
  const mockSubmit = jest.fn();

  render(<UserForm onSubmit={mockSubmit} />);

  fireEvent.change(screen.getByPlaceholderText(/first name/i), {
    target: { value: "John" },
  });

  fireEvent.change(screen.getByPlaceholderText(/email/i), {
    target: { value: "john@test.com" },
  });

  fireEvent.click(screen.getByText(/add/i));

  expect(mockSubmit).toHaveBeenCalled();
});