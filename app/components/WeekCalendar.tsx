'use client';

import { addDays, format, isSameDay } from 'date-fns';
import { CalendarEvent } from '../types/event';
import TimeGutter from './TimeGutter';
import EventCard from './EventCard';
import CurrentTimeIndicator from './CurrentTimeIndicator';

const CELL_HEIGHT = 64; // px per hour
const HOURS = Array.from({ length: 24 }, (_, i) => i);

interface WeekCalendarProps {
  weekStart: Date;
  events: CalendarEvent[];
  onCellClick: (date: string, time: string) => void;
}

export default function WeekCalendar({ weekStart, events, onCellClick }: WeekCalendarProps) {
  const today = new Date();
  const days  = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const eventsForDay = (day: Date) =>
    events.filter((e) => e.date === format(day, 'yyyy-MM-dd'));

  const handleCellClick = (day: Date, hour: number) => {
    const dateStr = format(day, 'yyyy-MM-dd');
    const timeStr = `${String(hour).padStart(2, '0')}:00`;
    onCellClick(dateStr, timeStr);
  };

  return (
    <div className="flex-1 overflow-y-auto calendar-scroll">
      <div className="calendar-grid min-w-[640px]">
        {/* Time gutter */}
        <TimeGutter />

        {/* Day columns */}
        {days.map((day) => {
          const isToday = isSameDay(day, today);
          const dayEvents = eventsForDay(day);

          return (
            <div
              key={day.toISOString()}
              className={`relative border-r border-gray-200 last:border-r-0 ${isToday ? 'bg-indigo-50/40' : 'bg-white'}`}
              style={{ height: CELL_HEIGHT * 24 }}
            >
              {/* Hour grid lines */}
              {HOURS.map((hour) => (
                <div
                  key={hour}
                  className="absolute left-0 right-0 border-t border-gray-100 hover:bg-indigo-50/60 cursor-pointer transition-colors group"
                  style={{ top: hour * CELL_HEIGHT, height: CELL_HEIGHT }}
                  onClick={() => handleCellClick(day, hour)}
                >
                  {/* Half-hour line */}
                  <div className="absolute left-0 right-0 top-1/2 border-t border-dashed border-gray-100" />
                  {/* Hover hint */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <span className="text-[10px] text-indigo-400 font-medium bg-white/80 px-2 py-0.5 rounded-full">
                      + Add event
                    </span>
                  </div>
                </div>
              ))}

              {/* Current time indicator (only for today) */}
              {isToday && <CurrentTimeIndicator />}

              {/* Events */}
              {dayEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
