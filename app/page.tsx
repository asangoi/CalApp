'use client';

import { useState } from 'react';
import { startOfWeek, addWeeks, subWeeks, format } from 'date-fns';
import { CalendarEvent } from './types/event';
import WeekHeader from './components/WeekHeader';
import WeekCalendar from './components/WeekCalendar';
import CreateEventModal from './components/CreateEventModal';

// Seed with a few sample events relative to today
function makeSeedEvents(): CalendarEvent[] {
  const today = format(new Date(), 'yyyy-MM-dd');
  const [y, m, d] = today.split('-').map(Number);
  const pad = (n: number) => String(n).padStart(2, '0');

  const yesterday = new Date(y, m - 1, d - 1);
  const tomorrow  = new Date(y, m - 1, d + 1);
  const yStr = `${yesterday.getFullYear()}-${pad(yesterday.getMonth() + 1)}-${pad(yesterday.getDate())}`;
  const tStr = `${tomorrow.getFullYear()}-${pad(tomorrow.getMonth() + 1)}-${pad(tomorrow.getDate())}`;

  return [
    {
      id: '1',
      title: 'Team Standup',
      date: today,
      startTime: '09:00',
      endTime: '09:30',
      color: 'sky',
      description: 'Daily sync with the engineering team',
    },
    {
      id: '2',
      title: 'Design Review',
      date: today,
      startTime: '14:00',
      endTime: '15:00',
      color: 'violet',
      description: 'Review new UI mockups',
    },
    {
      id: '3',
      title: 'Lunch with Alex',
      date: tStr,
      startTime: '12:30',
      endTime: '13:30',
      color: 'emerald',
    },
    {
      id: '4',
      title: 'Sprint Planning',
      date: yStr,
      startTime: '10:00',
      endTime: '11:30',
      color: 'amber',
      description: 'Plan next two-week sprint',
    },
  ];
}

export default function Home() {
  const [events,        setEvents]        = useState<CalendarEvent[]>(makeSeedEvents);
  const [weekStart,     setWeekStart]     = useState<Date>(() => startOfWeek(new Date(), { weekStartsOn: 0 }));
  const [isModalOpen,   setIsModalOpen]   = useState(false);
  const [prefilledDate, setPrefilledDate] = useState<string | undefined>();
  const [prefilledTime, setPrefilledTime] = useState<string | undefined>();

  const goToPrev  = () => setWeekStart((w) => subWeeks(w, 1));
  const goToNext  = () => setWeekStart((w) => addWeeks(w, 1));
  const goToToday = () => setWeekStart(startOfWeek(new Date(), { weekStartsOn: 0 }));

  const openNewEvent = () => {
    setPrefilledDate(undefined);
    setPrefilledTime(undefined);
    setIsModalOpen(true);
  };

  const openWithPrefill = (date: string, time: string) => {
    setPrefilledDate(date);
    setPrefilledTime(time);
    setIsModalOpen(true);
  };

  const handleSave = (eventData: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...eventData,
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    };
    setEvents((prev) => [...prev, newEvent]);
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ background: '#f8f9fe' }}>
      <WeekHeader
        weekStart={weekStart}
        onPrev={goToPrev}
        onNext={goToNext}
        onToday={goToToday}
        onNewEvent={openNewEvent}
      />

      <WeekCalendar
        weekStart={weekStart}
        events={events}
        onCellClick={openWithPrefill}
      />

      <CreateEventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        prefilledDate={prefilledDate}
        prefilledTime={prefilledTime}
      />
    </div>
  );
}
