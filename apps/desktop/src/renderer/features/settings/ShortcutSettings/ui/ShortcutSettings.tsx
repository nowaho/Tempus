import { useCallback, useState } from "react";
import { RotateCcwIcon } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { formatShortcut, isSameShortcut } from "@/shared/lib/utils/shortcut";
import { showNotification } from "@/shared/model/notification";
import {
  DEFAULT_SHORTCUTS,
  setPreference,
  shortcutPreferenceText,
  usePreferences,
  type ShortcutAction,
  type ShortcutBinding,
} from "@/shared/model/preferences";
import { Button, PreferenceRow } from "@/shared/ui";
import { useShortcutRecorder } from "../model/useShortcutRecorder";

const SHORTCUT_ACTIONS = Object.keys(DEFAULT_SHORTCUTS) as ShortcutAction[];

export function ShortcutSettings() {
  const shortcuts = usePreferences("shortcuts");
  const [recording, setRecording] = useState<ShortcutAction | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCapture = useCallback(
    (action: ShortcutAction, shortcut: ShortcutBinding) => {
      setPreference("shortcuts", action, shortcut);
      setRecording(null);
      setError(null);
      showNotification({
        title: "Shortcut updated",
        message: `${shortcutPreferenceText[action].title}: ${formatShortcut(shortcut)}`,
        type: "success",
      });
    },
    [],
  );

  const handleCancel = useCallback(() => {
    setRecording(null);
    setError(null);
  }, []);

  useShortcutRecorder({
    recording,
    shortcuts,
    onCapture: handleCapture,
    onError: setError,
    onCancel: handleCancel,
  });

  const isDefault = SHORTCUT_ACTIONS.every((action) =>
    isSameShortcut(shortcuts[action], DEFAULT_SHORTCUTS[action]),
  );

  const resetShortcut = (action: ShortcutAction) => {
    setRecording(null);
    setError(null);
    setPreference("shortcuts", action, DEFAULT_SHORTCUTS[action]);
  };

  const resetAllShortcuts = () => {
    setRecording(null);
    setError(null);
    for (const action of SHORTCUT_ACTIONS) {
      setPreference("shortcuts", action, DEFAULT_SHORTCUTS[action]);
    }
    showNotification({
      title: "Shortcuts reset",
      message: "All shortcuts were restored to their defaults.",
      type: "success",
    });
  };

  return (
    <>
      {SHORTCUT_ACTIONS.map((action) => {
        const { title, description } = shortcutPreferenceText[action];
        const shortcut = shortcuts[action];
        const isRecording = recording === action;
        const isModified = !isSameShortcut(shortcut, DEFAULT_SHORTCUTS[action]);

        return (
          <PreferenceRow key={action} title={title} description={description}>
            {(controlProps) => (
              <div className="flex items-center gap-2">
                <Button
                  {...controlProps}
                  variant="outline"
                  size="sm"
                  className={cn(
                    "min-w-32 justify-center font-mono",
                    isRecording && "border-primary bg-accent text-accent-foreground",
                  )}
                  aria-pressed={isRecording}
                  onClick={() => {
                    setError(null);
                    setRecording(isRecording ? null : action);
                  }}
                >
                  {isRecording ? "Press keys…" : formatShortcut(shortcut)}
                </Button>
                {isModified && (
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Reset shortcut for ${title}`}
                    title="Reset to default"
                    onClick={() => resetShortcut(action)}
                  >
                    <RotateCcwIcon className="size-4" aria-hidden="true" />
                  </Button>
                )}
              </div>
            )}
          </PreferenceRow>
        );
      })}

      <div className="flex flex-wrap items-center justify-between gap-4 py-4">
        <p
          role={error ? "alert" : "status"}
          className={cn(
            "text-sm",
            error ? "text-destructive" : "text-muted-foreground",
          )}
        >
          {error ??
            (recording
              ? "Press a key combination. Escape cancels."
              : "")}
        </p>
        <Button
          variant="outline"
          size="sm"
          disabled={isDefault}
          onClick={resetAllShortcuts}
        >
          Reset all shortcuts
        </Button>
      </div>
    </>
  );
}
