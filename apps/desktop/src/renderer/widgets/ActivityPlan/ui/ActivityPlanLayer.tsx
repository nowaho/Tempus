
export function ActivityPlanLayer({children, className = ""}: {children: React.ReactNode; className?: string}) {
  return (
    <div className={`flex w-[600px] max-w-full shrink-0 flex-col gap-4 p-4 sm:gap-[25px] sm:p-[30px] ${className}`}>
      {children}
    </div>
  )
}
