// Contas simples sobre o histórico de cargas de exemplo.
import { loadHistory } from './studentWorkouts.mock';
import type { LoadSession } from './student.types';

export type LoadPeriod = '4w' | '3m' | 'all';

const DAY = 24 * 60 * 60 * 1000;
const toTime = (iso: string) => new Date(`${iso}T12:00:00`).getTime();

/**
 * Sessões do período, da mais antiga para a mais recente.
 * O período conta a partir da sessão mais recente (os dados são de exemplo,
 * então não dependem da data de hoje).
 */
export const sessionsInPeriod = (exerciseId: string, period: LoadPeriod): LoadSession[] => {
  const all = loadHistory[exerciseId] ?? [];
  if (all.length === 0) return [];
  const latest = toTime(all[0].date);
  const days = period === '4w' ? 28 : period === '3m' ? 92 : Infinity;
  return all.filter((s) => latest - toTime(s.date) <= days * DAY).reverse();
};

/** Atual, inicial e ganho (em kg) dentro de uma lista ordenada da mais antiga para a mais recente. */
export const loadStats = (sessions: LoadSession[]) => {
  if (sessions.length === 0) return null;
  const first = sessions[0].maxKg;
  const last = sessions[sessions.length - 1].maxKg;
  return { current: last, initial: first, gain: last - first };
};

/** "28/12" a partir de AAAA-MM-DD. */
export const shortDate = (iso: string) => {
  const [, m, d] = iso.split('-');
  return `${d}/${m}`;
};
