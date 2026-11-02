import { ActivityCard, mockActivities } from "@ren/entities/Activity";

 function ActivityPage() {
  return (
    <div className="grid lg:grid-cols-3 w-full gap-4 sm:grid-cols-2 ">
      {mockActivities.map((activity) => (
        <ActivityCard {...activity}/>
      ))}
    </div>
  )
}

export const Component = ActivityPage