import { FocusTimer } from "@ren/widgets/FocusWidget/FocusTimer.tsx";
import { LightningIcon } from "@ren/assets";

export function FocusWidget() {
  return <section className="flex flex-row gap-[20px] items-center p-[20px] w-fit">
    <FocusTimer
      seconds={0}
      activity={{ id: '0', name: 'Programming', icon: <LightningIcon /> , createdAt: '', updatedAt: '' }}
      onCreateActivity={() => {}}
      onActivitySelect={() => {}}
    />
  </section>
}