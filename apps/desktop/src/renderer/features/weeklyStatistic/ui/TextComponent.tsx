export function WeeklyStatisticTitle({ text }: { text: string }) {
  return <p className="boardsTitle">{text}</p>;
}

export function WeeklyAverage({ time }: { time: string }) {
  return (
    <div className="flex flex-col">
      <p className="text-[var(--custom-gray-400)]">Average / day</p>
      <p className="text-[24px]">{time}</p>
    </div>
  );
}

export function BestActive({ date, hours }: { date: string; hours: string }) {
  return (
    <div className="flex flex-row items-center gap-[20px]">
      <div className="flex flex-col">
        <p className="text-[var(--custom-gray-400)] text-center">Best day</p>
        <p className="text-[24px]">{date}</p>
      </div>
      <span className="text-[24px] text-[var(--custom-gray-400)] h-fit">
        {hours}
      </span>
    </div>
  );
}
