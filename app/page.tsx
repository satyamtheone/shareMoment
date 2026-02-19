import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="app-shell" style={{ padding: 24, display: 'grid', placeItems: 'center' }}>
      <section style={{ textAlign: 'center', maxWidth: 340 }}>
        <h1 style={{ fontSize: 42, marginBottom: 12 }}>Create your event page in 60 seconds</h1>
        <p style={{ marginBottom: 24, color: '#475569' }}>No design skills needed</p>
        <Link
          href="/create"
          style={{
            display: 'inline-block',
            background: '#7C3AED',
            color: 'white',
            textDecoration: 'none',
            padding: '14px 22px',
            borderRadius: 18,
            fontWeight: 600
          }}
        >
          Create Invite
        </Link>
      </section>
    </main>
  );
}
