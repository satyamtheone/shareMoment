'use client';

export function AuthPanel() {
  return (
    <section style={{ marginTop: 24, padding: 16, borderRadius: 18, background: '#f8fafc' }}>
      <h2 style={{ marginTop: 0 }}>Login flow</h2>
      <p style={{ color: '#475569', fontSize: 14 }}>
        Continue as guest or sign in with Google (mock button) to keep managing your templates.
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={() => localStorage.setItem('authMode', 'guest')}
          style={{ border: 0, background: '#e2e8f0', borderRadius: 12, padding: '10px 12px' }}
        >
          Skip login
        </button>
        <button
          onClick={() => localStorage.setItem('authMode', 'google')}
          style={{ border: 0, background: '#7C3AED', color: 'white', borderRadius: 12, padding: '10px 12px' }}
        >
          Continue with Google
        </button>
      </div>
    </section>
  );
}
