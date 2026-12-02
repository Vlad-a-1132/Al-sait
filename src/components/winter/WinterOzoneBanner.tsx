import Image from 'next/image';
import styles from './WinterOzoneBanner.module.css';

const menu = [
  ['Энерджи', 'Энергия и работоспособность'],
  ['Иммуно Актив', 'Поддержка защитных сил'],
  ['Поддержка печени', 'При повышенной нагрузке'],
  ['Питание для мозга', 'Концентрация и активность'],
  ['Специальные схемы', 'Индивидуальный подбор'],
];

export default function WinterOzoneBanner() {
  return (
    <div className={styles.banner} data-winter-ozone-banner data-banner-variant="budko-1">
      <div className={styles.artwork}>
        <Image
          src="/images/seasonal/ozone-winter-budko-v1.webp"
          alt="Зимнее барное меню озонотерапии с Еленой Будко"
          fill
          priority
          unoptimized
          sizes="(max-width: 767px) calc(100vw - 64px), 548px"
          className={styles.image}
        />
      </div>
      <div className={styles.transcript}>
        <p><strong>Зимнее барное меню гастро-феи Елены Будко</strong></p>
        <p>Авторские озоновые коктейли. Сезон озонотерапии.</p>
        <ul>
          {menu.map(([title, description]) => <li key={title}><strong>{title}.</strong> {description}.</li>)}
        </ul>
        <p>Коктейли проводятся в виде капельниц. Состав и схема подбираются индивидуально.</p>
      </div>
    </div>
  );
}
