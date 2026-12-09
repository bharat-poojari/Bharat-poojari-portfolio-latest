// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContactForm from "@/components/ContactForm";
import CertGallery from "@/components/CertGallery";
import Architecture from "@/components/Architecture";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
const fill = () => {
  for (const [label, value] of [["Full name", "Asha Rao"], ["Email address", "asha@example.com"], ["Subject", "Hello"], ["Message", "A message long enough."]])
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
};

describe("ContactForm", () => {
  it("shows errors and focuses the first bad field without sending", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getByText("Enter your full name.")).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText("Full name"));
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("shows success", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }))));
    render(<ContactForm />);
    fill();
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    await waitFor(() => expect(screen.getByText(/Message sent/)).toBeTruthy());
  });
  it("offers an email fallback on failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    render(<ContactForm />);
    fill();
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    const link = await screen.findByRole("link", { name: /email app/ });
    expect(link.getAttribute("href")).toContain("mailto:");
  });
});

describe("interactive components", () => {
  it("filters certificates by category", () => {
    render(<CertGallery />);
    fireEvent.click(screen.getByRole("button", { name: "Networking" }));
    expect(screen.getByText("IoT Network Specialist")).toBeTruthy();
    expect(screen.queryByText("Frontend Developer Certification")).toBeNull();
  });
  it("shows the selected architecture node", () => {
    render(<Architecture nodes={[{ id: "a", label: "A", detail: "first" }, { id: "b", label: "B", detail: "second" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "B" }));
    expect(screen.getByText("second")).toBeTruthy();
  });
});
