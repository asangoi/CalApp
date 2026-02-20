'use client';

import { useState, useEffect } from 'react';
import { CalendarEvent, EventColor, EVENT_COLORS } from '../types/event';

interface CreateEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, 'id'>) => void;
  prefilledDate?: string;
  prefilledTime?: string;
}

const COLOR_OPTIONS: EventColor[] = ['violet', 'sky', 'rose', 'emerald', 'amber', 'pink'];

const COLOR_HEX: Record<EventColor, string> = {
  violet:  '#8b5cf6',
  sky:     '#0ea5e9',
  rose:    '#f43f5e',
  emerald: '#10b981',
  amber:   '#f59e0b',
  pink:    '#ec4899',
};

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function defaultEndTime(start: string): string {
  const [h, m] = start.split(':').map(Number);
  const endH = (h + 1) % 24;
  return `${String(endH).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export default function CreateEventModal({
  isOpen, onClose, onSave, prefilledDate, prefilledTime,
}: CreateEventModalProps) {
  const [title,       setTitle]       = useState('');
  const [date,        setDate]        = useState(todayStr());
  const [startTime,   setStartTime]   = useState('09:00');
  const [endTime,     setEndTime]     = useState('10:00');
  const [color,       setColor]       = useState<EventColor>('violet');
  const [description, setDescription] = useState('');
  const [error,       setError]       = useState('');

  // Sync pre-filled values when modal opens
  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setDate(prefilledDate ?? todayStr());
      const start = prefilledTime ?? '09:00';
      setStartTime(start);
      setEndTime(defaultEndTime(start));
      setColor('violet');
      setDescription('');
      setError('');
    }
  }, [isOpen, prefilledDate, prefilledTime]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { setError('Please enter a title.'); return; }
    if (endTime <= startTime) { setError('End time must be after start time.'); return; }
    onSave({ title: title.trim(), date, startTime, endTime, color, description: description.trim() || undefined });
    onClose();
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      style={{ backgroundColor: 'rgba(15, 10, 40, 0.5)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Modal card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 rounded-lg p-1.5">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h2 className="text-white font-bold text-lg">New Event</h2>
            </div>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Event Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => { setTitle(e.target.value); setError(''); }}
              placeholder="e.g. Team standup"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-800 placeholder-gray-300
                         focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
                         transition-all text-sm"
              autoFocus
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-800
                         focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
                         transition-all text-sm"
            />
          </div>

          {/* Time row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                Start Time
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => {
                  setStartTime(e.target.value);
                  setEndTime(defaultEndTime(e.target.value));
                  setError('');
                }}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-800
                           focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
                           transition-all text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                End Time
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => { setEndTime(e.target.value); setError(''); }}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-800
                           focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
                           transition-all text-sm"
              />
            </div>
          </div>

          {/* Color picker */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Color
            </label>
            <div className="flex gap-2">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className="w-8 h-8 rounded-full transition-all hover:scale-110 active:scale-95"
                  style={{
                    backgroundColor: COLOR_HEX[c],
                    boxShadow: color === c ? `0 0 0 3px white, 0 0 0 5px ${COLOR_HEX[c]}` : 'none',
                    transform: color === c ? 'scale(1.15)' : undefined,
                  }}
                  aria-label={c}
                />
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
              Description <span className="text-gray-300 normal-case font-normal">(optional)</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add details..."
              rows={2}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-gray-800 placeholder-gray-300
                         focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
                         transition-all text-sm resize-none"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-rose-500 text-sm flex items-center gap-1.5">
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </p>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-medium text-sm
                         hover:bg-gray-50 transition-all active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600
                         text-white font-semibold text-sm shadow-md hover:shadow-lg
                         hover:from-indigo-500 hover:to-violet-500 transition-all active:scale-95"
            >
              Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
