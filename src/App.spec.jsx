import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";

describe("App basic integration", () => {
  test("renders form and user list", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /add user/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: /user list/i })
    ).toBeInTheDocument();
  });

  test("adds a user", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/first name/i), {
      target: { value: "John" },
    });

    fireEvent.change(screen.getByLabelText(/last name/i), {
      target: { value: "Doe" },
    });

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "john.doe@example.com" },
    });

    fireEvent.click(screen.getByRole("button", { name: /add user/i }));

    expect(
      screen.getByRole("link", { name: "john.doe@example.com" })
    ).toBeInTheDocument();
  });

  test("edits a user", () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole("button", { name: /edit john schmitt/i })
    );

    expect(
      screen.getByRole("heading", { name: /edit user/i })
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/first name/i), {
      target: { value: "Johnny" },
    });

    fireEvent.click(screen.getByRole("button", { name: /edit user/i }));

    expect(screen.getByText(/johnny/i)).toBeInTheDocument();
  });

  test("deletes a user", () => {
    render(<App />);

    const list = screen.getByRole("list");

    const initialItems = within(list).getAllByRole("listitem").length;

    fireEvent.click(
      screen.getByRole("button", { name: /delete john schmitt/i })
    );

    const updatedItems = within(list).getAllByRole("listitem").length;

    expect(updatedItems).toBe(initialItems - 1);
  });
});