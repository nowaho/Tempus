import type { ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string
  onClick?: () => void
  children: React.ReactNode
  kind?: "sm" | "md" | "lg"
}

export function Button({className = '', onClick, children, kind = "sm"}: ButtonProps) {
  return <button
    className={`${className} 
    bg-[var(--custom-gray-800)] 
    ${kind == "sm" && 'px-[26px] py-[7px] text-[16px]'}
    ${kind == "md" && 'px-[26px] py-[10px] text-[16px] bg-[var(--custom-gray-800)] border border-[var(--custom-gray-400)]'}
    ${kind == "lg" && 'px-[26px] py-[7px] text-[16px]'}
     flex flex-row items-center  justify-center w-fit rounded-2xl`}
    onClick={onClick}>
    {children}
  </button>
}