
export function ActivityPlanLayer({children, className = ""}: {children: React.ReactNode; className?: string}) {
  return (
    <div className={`flex w-full min-w-0 shrink-0 flex-col gap-4 p-4 sm:gap-[25px] sm:p-[30px] xl:w-[520px] 2xl:w-[600px] ${className}`}>
      {children}
    </div>
  )
}
