import { InviteTemplate } from './types';

export const templates: InviteTemplate[] = ['Minimal', 'Glass', 'White', 'Neon'];

export const templateClasses: Record<InviteTemplate, string> = {
  Minimal: 'bg-slate-900 text-white',
  Glass: 'bg-gradient-to-br from-violet-700/90 to-fuchsia-600/90 text-white backdrop-blur',
  White: 'bg-white text-slate-900 border border-slate-200',
  Neon: 'bg-[#0F172A] text-cyan-300 border border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.25)]'
};
