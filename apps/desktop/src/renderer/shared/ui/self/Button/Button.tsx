import type { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  onClick?: () => void
  children: React.ReactNode
  kind?: "sm" | "md" | "lg",
  version?: "black" | "white"
}

export function Button({ onClick, children, className, kind = "sm", version = "black", ...props}: ButtonProps) {
  const versionStyle = version == "white"
    ? `WhiteBtn
    ${kind == "sm" && 'px-[26px] py-[7px] text-[16px]'}
    ${kind == "md" && 'px-5 py-3'}
    ${kind == "lg" && 'px-7 py-4s text-[20px]'}`
    : `bg-[var(--custom-gray-800)] 
    ${kind == "sm" && 'px-[26px] py-[7px] text-[16px]'}
    ${kind == "md" && 'px-[26px] py-[10px] text-[16px] border border-[var(--custom-gray-400)]'}
    ${kind == "lg" && 'px-[26px] py-[7px] text-[16px]'}`
  return <button
    {...props}
    className={twMerge(`${versionStyle}
     flex flex-row items-center justify-center w-fit rounded-2xl`, className)}
    onClick={onClick}>
    {children}
  </button>
}
