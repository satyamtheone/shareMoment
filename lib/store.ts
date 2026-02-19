import { InviteData, InviteRecord } from './types';

type StoreType = {
  invites: Map<string, InviteRecord>;
};

const globalStore = globalThis as typeof globalThis & { inviteStore?: StoreType };

const store = globalStore.inviteStore ?? {
  invites: new Map<string, InviteRecord>()
};

globalStore.inviteStore = store;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 40);

const uniqueSlug = (title: string) => {
  const base = slugify(title) || 'event';
  const random = Math.random().toString(36).slice(2, 7);
  return `${base}-${random}`;
};

export const createInvite = (data: InviteData, ownerId: string) => {
  const slug = uniqueSlug(data.title);
  const invite: InviteRecord = {
    ...data,
    slug,
    ownerId,
    createdAt: new Date().toISOString()
  };

  store.invites.set(slug, invite);
  return invite;
};

export const getInvite = (slug: string) => store.invites.get(slug);

export const listInvitesByOwner = (ownerId: string) =>
  Array.from(store.invites.values())
    .filter((invite) => invite.ownerId === ownerId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

export const deleteInvite = (slug: string, ownerId: string) => {
  const invite = store.invites.get(slug);
  if (!invite || invite.ownerId !== ownerId) {
    return false;
  }

  return store.invites.delete(slug);
};
