import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App";

// Mock clipboard
Object.assign(navigator, {
  clipboard: {
    writeText: jest.fn().mockResolvedValue(true),
  },
});

global.fetch = jest.fn();

  test("renders homepage info text", () => {
    render(<App />);
    expect(
      screen.getByText(/click on the chatbot icon below/i)
    ).toBeInTheDocument();
  });


  test("modal should close when clicking close button", async () => {
    render(<App />);
    fireEvent.click(screen.getByTestId("bot-icon"));

    fireEvent.click(screen.getByRole("button", { name: /modal-close/i }));

    await waitFor(() =>
      expect(screen.queryByText(/generate cdn link/i)).not.toBeInTheDocument()
    );
  });

  test("should show error when submitting empty form", async () => {
    render(<App />);
    fireEvent.click(screen.getByTestId("bot-icon"));

    fireEvent.click(screen.getByRole("button", { name: /submit-form/i }));

    expect(
      await screen.findByText(/name, email, and project name are required/i)
    ).toBeInTheDocument();
  });

  test("should show invalid email error", async () => {
    render(<App />);
    fireEvent.click(screen.getByTestId("bot-icon"));

    fireEvent.change(screen.getByPlaceholderText(/enter your name/i), {
      target: { value: "Abhinav" },
    });
    fireEvent.change(screen.getByPlaceholderText(/you@example.com/i), {
      target: { value: "not-an-email" },
    });
    fireEvent.change(screen.getByPlaceholderText(/e.g. marketing assets/i), {
      target: { value: "Project X" },
    });

    fireEvent.click(screen.getByRole("button", { name: /submit-form/i }));

    expect(
      await screen.findByText(/please enter a valid email address/i)
    ).toBeInTheDocument();
  });

  test("should call API for CDN link", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        cdnUrl: "https://cdn.example.com/resource/12345",
      }),
    });

    render(<App />);
    fireEvent.click(screen.getByTestId("bot-icon"));

    fireEvent.change(screen.getByPlaceholderText(/enter your name/i), {
      target: { value: "Abhinav" },
    });
    fireEvent.change(screen.getByPlaceholderText(/you@example.com/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/e.g. marketing assets/i), {
      target: { value: "Project X" },
    });

    fireEvent.click(screen.getByRole("button", { name: /submit-form/i }));

    expect(
      await screen.findByText("https://cdn.example.com/resource/12345")
    ).toBeInTheDocument();
  });

  test("fallback CDN link on API failure", async () => {
    fetch.mockRejectedValueOnce(new Error("API crashed"));

    render(<App />);
    fireEvent.click(screen.getByTestId("bot-icon"));

    fireEvent.change(screen.getByPlaceholderText(/enter your name/i), {
      target: { value: "Abhinav" },
    });
    fireEvent.change(screen.getByPlaceholderText(/you@example.com/i), {
      target: { value: "abhi@test.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/e.g. marketing assets/i), {
      target: { value: "Project Fallback" },
    });

    fireEvent.click(screen.getByRole("button", { name: /submit-form/i }));

    expect(
      await screen.findByText(/local fallback link has been generated/i)
    ).toBeInTheDocument();
  });


  test("should copy CDN link", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        cdnUrl: "https://cdn.example.com/resource/copy123",
      }),
    });

    render(<App />);
    fireEvent.click(screen.getByTestId("bot-icon"));

    fireEvent.change(screen.getByPlaceholderText(/enter your name/i), {
      target: { value: "Abhinav" },
    });
    fireEvent.change(screen.getByPlaceholderText(/you@example.com/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/e.g. marketing assets/i), {
      target: { value: "Project Copy" },
    });

    fireEvent.click(screen.getByRole("button", { name: /submit-form/i }));

    const copyBtn = await screen.findByRole("button", { name: /copy/i });

    fireEvent.click(copyBtn);

    expect(navigator.clipboard.writeText).toHaveBeenCalled();
  });

  test("shows error when clipboard fails", async () => {
    navigator.clipboard.writeText.mockRejectedValueOnce(
      new Error("clipboard blocked")
    );

    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        cdnUrl: "https://cdn.example.com/resource/errorcopy",
      }),
    });

    render(<App />);
    fireEvent.click(screen.getByTestId("bot-icon"));

    fireEvent.change(screen.getByPlaceholderText(/enter your name/i), {
      target: { value: "Abhinav" },
    });
    fireEvent.change(screen.getByPlaceholderText(/you@example.com/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/e.g. marketing assets/i), {
      target: { value: "Project X" },
    });

    fireEvent.click(screen.getByRole("button", { name: /submit-form/i }));

    const copyBtn = await screen.findByRole("button", { name: /copy/i });
    fireEvent.click(copyBtn);

    expect(
      await screen.findByText(/failed to copy link/i)
    ).toBeInTheDocument();
  });
