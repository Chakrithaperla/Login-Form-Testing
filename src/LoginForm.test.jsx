import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, describe, test, vi } from "vitest";
import LoginForm from "./LoginForm.jsx";

describe("LoginForm Tests", () => {

  test("Typing test", async () => {
    const user = userEvent.setup();

    render(<LoginForm onSubmit={vi.fn()} />);

    const email = screen.getByLabelText(/email/i);
    const password = screen.getByLabelText(/password/i);

    await user.type(email, "test@example.com");
    await user.type(password, "123456");

    expect(email).toHaveValue("test@example.com");
    expect(password).toHaveValue("123456");
  });

  test("Happy path submission", async () => {
    const user = userEvent.setup();
    const mockSubmit = vi.fn();

    render(<LoginForm onSubmit={mockSubmit} />);

    const email = screen.getByLabelText(/email/i);
    const password = screen.getByLabelText(/password/i);
    const button = screen.getByRole("button", { name: /login/i });

    await user.type(email, "test@example.com");
    await user.type(password, "123456");

    await user.click(button);

    expect(mockSubmit).toHaveBeenCalledTimes(1);
    expect(mockSubmit).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "123456",
    });
  });

  test("Validation failure", async () => {
    const user = userEvent.setup();
    const mockSubmit = vi.fn();

    render(<LoginForm onSubmit={mockSubmit} />);

    const button = screen.getByRole("button", { name: /login/i });

    await user.click(button);

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

});