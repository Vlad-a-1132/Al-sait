// One source of truth for the laboratory campaign across banners and promo pages.
export const LAB_PROMOTION = {
  slug: 'promo-4',
  href: '/promo/promo-4',
  title: 'Скидки на анализы',
  image: '/images/slides/lab-discount-autumn-2026.webp',
  startDate: '15.10.2026',
  endDate: '30.12.2026',
  period: '15 октября — 30 декабря 2026',
  description: 'С 15 октября по 30 декабря 2026 года: понедельник, среда и пятница — скидка 20%, воскресенье — 25%. Скидка не распространяется на забор материала.',
  exclusion: 'Скидка не распространяется на забор материала.',
  discounts: [
    { percent: 20, days: 'Понедельник, среда, пятница', shortDays: 'Пн · Ср · Пт', weekdays: [1, 3, 5] },
    { percent: 25, days: 'Воскресенье', shortDays: 'Воскресенье', weekdays: [0] },
  ],
  details: [
    'Период акции: с 15 октября по 30 декабря 2026 года включительно.',
    'Понедельник, среда и пятница — скидка 20% на анализы.',
    'Воскресенье — скидка 25% на анализы.',
    'Забор материала оплачивается отдельно, без скидки.',
    'Скидки не суммируются с другими акциями.',
  ],
};
