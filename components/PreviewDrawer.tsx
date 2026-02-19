'use client';

import { InviteData } from '@/lib/types';
import { InviteCard } from './InviteCard';
import styles from './invite.module.css';

interface PreviewDrawerProps {
  open: boolean;
  invite: InviteData;
  onClose: () => void;
}

export function PreviewDrawer({ open, invite, onClose }: PreviewDrawerProps) {
  return (
    <>
      <div
        className={`${styles.overlay} ${open ? styles.overlayShown : styles.overlayHidden}`}
        onClick={onClose}
      />
      <section className={`${styles.drawer} ${open ? styles.drawerOpen : styles.drawerClosed}`}>
        <div className={styles.handle} />
        <p className={styles.hint}>Swipe down / tap outside to close</p>
        <div className={styles.scroll}>
          <InviteCard invite={invite} />
        </div>
      </section>
    </>
  );
}
