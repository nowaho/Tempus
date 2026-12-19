export function WeeklyStatisticTitle({ text }: { text: string }) {
  return <p className="boardsTitle">{text}</p>;
}

export function WeeklyAverage({ time }: { time: string }) {
  return (
    <div className="flex min-w-0 flex-col">
      <p className="text-[var(--foreground-secondary)]">Average / day</p>
      <p className="text-[20px] sm:text-[24px]">{time}</p>
    </div>
  );
}

export function BestActive({ date, hours }: { date: string; hours: string }) {
  return (
    <div className="flex min-w-0 flex-row items-center gap-3 sm:gap-[20px]">
      <div className="flex min-w-0 flex-col">
        <p className="text-[var(--foreground-secondary)] text-center">Best day</p>
        <p className="text-[20px] break-words sm:text-[24px]">{date}</p>
      </div>
      <span className="h-fit shrink-0 text-[20px] text-[var(--foreground-secondary)] sm:text-[24px]">
        {hours}
      </span>
    </div>
  );
}
