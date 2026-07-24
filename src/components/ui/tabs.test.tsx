import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tabs } from "@/components/ui/tabs";

const items = [
  { id: "ats", label: "Applicant Tracking", content: <p>ATS panel</p> },
  { id: "crm", label: "Recruiting CRM", content: <p>CRM panel</p> }
];

describe("Tabs", () => {
  it("selects the first tab by default", () => {
    render(<Tabs items={items} />);

    expect(screen.getByRole("tab", { name: "Applicant Tracking" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("ATS panel")).toBeInTheDocument();
    expect(screen.queryByText("CRM panel")).not.toBeInTheDocument();
  });

  it("switches panels when another tab is clicked", () => {
    render(<Tabs items={items} />);

    fireEvent.click(screen.getByRole("tab", { name: "Recruiting CRM" }));

    expect(screen.getByRole("tab", { name: "Recruiting CRM" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("CRM panel")).toBeInTheDocument();
    expect(screen.queryByText("ATS panel")).not.toBeInTheDocument();
  });

  it("links each tab to its panel for assistive technology", () => {
    render(<Tabs items={items} />);
    const tab = screen.getByRole("tab", { name: "Applicant Tracking" });
    const panelId = tab.getAttribute("aria-controls");

    expect(panelId).toBeTruthy();
    expect(screen.getByRole("tabpanel")).toHaveAttribute("id", panelId);
  });
});
