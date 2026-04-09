import { render, screen, fireEvent } from "@testing-library/react";
import UserList from "./UserList";

describe("UserList", () => {
  const mockUsers = [
    {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
      status: "active",
      created: new Date(),
      updated: new Date(),
    },
    {
      id: 2,
      firstName: "Jane",
      lastName: "Smith",
      email: "jane@example.com",
      status: "inactive",
      created: new Date(),
      updated: new Date(),
    },
  ];

  test("renders empty state when no users", () => {
    render(<UserList users={[]} onEdit={jest.fn()} onDelete={jest.fn()} />);

    expect(screen.getByRole("status")).toHaveTextContent(/no users found/i);
  });

  test("renders user list", () => {
    render(
      <UserList users={mockUsers} onEdit={jest.fn()} onDelete={jest.fn()} />
    );

    expect(
      screen.getByRole("heading", { name: /user list/i })
    ).toBeInTheDocument();

    expect(screen.getAllByRole("listitem").length).toBe(2);
  });

  test("calls onDelete when delete button is clicked", () => {
    const handleDelete = jest.fn();

    render(
      <UserList users={mockUsers} onEdit={jest.fn()} onDelete={handleDelete} />
    );

    fireEvent.click(
      screen.getByRole("button", { name: /delete john doe/i })
    );

    expect(handleDelete).toHaveBeenCalledWith(1);
  });

  test("calls onEdit when edit button is clicked", () => {
    const handleEdit = jest.fn();

    render(
      <UserList users={mockUsers} onEdit={handleEdit} onDelete={jest.fn()} />
    );

    fireEvent.click(
      screen.getByRole("button", { name: /edit jane smith/i })
    );

    expect(handleEdit).toHaveBeenCalledWith(mockUsers[1]);
  });
});