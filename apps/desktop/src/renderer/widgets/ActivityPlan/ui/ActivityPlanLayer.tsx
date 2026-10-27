
export function ActivityPlanLayer({children}: {children: React.ReactNode}) {
  return (
    <div className="w-full max-w-lg min-w-[400px] h-fit flex flex-col gap-[25px] p-[30px] c-border-t c-border-r ">
      {children}
    </div>
  )
}