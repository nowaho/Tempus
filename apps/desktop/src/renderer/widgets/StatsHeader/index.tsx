import { StatsCard } from "@ren/entities/statistic/ui";
import { Icon } from "@ren/shared/ui/Icon";

const cards = [
  {
    icon: <Icon name="CurrentTime" />,
    title: "Time today",
    contain: "3h 25m",
    className: "c-border-r",
  },
  {
    icon: <Icon name="fire"/>,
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