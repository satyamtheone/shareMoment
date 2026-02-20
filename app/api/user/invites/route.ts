import { NextRequest, NextResponse } from 'next/server';
import { listInvitesByOwner } from '@/lib/store';

export async function GET(request: NextRequest) {
  const ownerId = request.nextUrl.searchParams.get('ownerId');
  if (!ownerId) {
    return NextResponse.json({ invites: [] });
  }

  return NextResponse.json({ invites: await listInvitesByOwner(ownerId) });
}
