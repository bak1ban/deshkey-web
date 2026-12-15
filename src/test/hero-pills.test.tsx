import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Hero } from "@/components/site/hero";

class MockIntersectionObserver {
  observe() {}
  disconnect() {}
  unobserve() {}
}

describe("Hero floating pills", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("renders both pills split on load and joins them back after the entrance delay", () => {
    render(<Hero />);

    const managerPill = screen.getByTestId("hero-pill-manager");
    const accountPill = screen.getByTestId("hero-pill-account");

    expect(managerPill).toHaveAttribute("data-joined", "false");
    expect(accountPill).toHaveAttribute("data-joined", "false");

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(managerPill).toHaveAttribute("data-joined", "true");
    expect(accountPill).toHaveAttribute("data-joined", "true");
  });
});
