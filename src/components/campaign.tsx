import { useEffect, useState } from "react";
import { promotion } from "../data/store";

export function CampaignMarquee() {
  // Static editorial announcement: avoid displaying discounts, delivery promises
  // or sponsorships that have not yet been verified for this preview store.
  return (
    <div className="campaign-marquee campaign-marquee--static" role="region" aria-label="RUVOR primeira edição, camisetas essenciais">
      <span>RUVOR / PRIMEIRA EDIÇÃO</span>
      <span aria-hidden="true" className="campaign-marquee-divider">✳</span>
      <span>ESSENCIAIS PARA VIVER A RUA</span>
      <span aria-hidden="true" className="campaign-marquee-divider">✳</span>
      <span>BELO HORIZONTE</span>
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
