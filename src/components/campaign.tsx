import { useEffect, useState } from "react";
import { promotion } from "../data/store";

export function CampaignMarquee() {
  const [isOfferLive, setIsOfferLive] = useState(false);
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
  const message = isOfferLive
    ? `DRAUX  /  ${promotion.label.toUpperCase()}  /  `
    : "DRAUX   ✳   CHAPTER 001   ✳   ESSENTIAL 001   ✳   SIGNATURE 002   ✳   PRETO WASHED   ✳   CHUMBO WASHED   ✳   ";
  const items = Array.from({ length: 4 }, (_, index) => <span key={index}>{message}</span>);
  return (
    <div
      className="campaign-marquee"
      role="region"
      aria-label={message.trim()}
    >
      <div className="campaign-marquee-track" aria-hidden="true">
        <div className="campaign-marquee-group">{items}</div>
        <div className="campaign-marquee-group">{items}</div>
      </div>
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
