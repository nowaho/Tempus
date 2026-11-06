
export function ActivityPlanLayer({children, className = ""}: {children: React.ReactNode; className?: string}) {
  return (
    <div className={`w-full max-w-lg min-w-[400px] h-fit flex flex-col gap-[25px] p-[30px] ${className}`}>
      {children}
    </div>
  )
}
