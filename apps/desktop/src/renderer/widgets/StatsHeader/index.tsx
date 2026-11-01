import { StatsCard, type StatsCardProps } from "@ren/entities/statistic/ui";

const cards: StatsCardProps[] = [
  {
    icon: "CurrentTime",
    title: "Time today",
    contain: "3h 25m",
    className: "c-border-r",
  },
  {
    icon: "fire",
    title: "Streak",
    contain: "4",
    className: "c-border-r",
  },
  {
    title: "Focus now",
    contain: "Programming",
    className: "",
  }
]

export function StatsHeader() {
  return(
      <ul className={"grid grid-cols-3 w-full "}>
        {cards.map((item, index) => (
          <li key={index} className="w-fit">
            <StatsCard
              icon={item.icon}
              title={item.title}
              contain={item.contain}
              className={item.className}
            />
          </li>
        ))}
      </ul>
  )

}