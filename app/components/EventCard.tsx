import { CalendarEvent, EVENT_COLORS } from '../types/event';

const CELL_HEIGHT = 64; // px per hour

function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

interface EventCardProps {
  event: CalendarEvent;
}

export default function EventCard({ event }: EventCardProps) {
  const startMin = timeToMinutes(event.startTime);
  const endMin   = timeToMinutes(event.endTime);
  const durationMin = Math.max(endMin - startMin, 30); // minimum 30 min height

  const top    = (startMin / 60) * CELL_HEIGHT;
  const height = (durationMin / 60) * CELL_HEIGHT;

  const colors = EVENT_COLORS[event.color];

  const formatTime = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    const suffix = h < 12 ? 'AM' : 'PM';
    const hour   = h % 12 || 12;
    return `${hour}${m > 0 ? `:${String(m).padStart(2, '0')}` : ''} ${suffix}`;
  };

  return (
    <div
      className="absolute left-1 right-1 rounded-lg border-l-4 px-2 py-1 overflow-hidden
                 cursor-pointer transition-all duration-150 hover:scale-[1.02] hover:shadow-md hover:z-10"
      style={{
        top,
        height,
        backgroundColor: colors.light,
        borderLeftColor: colors.border.replace('border-', ''),
        // Use inline style for border color derived from Tailwind class name
        borderLeft: `4px solid`,
        borderColor: getBorderColor(event.color),
      }}
      title={event.title}
    >
      <p className={`text-xs font-bold truncate ${colors.text}`}>{event.title}</p>
      {height >= 40 && (
        <p className={`text-[10px] ${colors.text} opacity-80 mt-0.5`}>
          {formatTime(event.startTime)} – {formatTime(event.endTime)}
        </p>
      )}
      {height >= 72 && event.description && (
        <p className={`text-[10px] ${colors.text} opacity-60 mt-1 line-clamp-2`}>
          {event.description}
        </p>
      )}
    </div>
  );
}

function getBorderColor(color: string): string {
  const map: Record<string, string> = {
    violet:  '#8b5cf6',
    rose:    '#f43f5e',
    sky:     '#0ea5e9',
    emerald: '#10b981',
    amber:   '#f59e0b',
    pink:    '#ec4899',
  };
  return map[color] ?? '#8b5cf6';
}
