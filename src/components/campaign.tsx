import { useEffect, useState } from "react";
import { promotion } from "../data/store";

export function CampaignMarquee() {
  const [isOfferLive, setIsOfferLive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(false);
  useEffect(() => {
    const update = () =>
      setIsOfferLive(
        promotion.enabled &&
          Boolean(promotion.label.trim()) &&
          Date.parse(promotion.endsAt) > Date.now(),
      );
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener?.("change", update);
    return () => preference.removeEventListener?.("change", update);
  }, []);
  const message = isOfferLive
    ? `RUVOR  /  ${promotion.label.toUpperCase()}  /  `
    : "PRETO WASHED   ✳   AREIA   ✳   OFF-WHITE   ✳   ESCOLHA SEU CAIMENTO   ✳   ";
  const items = Array.from({ length: 4 }, (_, index) => <span key={index}>{message}</span>);
  return (
    <div
      className="campaign-marquee"
      role="region"
      aria-label={message.trim()}
      data-motion-override={reducedMotion && motionEnabled ? "true" : "false"}
    >
      <div className="campaign-marquee-track" aria-hidden="true">
        <div className="campaign-marquee-group">{items}</div>
        <div className="campaign-marquee-group">{items}</div>
      </div>
      {reducedMotion && (
        <button
          type="button"
          className="campaign-marquee-motion-toggle"
          onClick={() => setMotionEnabled((enabled) => !enabled)}
        >
          {motionEnabled ? "Parar faixa" : "Animar faixa"}
        </button>
      )}
    </div>
  );
}

export function PromotionCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null);
  const end = Date.parse(promotion.endsAt);
  const validOffer = promotion.enabled && Boolean(promotion.label.trim()) && Number.isFinite(end);
  useEffect(() => {
    if (!validOffer) return;
    const update = () => setRemaining(Math.max(0, Math.floor((end - Date.now()) / 1000)));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [end, validOffer]);
  if (!validOffer || remaining === null || remaining <= 0) return null;
  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return (
    <div className="promotion-countdown">
      <span>{promotion.label}</span>
      <span
        className="promotion-clock"
        role="timer"
        aria-label={`Oferta termina em ${hours} horas, ${minutes} minutos e ${seconds} segundos`}
      >
        <b>{pad(hours)}</b>
        <i>:</i>
        <b>{pad(minutes)}</b>
        <i>:</i>
        <b>{pad(seconds)}</b>
      </span>
    </div>
  );
}
