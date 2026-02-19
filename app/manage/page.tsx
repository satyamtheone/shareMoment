'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { InviteRecord } from '@/lib/types';

export default function ManagePage() {
  const [invites, setInvites] = useState<InviteRecord[]>([]);
  const ownerId = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('ownerId') || localStorage.getItem('ownerId') || '' : '';

  const load = async () => {
    if (!ownerId) return;
    const response = await fetch(`/api/user/invites?ownerId=${ownerId}`);
    const data = await response.json();
    setInvites(data.invites || []);
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (slug: string) => {
    await fetch(`/api/invites/${slug}?ownerId=${ownerId}`, { method: 'DELETE' });
    await load();
  };

  return (
    <main className="app-shell" style={{ padding: 16 }}>
      <h1 style={{ marginTop: 4 }}>My pre-made templates</h1>
      <p style={{ color: '#475569' }}>You can reshare or delete. Editing is disabled by design.</p>
      <div style={{ display: 'grid', gap: 12 }}>
        {invites.map((invite) => (
          <article key={invite.slug} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 16, padding: 14 }}>
            <h2 style={{ margin: 0 }}>{invite.title}</h2>
            <p style={{ margin: '6px 0', color: '#475569', fontSize: 14 }}>{invite.date} • {invite.time}</p>
            <div style={{ display: 'flex', gap: 8 }}>
              <Link href={`/invite/${invite.slug}?ownerId=${ownerId}`} style={{ color: '#7C3AED', fontWeight: 600 }}>
                Reshare
              </Link>
              <button onClick={() => remove(invite.slug)} style={{ border: 0, background: '#fee2e2', color: '#991b1b', borderRadius: 10, padding: '6px 10px' }}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
