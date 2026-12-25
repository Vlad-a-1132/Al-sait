import styles from './HolidayHoursNotice.module.css';

const daysOff = [
  { day: '31', month: 'декабря' },
  { day: '1', month: 'января' },
  { day: '7', month: 'января' },
];

export default function HolidayHoursNotice() {
  return (
    <aside className={styles.notice} aria-labelledby="holiday-hours-heading">
      <div className={styles.message}>
        <span className={styles.icon} aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <rect x="5" y="7" width="22" height="21" rx="5" stroke="currentColor" strokeWidth="1.6" />
            <path d="M5 14h22M11 4v6m10-6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="m12 21 3 3 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <p className={styles.eyebrow}>Праздничный график</p>
          <h2 id="holiday-hours-heading" className={styles.heading}>В эти дни клиника не работает</h2>
          <p className={styles.description}>Пожалуйста, планируйте визит заранее.</p>
        </div>
      </div>
      <ul className={styles.dates} aria-label="Выходные дни клиники">
        {daysOff.map(({ day, month }) => (
          <li key={`${day}-${month}`} className={styles.date}>
            <span className={styles.day}>{day}</span>
            <span className={styles.month}>{month}</span>
            <span className={styles.caption}>выходной</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
