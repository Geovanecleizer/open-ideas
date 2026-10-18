import { readFileSync } from "node:fs";
import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CampaignMarquee, PromotionCountdown } from "../components/campaign";
import { promotion } from "../data/store";

describe("DRAUX moving banner", () => {
  it("scrolls from right to left using the seamless -50% loop", () => {
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain("animation: ruvor-ticker-left-v8 19s linear infinite !important;");
    expect(css).not.toContain(".campaign-marquee-track { animation: none !important; }");
    expect(css).not.toMatch(/\.campaign-marquee-track\s*\{\s*animation:\s*none/);
    expect(css).toContain("animation: ruvor-ticker-left-v8 23s linear infinite !important;");
    expect(css).not.toContain("ruvor-ticker-to-right");
    expect(css).not.toContain(".campaign-marquee:hover");
    expect((css.match(/@keyframes ruvor-ticker-left-v8/g) ?? [])).toHaveLength(1);
    expect(css).toMatch(
      /@keyframes ruvor-ticker-left-v8\s*\{\s*0%\s*\{\s*transform:\s*translate3d\(0, 0, 0\);\s*\}\s*100%\s*\{\s*transform:\s*translate3d\(-50%, 0, 0\);\s*\}/,
    );
  });

  it("does not show any manual animation control, even with reduced-motion enabled", () => {
    const original = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    try {
      const { container } = render(<CampaignMarquee />);
      expect(container.querySelector(".campaign-marquee-motion-toggle")).toBeNull();
      expect(screen.queryByRole("button", { name: /Animar faixa|Parar faixa/i })).toBeNull();
      expect(container.querySelector(".campaign-marquee-track")).toBeInTheDocument();
    } finally {
      window.matchMedia = original;
    }
  });

  it("keeps two identical groups for a seamless continuous ticker", () => {
    const { container } = render(<CampaignMarquee />);
    const groups = container.querySelectorAll(".campaign-marquee-group");
    expect(groups).toHaveLength(2);
    expect(groups[0]!.textContent).toBe(groups[1]!.textContent);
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
