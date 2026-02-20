'use client';

import { format, isSameDay, addWeeks, subWeeks, startOfWeek, addDays } from 'date-fns';

interface WeekHeaderProps {
  weekStart: Date;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onNewEvent: () => void;
}

export default function WeekHeader({ weekStart, onPrev, onNext, onToday, onNewEvent }: WeekHeaderProps) {
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const monthLabel = format(weekStart, 'MMMM yyyy');

  return (
    <div className="sticky top-0 z-20">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          {/* Calendar icon */}
          <div className="bg-white/20 rounded-xl p-2">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-white font-bold text-xl leading-none">Calendar</h1>
            <p className="text-indigo-200 text-sm mt-0.5">{monthLabel}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Nav buttons */}
          <div className="flex items-center gap-1 bg-white/15 rounded-xl p-1">
            <button
              onClick={onPrev}
              className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
              aria-label="Previous week"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={onToday}
              className="px-3 py-1.5 text-white text-sm font-medium hover:bg-white/20 rounded-lg transition-colors"
            >
              Today
            </button>
            <button
              onClick={onNext}
              className="p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
              aria-label="Next week"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* New event button */}
          <button
            onClick={onNewEvent}
            className="flex items-center gap-2 bg-white text-indigo-700 font-semibold px-4 py-2 rounded-xl hover:bg-indigo-50 transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            New Event
          </button>
        </div>
      </div>

      {/* Day columns header */}
      <div className="calendar-grid bg-white border-b border-gray-200 shadow-sm">
        {/* Gutter spacer */}
        <div className="border-r border-gray-200" />
        {days.map((day) => {
          const isToday = isSameDay(day, today);
          return (
            <div
              key={day.toISOString()}
              className={`py-3 text-center border-r border-gray-200 last:border-r-0 ${isToday ? 'bg-indigo-50' : ''}`}
            >
              <p className={`text-xs font-semibold uppercase tracking-widest ${isToday ? 'text-indigo-500' : 'text-gray-400'}`}>
                {format(day, 'EEE')}
              </p>
              <div className={`mx-auto mt-1 w-9 h-9 flex items-center justify-center rounded-full text-sm font-bold transition-colors
                ${isToday
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-300'
                  : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {format(day, 'd')}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
