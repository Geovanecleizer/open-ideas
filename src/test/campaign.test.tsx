import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CampaignMarquee, PromotionCountdown } from "../components/campaign";
import { promotion } from "../data/store";

describe("RUVOR moving banner", () => {
  it("allows visitors with reduced motion to enable animation explicitly", () => {
    const original = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    try {
      const { container } = render(<CampaignMarquee />);
      const marquee = container.querySelector(".campaign-marquee");
      expect(marquee).toHaveAttribute("data-motion-override", "false");
      fireEvent.click(screen.getByRole("button", { name: "Animar faixa" }));
      expect(marquee).toHaveAttribute("data-motion-override", "true");
      fireEvent.click(screen.getByRole("button", { name: "Parar faixa" }));
      expect(marquee).toHaveAttribute("data-motion-override", "false");
    } finally {
      window.matchMedia = original;
    }
  });

  it("keeps two identical groups for a seamless continuous ticker", () => {
    const { container } = render(<CampaignMarquee />);
    const groups = container.querySelectorAll(".campaign-marquee-group");
    expect(groups).toHaveLength(2);
    expect(groups[0].textContent).toBe(groups[1].textContent);
    expect(screen.getByLabelText(/PRETO WASHED/)).toBeInTheDocument();
  });
});

describe("Promotion countdown", () => {
  it("does not advertise an offer that has not been configured", () => {
    render(<PromotionCountdown />);
    expect(screen.queryByRole("timer")).not.toBeInTheDocument();
  });

  it("stops showing a real offer when its deadline passes", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-10-12T15:00:00Z"));
    promotion.enabled = true;
    promotion.label = "Oferta de teste";
    promotion.endsAt = new Date(Date.now() + 3_000).toISOString();
    try {
      render(<PromotionCountdown />);
      expect(screen.getByRole("timer")).toHaveTextContent("00:00:03");
      act(() => vi.advanceTimersByTime(3_000));
      expect(screen.queryByRole("timer")).not.toBeInTheDocument();
    } finally {
      promotion.enabled = false;
      promotion.label = "";
      promotion.endsAt = "";
      vi.useRealTimers();
    }
  });
});
