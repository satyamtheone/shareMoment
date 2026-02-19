export type InviteTemplate = 'Minimal' | 'Glass' | 'White' | 'Neon';

export interface InviteData {
  title: string;
  date: string;
  time: string;
  location: string;
  image: string;
  description?: string;
  template: InviteTemplate;
}

export interface InviteRecord extends InviteData {
  slug: string;
  createdAt: string;
  ownerId: string;
}
