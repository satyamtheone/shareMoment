import type { Metadata } from 'next';
import Link from 'next/link';
import { InviteCard } from '@/components/InviteCard';
import { getInvite } from '@/lib/store';
import { InviteActions } from '@/components/InviteActions';
import { AuthPanel } from '@/components/AuthPanel';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const invite = await getInvite(params.slug);
  if (!invite) {
    return { title: 'Invite not found' };
  }

  return {
    title: `${invite.title} | ShareMoment`,
    description: `${invite.date} • ${invite.time} • ${invite.location}`,
    openGraph: {
      title: invite.title,
      description: invite.description || 'You are invited 🎉',
      images: invite.image ? [{ url: invite.image }] : undefined
    },
    twitter: {
      card: 'summary_large_image',
      title: invite.title,
      description: invite.description || 'You are invited 🎉',
      images: invite.image ? [invite.image] : undefined
    }
  };
}

export default async function InvitePage({
  params,
  searchParams
}: {
  params: { slug: string };
  searchParams: { ownerId?: string };
}) {
  const invite = await getInvite(params.slug);

  if (!invite) {
    return (
      <main className="app-shell" style={{ padding: 24 }}>
        <h1>Invite not found</h1>
        <p>This invite may have been deleted.</p>
      </main>
    );
  }

  const shareUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/invite/${invite.slug}`;

  return (
    <main className="app-shell" style={{ padding: 16 }}>
      <h1 style={{ marginTop: 4, marginBottom: 12, textAlign: 'center', fontSize: 30 }}>Your invite is ready 🎉</h1>
      <InviteCard invite={invite} />
      <InviteActions shareUrl={shareUrl} />
      <AuthPanel />
      <Link
        href={`/manage?ownerId=${searchParams.ownerId ?? invite.ownerId}`}
        style={{ display: 'inline-block', marginTop: 18, color: '#7C3AED', fontWeight: 600 }}
      >
        View my pre-made templates →
      </Link>
    </main>
  );
}
