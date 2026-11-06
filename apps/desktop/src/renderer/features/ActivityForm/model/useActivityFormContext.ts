import { createContext, useContext } from "react";
import type { useActivityForm } from "./useActivityForm";

export const ActivityFormContext = createContext<ReturnType<
  typeof useActivityForm
> | null>(null);

export function useActivityFormContext() {
  const context = useContext(ActivityFormContext);
  if (!context)
    throw new Error("Activity form components must be inside Form.Root.");
  return context;
}
