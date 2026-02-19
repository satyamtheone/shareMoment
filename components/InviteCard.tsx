import { InviteData } from '@/lib/types';
import styles from './invite.module.css';

export function InviteCard({ invite }: { invite: InviteData }) {
  return (
    <article className={`${styles.card} ${styles[invite.template.toLowerCase()]}`}>
      <p className={styles.kicker}>You&apos;re invited</p>
      <h2 className={styles.title}>{invite.title}</h2>
      <div className={styles.meta}>
        <p>📅 {invite.date}</p>
        <p>⏰ {invite.time}</p>
        <p>📍 {invite.location}</p>
      </div>
      {invite.image ? <img src={invite.image} alt={invite.title} className={styles.image} /> : null}
      {invite.description ? <p className={styles.description}>{invite.description}</p> : null}
    </article>
  );
}
