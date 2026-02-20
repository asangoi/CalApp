const CELL_HEIGHT = 64; // px — must match --cell-height in CSS

export default function TimeGutter() {
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="relative border-r border-gray-200 bg-white">
      {hours.map((hour) => (
        <div
          key={hour}
          className="relative flex items-start justify-end pr-3"
          style={{ height: CELL_HEIGHT }}
        >
          <span className="text-[11px] font-medium text-gray-400 -translate-y-2.5 select-none">
            {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
          </span>
        </div>
      ))}
    </div>
  );
}
