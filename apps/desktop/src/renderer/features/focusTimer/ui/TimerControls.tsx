
export interface TimerControlsProps {
  isPaused: boolean
  onPause?: () => void
  onResume?: () => void
  onStop?: () => void
  isRunning: boolean
}

export function TimerControls({ isPaused = false, onPause, onResume, onStop, isRunning }: TimerControlsProps) {

  return(
    <div className="flex items-center gap-3" role="group" aria-label="Focus timer controls">
      {isPaused ? (
        <button type="button" onClick={onResume} className={"TimerControls"}>
          <span aria-hidden="true">▶</span> Resume
        </button>
      ) : isRunning ? (
        <button type="button" onClick={onPause} className={"TimerControls"}>
          <span aria-hidden="true">Ⅱ</span> Pause
        </button>
      ) : null}
      <button
        type="button"
        onClick={onStop}
        className={`TimerControls text-red-300 hover:bg-red-500/10`}
      >
        <span aria-hidden="true">■</span> Stop
      </button>
    </div>)
}