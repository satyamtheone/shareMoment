import { NextRequest, NextResponse } from 'next/server';
import { deleteInvite } from '@/lib/store';

export async function DELETE(request: NextRequest, { params }: { params: { slug: string } }) {
  const ownerId = request.nextUrl.searchParams.get('ownerId');
  if (!ownerId) {
    return NextResponse.json({ error: 'ownerId required' }, { status: 400 });
  }

  const ok = await deleteInvite(params.slug, ownerId);
  if (!ok) {
    return NextResponse.json({ error: 'Invite not found' }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
