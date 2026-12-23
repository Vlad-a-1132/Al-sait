"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { articlePlacement, directions, labPlacement, type OfferDirection, type Placement } from "@/data/offer-placements";
import { KDL_OFFERS, KDL_PROMOTION } from "@/data/kdl-promotions";
import { LAB_PROMOTION } from "@/data/lab-promotion";
import { clinicDay, dayMs, excludedFromLabDiscount, labDays, moscowOffset } from "@/lib/lab-campaign";
import { APPOINTMENTS_URL } from "@/lib/constants";
import { GiftIcon, OfferPanel, programs, scans } from "./PediatricOffers";
import s from "./PediatricOffers.module.css";

const format = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });
const rub = (value: number) => format.format(value) + " ₽";
const listeners = new Set<() => void>();
let midnight: number;

function refresh() {
  listeners.forEach(callback => callback());
  window.clearTimeout(midnight);
  midnight = window.setTimeout(refresh, dayMs - (Date.now() + moscowOffset) % dayMs + 50);
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  if (listeners.size === 1) {
    document.addEventListener("visibilitychange", refresh);
    refresh();
  }
  return () => {
    listeners.delete(callback);
    if (!listeners.size) {
      window.clearTimeout(midnight);
      document.removeEventListener("visibilitychange", refresh);
    }
  };
}

// A statically generated article may outlive the campaign. Do not cache a dated
// discount in the HTML. All cards and rows share a single clock.
const initialDays: ReturnType<typeof labDays> = [];
const serverDays = () => initialDays;
let cachedDay = 0;
let cachedDays = initialDays;
function currentDays() {
  const today = clinicDay();
  if (today !== cachedDay) {
    cachedDay = today;
    cachedDays = labDays(today);
  }
  return cachedDays;
}

function useLabDays() {
  return useSyncExternalStore(subscribe, currentDays, serverDays);
}

type Options =
  | { direction: OfferDirection }
  | { lab: string; price?: number }
  | { article: string; topic?: string }
  | { topic: string };

export default function ServiceOffers(props: Options & { inset?: boolean }) {
  const placement = "article" in props ? articlePlacement(props.article, props.topic)
    : "lab" in props ? labPlacement(props.lab)
    : "direction" in props ? directions[props.direction]
    : Object.hasOwn(directions, props.topic) ? directions[props.topic as OfferDirection] : undefined;
  if (!placement) return null;
  return <Offers placement={placement} price={"price" in props ? props.price : undefined}
    inset={props.inset || "lab" in props} />;
}

function Offers({ placement, price, inset }: { placement: Placement; price?: number; inset: boolean }) {
  const [selected, setSelected] = useState("");
  const [testId, setTestId] = useState("");
  const [date, setDate] = useState(0);
  const days = useLabDays();
  const day = days.find(d => d.time === date) ?? days[0];
  const packages = placement.kdl === "all" ? KDL_OFFERS
    : placement.kdl?.map(id => KDL_OFFERS.find(item => item.id === id)!) ?? [];
  const test = packages.find(item => item.id === testId) ?? packages[0];
  const pediatric = placement.children === "ultrasound" && placement.lab
    ? programs.filter(item => item.category === "ultrasound").map(item => ({ ...item, tab: "УЗИ детям" }))
    : placement.children === "ultrasound" ? scans
    : programs.filter(item => placement.children === "all" || placement.children === item.category);
  const savings = price && day ? price * day.percent / 100 : 0;
  const options = [
    ...(placement.lab && day ? [{
      tab: "Анализы",
      title: `Скидка на анализы · ${day.label}`,
      price: price ? rub(price - savings) : `−${day.percent}%`,
      originalPrice: price ? rub(price) : undefined,
      summary: (price ? `Экономия ${rub(savings)} (−${day.percent}%). ` : "") +
        `По ${LAB_PROMOTION.endDate} включительно. Забор материала оплачивается отдельно. Скидки не суммируются.`,
      href: LAB_PROMOTION.href, more: "Условия акции",
    }] : []),
    ...(test ? [{
      tab: "KDL", title: test.title,
      price: rub(test.price), originalPrice: rub(test.originalPrice),
      summary: `Экономия ${rub(test.originalPrice - test.price)} за комплекс KDL. Состав и сроки уточните при записи. Скидки не суммируются.`,
      href: KDL_PROMOTION.href + "#" + test.id, booking: APPOINTMENTS_URL, more: "Об акции KDL",
    }] : []),
    ...pediatric,
  ];
  // Keep the selected program stable when dates expire or a visitor changes pages.
  const active = Math.max(0, options.findIndex(item => item.tab === selected));
  const offer = options[active];
  // Keep the fragment reachable on a direct visit before hydration.
  if (!offer) return <div id="service-offers" className={s.anchor} aria-hidden="true" />;
  const title = placement.children && !placement.lab ? "Акции для детей"
    : placement.children ? "Акции клиники" : "Акции на анализы";

  return (
    <div className={inset ? `${s.placement} ${s.inset}` : s.placement}>
      <OfferPanel id="service-offers" title={title} tabs={options.map(item => item.tab)}
        active={active} onSelect={index => setSelected(options[index].tab)} offer={offer}>
        {offer.tab === "Анализы" && (
          <div className={s.calendar} role="group" aria-label="Ближайшие дни со скидкой">
            {days.map(item => (
              <button key={item.time} type="button" aria-pressed={day.time === item.time}
                aria-label={`${item.fullLabel}, скидка ${item.percent}%`} onClick={() => setDate(item.time)}>
                <span>{item.weekday}, {item.number}</span><b>−{item.percent}%</b>
              </button>
            ))}
          </div>
        )}
        {offer.tab === "KDL" && packages.length > 1 && (
          <label className={s.package}>Выберите комплекс
            <select value={test.id} onChange={event => setTestId(event.target.value)}>
              {packages.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
            </select>
          </label>
        )}
      </OfferPanel>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className={s.badge}><GiftIcon />{children}</span>;
}

export function ArticleOfferBadge({ url, direction }: { url: string; direction?: string }) {
  const placement = articlePlacement(url.split("/").pop()!, direction);
  const days = useLabDays();
  if (placement?.children) return <Badge>Акции для детей</Badge>;
  if (placement?.lab && days.length) return <Badge>Акция на анализы</Badge>;
  return placement?.kdl ? <Badge>Комплексы KDL</Badge> : null;
}

export function LabOfferBadge({ name, linked = false, short = false }: { name: string; linked?: boolean; short?: boolean }) {
  const days = useLabDays();
  if (!days.length || excludedFromLabDiscount(name)) return null;
  const percent = Math.max(...days.map(day => day.percent));
  const badge = <Badge>{days.some(day => day.percent !== percent) ? "До " : "−"}{percent}%{!short && " по дням"}</Badge>;
  return linked ? <Link href={LAB_PROMOTION.href} className={s.jump} prefetch={false}>{badge}</Link> : badge;
}

export function ServiceOfferBadge({ url, short = false }: { url: string; short?: boolean }) {
  if (url === "/services/lab-tests") return <LabOfferBadge name="Анализы" short={short} />;
  if (url === "/services/pediatrics" || url === "/services/ultrasound") {
    return <Badge>{short ? "Акции" : "Акции для детей"}</Badge>;
  }
  return null;
}
