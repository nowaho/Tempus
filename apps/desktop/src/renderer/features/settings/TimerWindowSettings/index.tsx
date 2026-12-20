import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  TIMER_WINDOW_TEXT_SIZE_LIMITS,
  timerWindowPreferenceText,
  usePreference,
} from "@/shared/model/preferences";
import { showNotification } from "@/shared/model/notification";
import { Button, Input, PreferenceRow, Switch } from "@/shared/ui";

const { min, max } = TIMER_WINDOW_TEXT_SIZE_LIMITS;

const timerWindowFormSchema = z.object({
  textSize: z.number().int().min(min).max(max),
});

type TimerWindowFormValues = z.infer<typeof timerWindowFormSchema>;

export function TimerWindowSettings() {
  const [textSize, setTextSize] = usePreference("timerWindow", "textSize");
  const [resizeToText, setResizeToText] = usePreference(
    "timerWindow",
    "resizeToText",
  );

  const form = useForm<TimerWindowFormValues>({
    resolver: zodResolver(timerWindowFormSchema),
    defaultValues: { textSize },
  });

  const handleSubmit = form.handleSubmit((data) => {
    setTextSize(data.textSize);
    showNotification({
      title: "Mini timer settings updated",
      message: `Text size set to ${data.textSize}px.`,
      type: "success",
    });
  });

  return (
    <>
      <PreferenceRow {...timerWindowPreferenceText.resizeToText}>
        {(controlProps) => (
          <Switch
            {...controlProps}
            checked={resizeToText}
            onCheckedChange={(checked) => setResizeToText(checked)}
          />
        )}
      </PreferenceRow>
      <form onSubmit={handleSubmit}>
        <PreferenceRow
          {...timerWindowPreferenceText.textSize}
          className="max-sm:grid-cols-1"
        >
          {(controlProps) => (
            <div className="flex items-center gap-2">
              <Input
                {...controlProps}
                {...form.register("textSize", { valueAsNumber: true })}
                type="number"
                min={min}
                max={max}
                step={1}
                required
                className="w-28"
              />
              <Button
                type="submit"
                variant="outline"
                className="h-9 rounded-md px-3 py-0 text-sm"
              >
                Apply
              </Button>
            </div>
          )}
        </PreferenceRow>
      </form>
    </>
  );
}
