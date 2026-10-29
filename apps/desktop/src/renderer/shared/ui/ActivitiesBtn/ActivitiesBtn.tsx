export interface ActivitiesBtnProps {
  className?: string
  onClick?: () => void
  children: React.ReactNode
}

export function ActivitiesBtn({className = '', onClick, children}: ActivitiesBtnProps) {
  return <button
    className={`${className} 
    bg-[var(--custom-gray-800)] px-[26px] py-[7px] text-[16px]
     flex flex-row items-center w-fit rounded-2xl`}
    onClick={onClick}>
    {children}
  </button>
}