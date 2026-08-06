import { render, screen, fireEvent, waitFor } from "@testing-library/react";

import { GreetForm } from "./greet-form";

describe("GreetForm", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it("renders the input and button", () => {
    render(<GreetForm />);

    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Greet" })).toBeInTheDocument();
  });

  it("displays the greeting message returned from the API", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ message: "Hello, Nitipoom!" }),
    });

    render(<GreetForm />);

    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: "Nitipoom" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Greet" }));

    await waitFor(() =>
      expect(screen.getByText("Hello, Nitipoom!")).toBeInTheDocument(),
    );

    expect(global.fetch).toHaveBeenCalledWith("/api/greet?name=Nitipoom");
  });

  it("displays an error message when the request fails", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 502,
      json: async () => ({ error: "Failed to reach backend" }),
    });

    render(<GreetForm />);

    fireEvent.click(screen.getByRole("button", { name: "Greet" }));

    await waitFor(() =>
      expect(screen.getByText("Failed to reach backend")).toBeInTheDocument(),
    );
  });
});
