import emailjs from "@emailjs/browser";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import toast, { Toaster } from "react-hot-toast";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ContactForm from "../src/components/ContactForm";
import { site } from "../src/data/site";
import { ui } from "../src/data/ui";
import PreferencesProvider from "../src/preferences/PreferencesProvider";

vi.mock("@emailjs/browser", () => ({ default: { sendForm: vi.fn() } }));
const sendForm = vi.mocked(emailjs.sendForm);

const MESSAGE = "Hola Juan, te escribo por un proyecto.";
const email = () => screen.getByLabelText<HTMLInputElement>(ui.emailField.es);
const message = () => screen.getByLabelText<HTMLTextAreaElement>(ui.messageField.es);
const trap = () => document.querySelector<HTMLInputElement>('input[name="leave_empty"]')!;
const send = () => fireEvent.submit(email().form!);

const fill = (address: string, text: string) => {
  fireEvent.change(email(), { target: { value: address } });
  fireEvent.change(message(), { target: { value: text } });
};

beforeEach(() => {
  sendForm.mockReset();
  // Messages outlive the component that asked for them.
  toast.remove();
  window.history.replaceState(null, "", "/es");
  render(
    <PreferencesProvider>
      <ContactForm />
      <Toaster />
    </PreferencesProvider>,
  );
});

describe("the contact form", () => {
  it("asks for what is missing and goes to the first error", () => {
    send();
    expect(sendForm).not.toHaveBeenCalled();
    expect(email().getAttribute("aria-invalid")).toBe("true");
    expect(message().getAttribute("aria-invalid")).toBe("true");
    expect(document.activeElement).toBe(email());
  });

  it("rejects an address that is not one, and a message that is too short", () => {
    fill("ana@", "corto");
    send();
    expect(sendForm).not.toHaveBeenCalled();
    expect(document.querySelector("#email-error")).toBeTruthy();
    expect(document.querySelector("#message-error")).toBeTruthy();
  });

  it("sends a valid message and then clears the form", async () => {
    sendForm.mockResolvedValue({ status: 200, text: "OK" });
    fill("ana@example.com", MESSAGE);
    send();
    expect(sendForm).toHaveBeenCalledOnce();
    await waitFor(() => expect(message().value).toBe(""));
  });

  it("keeps the text when sending fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    sendForm.mockRejectedValue(new Error("sin red"));
    fill("ana@example.com", MESSAGE);
    send();
    await waitFor(() => expect(screen.getByRole("button", { name: ui.send.es }).hasAttribute("disabled")).toBe(false));
    expect(message().value).toBe(MESSAGE);
  });

  it("never claims a message was sent when the hidden field is filled in", async () => {
    fill("ana@example.com", MESSAGE);
    trap().value = "https://example.com";
    send();
    expect(sendForm).not.toHaveBeenCalled();
    expect(message().value).toBe(MESSAGE);
    expect((await screen.findByRole("status")).textContent).toContain(site.email);
  });
});
