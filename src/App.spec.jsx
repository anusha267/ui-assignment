import { render, screen } from "@testing-library/react";
import App from "./App";

// TODO to be added
test("renders layout", () => {
  render(<App />);
  expect(screen.getByText(/add/i)).toBeInTheDocument();
});