import { render, screen, fireEvent } from "@testing-library/react";
import UserItem from "./UserItem";

describe("UserItem", () => {
  const mockUser = {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    status: "disabled",
    created: new Date("2024-01-01"),
    updated: new Date("2024-01-02"),
  };

  test("renders user details", () => {
    render(
      <UserItem user={mockUser} onEdit={jest.fn()} onDelete={jest.fn()} />
    );

    expect(screen.getByText(/john doe/i)).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "john@example.com" })
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/user status: disabled/i)
    ).toBeInTheDocument();
  });

  test("calls onDelete when delete button is clicked", () => {
    const handleDelete = jest.fn();

    render(
      <UserItem user={mockUser} onEdit={jest.fn()} onDelete={handleDelete} />
    );

    fireEvent.click(
      screen.getByRole("button", { name: /delete john doe/i })
    );

    expect(handleDelete).toHaveBeenCalledWith(1);
  });

  test("calls onEdit when edit button is clicked", () => {
    const handleEdit = jest.fn();

    render(
      <UserItem user={mockUser} onEdit={handleEdit} onDelete={jest.fn()} />
    );

    fireEvent.click(
      screen.getByRole("button", { name: /edit john doe/i })
    );

    expect(handleEdit).toHaveBeenCalledWith(mockUser);
  });
});