import { InviteData, InviteRecord } from './types';

const hasNetlifyContext = Boolean(process.env.NETLIFY || process.env.CONTEXT || process.env.DEPLOY_ID);

let blobModulePromise: Promise<typeof import('@netlify/blobs') | null> | null = null;

const loadBlobModule = async () => {
  if (!hasNetlifyContext) return null;
  if (!blobModulePromise) {
    blobModulePromise = import('@netlify/blobs').catch(() => null);
  }
  return blobModulePromise;
};

type StoreType = {
  invites: Map<string, InviteRecord>;
};

const globalStore = globalThis as typeof globalThis & { inviteStore?: StoreType };
const store = globalStore.inviteStore ?? { invites: new Map<string, InviteRecord>() };
globalStore.inviteStore = store;

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 40);

const uniqueSlug = (title: string) => {
  const base = slugify(title) || 'event';
  const random = Math.random().toString(36).slice(2, 7);
  return `${base}-${random}`;
};

const setInvite = async (invite: InviteRecord) => {
  const blobs = await loadBlobModule();
  if (blobs) {
    const store = blobs.getStore('invites');
    await store.setJSON(invite.slug, invite);
    return;
  }
  store.invites.set(invite.slug, invite);
};

const getInviteRecord = async (slug: string) => {
  const blobs = await loadBlobModule();
  if (blobs) {
    const store = blobs.getStore('invites');
    const invite = await store.get(slug, { type: 'json' });
    return invite as InviteRecord | null;
  }
  return store.invites.get(slug) ?? null;
};

const listByOwner = async (ownerId: string) => {
  const blobs = await loadBlobModule();
  if (blobs) {
    const store = blobs.getStore('invites');
    const invites: InviteRecord[] = [];
    for await (const { key } of store.list()) {
      const invite = (await store.get(key, { type: 'json' })) as InviteRecord | null;
      if (invite?.ownerId === ownerId) invites.push(invite);
    }
    return invites.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }

  return Array.from(store.invites.values())
    .filter((invite) => invite.ownerId === ownerId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
};

const removeInvite = async (slug: string, ownerId: string) => {
  const blobs = await loadBlobModule();
  if (blobs) {
    const store = blobs.getStore('invites');
    const invite = (await store.get(slug, { type: 'json' })) as InviteRecord | null;
    if (!invite || invite.ownerId !== ownerId) return false;
    await store.delete(slug);
    return true;
  }

  const invite = store.invites.get(slug);
  if (!invite || invite.ownerId !== ownerId) return false;
  return store.invites.delete(slug);
};

export const createInvite = async (data: InviteData, ownerId: string) => {
  const slug = uniqueSlug(data.title);
  const invite: InviteRecord = { ...data, slug, ownerId, createdAt: new Date().toISOString() };
  await setInvite(invite);
  return invite;
};

export const getInvite = async (slug: string) => getInviteRecord(slug);
export const listInvitesByOwner = async (ownerId: string) => listByOwner(ownerId);
export const deleteInvite = async (slug: string, ownerId: string) => removeInvite(slug, ownerId);
