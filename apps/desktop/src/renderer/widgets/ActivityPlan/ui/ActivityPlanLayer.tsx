
export function ActivityPlanLayer({children}: {children: React.ReactNode}) {
  return (
    <div className="w-[450px] flex flex-col gap-[25px] p-10 c-border-t c-border-r">
      {children}
    </div>
  )
}