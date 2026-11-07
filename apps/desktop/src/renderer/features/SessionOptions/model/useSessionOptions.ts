import { useState } from "react";

export function useSessionOptions(sessionId: string, summary: string) {
  const [status, setStatus] = useState("");
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied to clipboard.");
    } catch {
      setStatus("Could not copy to clipboard.");
    }
  };

  return {
    status,
    copyDetails: () => {
      void copy(summary);
    },
    copyId: () => {
      void copy(sessionId);
    },
  };
}
