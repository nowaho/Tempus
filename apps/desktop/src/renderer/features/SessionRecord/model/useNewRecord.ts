import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useActivities } from "@/entities/Activity";
import { useSessionCreate } from "@/entities/Session";
import { showNotification } from "@/shared/model/notification";
import {
  getNewRecordDefaults,
  newRecordSchema,
  type NewRecordInput,
  type NewRecordValues,
} from "./newRecordSchema";

export function useNewRecord() {
  const [open, setOpen] = useState(false);
  const createSession = useSessionCreate();
  const { data } = useActivities();
  const activities = data?.items ?? [];

  const form = useForm<NewRecordInput, unknown, NewRecordValues>({
    resolver: zodResolver(newRecordSchema),
    mode: "onChange",
    defaultValues: getNewRecordDefaults(),
  });

  const openDialog = () => {
    form.reset(getNewRecordDefaults());
    setOpen(true);
  };

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      await createSession.mutateAsync(values);
      setOpen(false);
      form.reset(getNewRecordDefaults());
      showNotification({
        title: "Record created",
        message: values.title,
        type: "success",
      });
    } catch (error) {
      showNotification({
        title: "Could not create record",
        message: error instanceof Error ? error.message : "Unknown error",
        type: "error",
      });
    }
  });

  return {
    open,
    onOpenChange: setOpen,
    openDialog,
    form,
    activities,
    handleSubmit,
    isSubmitting: form.formState.isSubmitting || createSession.isPending,
  };
}
