import { useState } from "react";
import { showNotification } from "@/shared/model/notification";

export function useSessionOptions(sessionId: string, summary: string) {
  const [status, setStatus] = useState("");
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

  return {
    status,
    copyDetails: () => {
      void copy(summary, "Session details");
    },
    copyId: () => {
      void copy(sessionId, "Session ID");
    },
  };
}
