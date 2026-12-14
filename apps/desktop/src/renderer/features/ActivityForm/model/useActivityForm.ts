import { useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Activity } from "@/entities/Activity";
import { activityFormSchema, type FormValues } from "./activityFormSchema";

export interface ActivityFormProps {
  onSubmit?: (data: FormValues) => void | Promise<void>;
  activity?: Activity;
}

export function useActivityForm({ onSubmit, activity }: ActivityFormProps) {
  const id = useId();
  const form = useForm<FormValues>({
    resolver: zodResolver(activityFormSchema),
    defaultValues: {
      name: activity?.name ?? "",
      icon: activity?.icon ?? "Lightning",
      color: activity?.color ?? "#3B82F6",
      description: activity?.description ?? "",
      plannedMinutes: activity?.plannedMinutes ?? 60,
    },
  });
  const { errors, isSubmitting } = form.formState;
  const handleSubmit = form.handleSubmit(async (data) => {
    if (onSubmit) await onSubmit(data);
    else console.log(data);
  });
  return {
    id,
    form,
    errors,
    isSubmitting,
    handleSubmit,
    isEdit: Boolean(activity),
  };
}
