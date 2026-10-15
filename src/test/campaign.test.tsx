import { readFileSync } from "node:fs";
import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CampaignMarquee, PromotionCountdown } from "../components/campaign";
import { promotion } from "../data/store";

describe("RUVOR static editorial announcement", () => {
  it("shows only verified information and no invented delivery or sponsor claims", () => {
    const { container } = render(<CampaignMarquee />);
    expect(screen.getByRole("region", { name: /RUVOR primeira edição/i })).toBeInTheDocument();
    expect(container.querySelector(".campaign-marquee--static")).toBeInTheDocument();
    expect(container.querySelector(".campaign-marquee-track")).toBeNull();
    expect(container.querySelector(".campaign-marquee-motion-toggle")).toBeNull();
    expect(screen.getByText("ESSENCIAIS PARA VIVER A RUA")).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Frete gr[aá]tis|Adidas|Nike/);
  });

  it("has a full-width, flat top on desktop and mobile", () => {
    const css = readFileSync("src/styles.css", "utf8");
    expect(css).toContain("--rv-frame: 0px");
    expect(css).toContain(".campaign-marquee.campaign-marquee--static");
    expect(css).toContain("border-radius: 0;");
    expect(css).toContain(".site-header");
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
