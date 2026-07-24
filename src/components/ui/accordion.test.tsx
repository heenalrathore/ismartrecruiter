import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Accordion } from "@/components/ui/accordion";

const items = [
  { question: "What is an ATS?", answer: "The system of record for hiring." },
  { question: "Is there a free trial?", answer: "We start every team with a personalized demo." }
];

describe("Accordion", () => {
  it("renders every question", () => {
    render(<Accordion items={items} />);

    expect(screen.getByRole("button", { name: "What is an ATS?" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Is there a free trial?" })).toBeInTheDocument();
  });

  it("opens the first item by default", () => {
    render(<Accordion items={items} />);

    expect(screen.getByRole("button", { name: "What is an ATS?" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Is there a free trial?" })).toHaveAttribute("aria-expanded", "false");
  });

  it("switches the open item when another is clicked", () => {
    render(<Accordion items={items} />);
    const second = screen.getByRole("button", { name: "Is there a free trial?" });

    fireEvent.click(second);

    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "What is an ATS?" })).toHaveAttribute("aria-expanded", "false");
  });

  it("collapses an open item when clicked again", () => {
    render(<Accordion items={items} />);
    const first = screen.getByRole("button", { name: "What is an ATS?" });

    fireEvent.click(first);

    expect(first).toHaveAttribute("aria-expanded", "false");
  });
});
