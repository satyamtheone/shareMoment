'use client';

import { useRef } from 'react';
import { InviteData } from '@/lib/types';
import { InviteCard } from './InviteCard';
import styles from './invite.module.css';

interface PreviewDrawerProps {
  open: boolean;
  invite: InviteData;
  onClose: () => void;
}

export function PreviewDrawer({ open, invite, onClose }: PreviewDrawerProps) {
  const touchStartY = useRef<number | null>(null);

  return (
    <>
      <div
        className={`${styles.overlay} ${open ? styles.overlayShown : styles.overlayHidden}`}
        onClick={onClose}
      />
      <section
        className={`${styles.drawer} ${open ? styles.drawerOpen : styles.drawerClosed}`}
        onTouchStart={(event) => {
          touchStartY.current = event.touches[0]?.clientY ?? null;
        }}
        onTouchEnd={(event) => {
          if (touchStartY.current === null) return;
          const endY = event.changedTouches[0]?.clientY ?? touchStartY.current;
          if (endY - touchStartY.current > 80) onClose();
          touchStartY.current = null;
        }}
      >
        <div className={styles.handle} />
        <p className={styles.hint}>Swipe down / tap outside to close</p>
        <div className={styles.scroll}>
          <InviteCard invite={invite} />
        </div>
      </section>
    </>
  );
}
