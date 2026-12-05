import { useState } from "react";
import { showNotification } from "@/shared/model/notification";
import { type Session, useSessionDelete } from "@/entities/Session";

export function useSessionOptions(session: Session, summary: string) {
  const [status, setStatus] = useState("");
  const mutationDelete = useSessionDelete()
  const copy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      const message = `${label} copied to clipboard.`;
      setStatus(message);
      showNotification({
        title: "Copied to clipboard",
        message,
        type: "success",
      });
    } catch {
      const message = "Could not copy to clipboard.";
      setStatus(message);
      showNotification({
        title: "Copy failed",
        message,
        type: "error",
      });
    }
  };

  const deleteMut = async (label: string) => (
    mutationDelete.mutate(session.id),
    showNotification({
      title: ` Session was deleted  `,
      message: `Your session \" ${label} \" was deleted`,
      type: "success",
    })
  );

  return {
    status,
    copyDetails: () => {
      void copy(summary, "Session details");
    },
    copyId: () => {
      void copy(session.id, "Session ID");
    },
    deleteMut: () => deleteMut(session.title),
  };
}
