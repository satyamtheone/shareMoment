'use client';

import { ChangeEvent, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PreviewDrawer } from '@/components/PreviewDrawer';
import { templates } from '@/lib/templates';
import { InviteData, InviteTemplate } from '@/lib/types';

const initialData: InviteData = {
  title: 'Satyam & Aisha Wedding',
  date: '2026-02-14',
  time: '19:30',
  location: 'Grand Palace, Jaipur',
  image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
  description: 'Celebrate our special day with dinner, music, and joy.',
  template: 'Minimal'
};

export default function CreatePage() {
  const [form, setForm] = useState<InviteData>(initialData);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const canGenerate = useMemo(() => form.title && form.date && form.location, [form]);

  const update = (key: keyof InviteData, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const onImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update('image', reader.result as string);
    reader.readAsDataURL(file);
  };

  const generateLink = async () => {
    setLoading(true);
    const ownerId = localStorage.getItem('ownerId') ?? `guest-${crypto.randomUUID()}`;
    localStorage.setItem('ownerId', ownerId);

    const response = await fetch('/api/invites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, ownerId })
    });

    const data = await response.json();
    setLoading(false);

    if (response.ok) {
      router.push(`/invite/${data.slug}?ownerId=${ownerId}`);
    }
  };

  return (
    <main className="app-shell" style={{ paddingBottom: 90 }}>
      <header style={{ padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={() => router.back()} style={{ border: 0, background: 'transparent', fontSize: 20 }}>←</button>
        <h1 style={{ margin: 0, fontSize: 28 }}>Create Invite</h1>
        <button onClick={() => setPreviewOpen(true)} style={{ border: 0, background: 'transparent', fontSize: 20 }}>👁️</button>
      </header>

      <div style={{ padding: '0 16px' }}>
        <p style={{ marginBottom: 8, fontWeight: 600 }}>Template</p>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 10 }}>
          {templates.map((template) => (
            <button
              key={template}
              onClick={() => update('template', template as InviteTemplate)}
              style={{
                border: form.template === template ? '2px solid #7C3AED' : '1px solid #cbd5e1',
                borderRadius: 999,
                padding: '8px 14px',
                background: 'white',
                whiteSpace: 'nowrap'
              }}
            >
              {template}
            </button>
          ))}
        </div>

        <form style={{ display: 'grid', gap: 12 }}>
          {[
            ['Title', 'title', 'text'],
            ['Date', 'date', 'date'],
            ['Time', 'time', 'time'],
            ['Location', 'location', 'text']
          ].map(([label, key, type]) => (
            <label key={key} style={{ display: 'grid', gap: 6 }}>
              <span>{label}</span>
              <input
                type={type}
                value={form[key as keyof InviteData] as string}
                onChange={(event) => update(key as keyof InviteData, event.target.value)}
                style={{ padding: 12, borderRadius: 14, border: '1px solid #cbd5e1' }}
              />
            </label>
          ))}

          <label style={{ display: 'grid', gap: 6 }}>
            <span>Image upload</span>
            <input type="file" accept="image/*" onChange={onImageUpload} />
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span>Description (optional)</span>
            <textarea
              value={form.description}
              onChange={(event) => update('description', event.target.value)}
              rows={4}
              style={{ padding: 12, borderRadius: 14, border: '1px solid #cbd5e1' }}
            />
          </label>
        </form>
      </div>

      <div
        style={{
          position: 'fixed',
          bottom: 0,
          width: 'min(520px, 100%)',
          background: 'white',
          borderTop: '1px solid #e2e8f0',
          padding: 14
        }}
      >
        <button
          onClick={generateLink}
          disabled={!canGenerate || loading}
          style={{
            width: '100%',
            border: 0,
            borderRadius: 18,
            background: '#7C3AED',
            color: 'white',
            padding: 14,
            fontWeight: 700,
            opacity: !canGenerate || loading ? 0.65 : 1
          }}
        >
          {loading ? 'Generating...' : 'Generate Link'}
        </button>
      </div>

      <PreviewDrawer open={previewOpen} invite={form} onClose={() => setPreviewOpen(false)} />
    </main>
  );
}
