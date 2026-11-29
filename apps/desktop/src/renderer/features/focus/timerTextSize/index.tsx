import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SESSION_TIMER_TEXT_SIZE_LIMITS, sessionPreferenceText } from "@/shared/model/preferences";
import { PreferenceRow } from "@/shared/ui/self";
import { Button } from "@/shared/ui/shadcn/button";
import { Input } from "@/shared/ui/shadcn/input";

const { min, max } = SESSION_TIMER_TEXT_SIZE_LIMITS;
const timerTextSizeFormSchema = z.object({
  textSize: z.number().int().min(min).max(max),
});

type TimerTextSizeFormValues = z.infer<typeof timerTextSizeFormSchema>;

export function TimerTextSize({ size, onApply }: { size: number; onApply: (size: number) => void }) {
  const form = useForm<TimerTextSizeFormValues>({
    resolver: zodResolver(timerTextSizeFormSchema),
    defaultValues: { textSize: size },
  });

  const handleSubmit = form.handleSubmit((data) => {
    onApply(data.textSize);
  });

  return (
    <form onSubmit={handleSubmit}>
      <PreferenceRow {...sessionPreferenceText.timerTextSize} className="max-sm:grid-cols-1">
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
            <Button type="submit" variant="outline" className="h-9 rounded-md px-3 py-0 text-sm">
              Apply
            </Button>
          </div>
        )}
      </PreferenceRow>
    </form>
  );
}
