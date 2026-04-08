import { render, screen, fireEvent } from "@testing-library/react";
import UserItem from "./UserItem";

const mockUser = {
  id: 1,
  firstName: "John",
  lastName: "Doe",
  email: "john@test.com",
  status: "active",
};

test("renders user info", () => {
  render(
    <UserItem user={mockUser} onEdit={jest.fn()} onDelete={jest.fn()} />
  );

  expect(screen.getByText(/john doe/i)).toBeInTheDocument();
  expect(screen.getByText(/john@test.com/i)).toBeInTheDocument();
});

test("calls onEdit when edit button clicked", () => {
  const mockEdit = jest.fn();

  render(
    <UserItem user={mockUser} onEdit={mockEdit} onDelete={jest.fn()} />
  );

  fireEvent.click(screen.getByText(/edit/i));

  expect(mockEdit).toHaveBeenCalledWith(mockUser);
});

test("calls onDelete when delete button clicked", () => {
  const mockDelete = jest.fn();

  render(
    <UserItem user={mockUser} onEdit={jest.fn()} onDelete={mockDelete} />
  );

  fireEvent.click(screen.getByText(/delete/i));

  expect(mockDelete).toHaveBeenCalledWith(1);
});

test("disables edit button for disabled user", () => {
  const disabledUser = { ...mockUser, status: "disabled" };

  render(
    <UserItem user={disabledUser} onEdit={jest.fn()} onDelete={jest.fn()} />
  );

  expect(screen.getByText(/edit/i)).toBeDisabled();
});