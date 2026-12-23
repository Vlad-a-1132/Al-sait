export type Rates = Partial<Record<number, number>>;

// Use UTC for arithmetic on calendar dates, independently of the visitor's time zone.
export function calendarDate(value: string) {
  const [day, month, year] = value.split('.').map(Number);
  return Date.UTC(year, month - 1, day);
}

export const WEEK = 7 * 86400000;
const weekdays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const shortDate = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const fullDate = new Intl.DateTimeFormat('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });

export function visitDay(time: number, rates: Rates, end: number) {
  const date = new Date(time);
  const index = date.getUTCDay();
  const percent = time <= end ? rates[index] ?? 0 : 0;
  return {
    time, percent, weekday: weekdays[index], number: date.getUTCDate(),
    label: shortDate.format(date), fullLabel: fullDate.format(date),
  };
}

export function visitWeek(first: number, rates: Rates, end: number) {
  return Array.from({ length: 7 }, (_, index) => visitDay(first + index * 86400000, rates, end));
}
