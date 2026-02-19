'use client';

interface InviteActionsProps {
  shareUrl: string;
}

export function InviteActions({ shareUrl }: InviteActionsProps) {
  const whatsappLink = `https://wa.me/?text=${encodeURIComponent(`You're invited: ${shareUrl}`)}`;

  return (
    <div style={{ marginTop: 16, display: 'grid', gap: 10 }}>
      <a
        href={whatsappLink}
        target="_blank"
        style={{ background: '#16a34a', color: 'white', padding: 14, textAlign: 'center', borderRadius: 16, textDecoration: 'none' }}
        rel="noreferrer"
      >
        Share on WhatsApp
      </a>
      <button
        onClick={async () => navigator.clipboard.writeText(shareUrl)}
        style={{ border: '1px solid #cbd5e1', background: 'white', padding: 14, borderRadius: 16 }}
      >
        Copy Link
      </button>
      <a
        href={`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        style={{ border: '1px solid #cbd5e1', background: 'white', padding: 14, borderRadius: 16, textAlign: 'center', textDecoration: 'none', color: '#0f172a' }}
        rel="noreferrer"
      >
        Open QR Code
      </a>
    </div>
  );
}
