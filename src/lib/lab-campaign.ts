import { LAB_PROMOTION } from "@/data/lab-promotion";
import { calendarDate, visitWeek, type Rates } from "./offer-calendar";

const start = calendarDate(LAB_PROMOTION.startDate);
const end = calendarDate(LAB_PROMOTION.endDate);
const rates: Rates = {};
for (const { weekdays, percent } of LAB_PROMOTION.discounts) {
  for (const day of weekdays) rates[day] = percent;
}

// Treat days as Moscow calendar dates, even for visitors in other time zones.
export const dayMs = 86_400_000;
export const moscowOffset = 3 * 3_600_000;
export function clinicDay(now = Date.now()) {
  return Math.floor((now + moscowOffset) / dayMs) * dayMs;
}

export function labDays(today: number) {
  if (today < start || today > end) return [];
  return visitWeek(today, rates, end).filter(day => day.time <= end && day.percent > 0);
}

export const excludedFromLabDiscount = (name: string) =>
  /(?:забор|взятие|получение|сбор)\s+(?:био)?(?:материала|образца|крови|мочи|кала|мазка|соскоба)|(?:взятие|забор)\s+\S+\s+крови|венепункци|\bKDL\b|КДЛ|по акции/iu.test(name);
