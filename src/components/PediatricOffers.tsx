"use client";

import Link from "next/link";
import { useState } from "react";
import { PEDIATRIC_PROMOTIONS } from "@/data/pediatric-promotions";
import s from "./PediatricOffers.module.css";

const amount = (price: string) => Number(price.replace(/\D/g, ""));

export const programs = PEDIATRIC_PROMOTIONS.map((promo) => {
  const prices = promo.packages?.map((item) => item.price) ?? [];
  const lowest = prices.sort((a, b) => amount(a) - amount(b))[0];
  return {
    ...promo.highlight,
    category: promo.category,
    href: `/promo/${promo.slug}`,
    price: promo.price ?? (lowest && `от ${lowest}`),
  };
});

export const scans = PEDIATRIC_PROMOTIONS.flatMap((promo) =>
  (promo.packages ?? []).map((item) => ({
    ...item,
    category: promo.category,
    href: `/promo/${promo.slug}`,
    title: item.audience ? "УЗИ для малышей до года" : item.title,
  }))
);

export function GiftIcon() {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      <path d="M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9H8a3 3 0 1 1 3-3l1 3Zm0 0h4a3 3 0 1 0-3-3l-1 3Z" />
    </svg>
  );
}

export function MobileOfferLink() {
  return (
    <a className={s.mobileLink} href="#child-offers">
      <GiftIcon />Акции для детей<span aria-hidden="true">↓</span>
    </a>
  );
}

export default function PediatricOffers({ page }: { page: "pediatrics" | "ultrasound" }) {
  const options = page === "ultrasound" ? scans : programs;
  const [index, setIndex] = useState(0);
  const selected = options[index];
  if (!selected) return null;

  return <OfferPanel id="child-offers" title="Акции для детей" tabs={options.map(item => item.tab)}
    active={index} onSelect={setIndex} offer={selected} />;
}

export function OfferPanel({ id, title, tabs, active, onSelect, offer, children }: {
  id: string;
  title: string;
  tabs: string[];
  active: number;
  onSelect: (index: number) => void;
  offer: {
    title: string;
    summary: string;
    price?: string;
    href: string;
    originalPrice?: string;
    booking?: string;
    more?: string;
  };
  children?: React.ReactNode;
}) {
  const titleId = id + "-title";
  return (
    <section className={s.panel} id={id} aria-labelledby={titleId}>
      <div className={s.top}>
        <h2 id={titleId}><GiftIcon />{title}</h2>
        {tabs.length > 1 && <div className={s.options} role="group" aria-label="Выбор программы">
          {tabs.map((tab, i) => (
            <button type="button" key={tab} aria-pressed={i === active} onClick={() => onSelect(i)}>
              {tab}
            </button>
          ))}
        </div>}
      </div>
      {children}
      <div aria-live="polite" aria-atomic="true">
        <div className={s.details} key={offer.title + offer.price}>
          <div className={s.heading}>
            <h3>{offer.title}</h3>
            <strong>{offer.originalPrice && <del>{offer.originalPrice}</del>}{offer.price}</strong>
          </div>
          <p>{offer.summary}</p>
        </div>
      </div>
      <div className={s.actions}>
        <Link href={offer.href} className={s.more}>{offer.more ?? "Что входит"}</Link>
        <Link href={offer.booking ?? `${offer.href}#appointment`} className={s.book} aria-label="Записаться по акции">
          <span>Записаться<span className={s.suffix}> по акции</span></span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12h16m-6-6 6 6-6 6" />
          </svg>
        </Link>
      </div>
    </section>
  );
}

const servicePrograms = [...programs, ...scans].filter((program) => program.serviceCode);

// The regular price is for the service alone. Only link to a package for its exact catalogue code.
export function programForService(code: string | null) {
  if (!code) return;
  const normalized = code.trim().toUpperCase().replace(/А/g, "A").replace(/В/g, "B");
  return servicePrograms.find((item) => item.serviceCode === normalized);
}

export function ProgramLink({ program }: { program: NonNullable<ReturnType<typeof programForService>> }) {
  return (
    <Link href={program.href} className={s.priceLink}>
      <GiftIcon />
      <span>{program.category === "pediatrics" ? "Приём и 3 дня на связи" : "Детское УЗИ и приём педиатра"} · <b>{program.price}</b></span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}
