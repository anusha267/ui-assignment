import { render, screen } from "@testing-library/react";
import UserList from "./UserList";

const mockUsers = [
  {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john@test.com",
    status: "active",
  },
];

test("renders users", () => {
  render(
    <UserList users={mockUsers} onEdit={jest.fn()} onDelete={jest.fn()} />
  );

  expect(screen.getByText(/john/i)).toBeInTheDocument();
});

test("renders empty state", () => {
  render(<UserList users={[]} onEdit={jest.fn()} onDelete={jest.fn()} />);

  expect(screen.getByText(/no users/i)).toBeInTheDocument();
});