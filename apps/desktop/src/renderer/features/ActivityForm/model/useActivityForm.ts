import { useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { activityFormSchema, type FormValues } from "./activityFormSchema";

export interface ActivityFormProps {
  onSubmit?: (data: FormValues) => void | Promise<void>;
}

export function useActivityForm({ onSubmit }: ActivityFormProps) {
  const id = useId();
  const form = useForm<FormValues>({
    resolver: zodResolver(activityFormSchema),
    defaultValues: {
      name: "",
      icon: "Lightning",
      color: "#3B82F6",
      description: "",
      plannedMinutes: 60,
    },
  });
  const { errors, isSubmitting } = form.formState;
  const handleSubmit = form.handleSubmit(async (data) => {
    if (onSubmit) await onSubmit(data);
    else console.log(data);
  });
  return { id, form, errors, isSubmitting, handleSubmit };
}
