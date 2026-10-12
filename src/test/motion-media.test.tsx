import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MotionMedia } from "../components/motion-media";

describe("Campaign video resilience", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("keeps the campaign image when autoplay is blocked", async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValue(
      new DOMException("Autoplay blocked", "NotAllowedError"),
    );
    const { container } = render(
      <MotionMedia src="/hero.mp4" poster="/poster.webp" alt="Campanha" priority />,
    );
    await act(async () => {});
    expect(screen.getByRole("img", { name: "Campanha" })).toHaveAttribute("src", "/poster.webp");
    expect(container.querySelector("video")).not.toHaveClass("is-ready");
    expect(screen.getByRole("button", { name: "Reproduzir vídeo: Campanha" })).toBeInTheDocument();
  });

  it("reveals decoded video only after playback and restores the image on an error", () => {
    const { container } = render(
      <MotionMedia src="/hero.mp4" poster="/poster.webp" alt="Campanha" />,
    );
    const video = container.querySelector("video")!;
    fireEvent.playing(video);
    expect(video).toHaveClass("is-ready");
    fireEvent.waiting(video);
    expect(video).not.toHaveClass("is-ready");
    fireEvent.playing(video);
    expect(video).toHaveClass("is-ready");
    fireEvent.error(video);
    expect(container.querySelector("video")).toBeNull();
    expect(screen.getByRole("img", { name: "Campanha" })).toBeInTheDocument();
  });

  it("preserves a user's pause when the page becomes visible again", () => {
    const { container } = render(
      <MotionMedia src="/hero.mp4" poster="/poster.webp" alt="Campanha" priority />,
    );
    const video = container.querySelector("video")!;
    Object.defineProperty(video, "paused", { configurable: true, value: false });
    fireEvent.playing(video);
    fireEvent.click(screen.getByRole("button", { name: "Pausar vídeo: Campanha" }));
    vi.mocked(HTMLMediaElement.prototype.play).mockClear();
    fireEvent(document, new Event("visibilitychange"));
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    expect(screen.getByRole("img", { name: "Campanha" })).toBeInTheDocument();
  });

  it("uses a dedicated mobile source when one is configured", () => {
    const { container } = render(
      <MotionMedia
        src="/hero-desktop.mp4"
        mobileSrc="/hero-mobile.mp4"
        poster="/poster.webp"
        alt="Campanha"
      />,
    );
    const video = container.querySelector("video");
    const sources = [...(video?.querySelectorAll("source") ?? [])];
    expect(video).not.toHaveAttribute("src");
    expect(sources).toHaveLength(2);
    expect(sources[0]).toHaveAttribute("src", "/hero-mobile.mp4");
    expect(sources[0]).toHaveAttribute("media", "(max-width: 700px)");
    expect(sources[1]).toHaveAttribute("src", "/hero-desktop.mp4");
    expect(screen.getByRole("img", { name: "Campanha" })).toBeInTheDocument();
  });

  it("does not automatically play when the visitor requests reduced motion", () => {
    const original = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      ...original(query),
      matches: true,
    }));
    render(<MotionMedia src="/hero.mp4" poster="/poster.webp" alt="Campanha" priority />);
    expect(HTMLMediaElement.prototype.play).not.toHaveBeenCalled();
    expect(screen.getByRole("img", { name: "Campanha" })).toBeInTheDocument();
  });
});
