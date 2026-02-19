import { NextRequest, NextResponse } from 'next/server';
import { createInvite } from '@/lib/store';
import { InviteData } from '@/lib/types';

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as InviteData & { ownerId?: string };

  if (!payload.title || !payload.date || !payload.location) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const ownerId = payload.ownerId ?? `guest-${crypto.randomUUID()}`;

  const invite = createInvite(
    {
      title: payload.title,
      date: payload.date,
      time: payload.time,
      location: payload.location,
      image: payload.image,
      description: payload.description,
      template: payload.template
    },
    ownerId
  );

  return NextResponse.json({ slug: invite.slug, ownerId });
}
