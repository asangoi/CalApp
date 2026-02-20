export interface CalendarEvent {
  id: string;
  title: string;
  date: string;        // "YYYY-MM-DD"
  startTime: string;   // "HH:MM" (24h)
  endTime: string;     // "HH:MM" (24h)
  color: EventColor;
  description?: string;
}

export type EventColor = 'violet' | 'rose' | 'sky' | 'emerald' | 'amber' | 'pink';

export const EVENT_COLORS: Record<EventColor, { bg: string; border: string; text: string; light: string }> = {
  violet: { bg: 'bg-violet-100', border: 'border-violet-500', text: 'text-violet-800', light: '#ede9fe' },
  rose:   { bg: 'bg-rose-100',   border: 'border-rose-500',   text: 'text-rose-800',   light: '#ffe4e6' },
  sky:    { bg: 'bg-sky-100',    border: 'border-sky-500',    text: 'text-sky-800',    light: '#e0f2fe' },
  emerald:{ bg: 'bg-emerald-100',border: 'border-emerald-500',text: 'text-emerald-800',light: '#d1fae5' },
  amber:  { bg: 'bg-amber-100',  border: 'border-amber-500',  text: 'text-amber-800',  light: '#fef3c7' },
  pink:   { bg: 'bg-pink-100',   border: 'border-pink-500',   text: 'text-pink-800',   light: '#fce7f3' },
};
