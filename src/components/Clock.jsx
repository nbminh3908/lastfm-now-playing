import { useClock } from '../hooks/useClock'
import { formatClockTime, formatClockDate } from '../utils/time'

/**
 * Displays the viewer's local time, updated every second, plus the date.
 * `timeFormat` ('24h' | '12h') and `dateFormat` ('long' | 'short' | 'dmy' | 'mdy')
 * control how the two lines are rendered.
 */
function Clock({ timeFormat = '24h', dateFormat = 'long' }) {
  const now = useClock()

  return (
    <div className="ui-header-text-stack shrink-0 text-right select-none">
      <div
        className="justify-end font-mono text-xl sm:text-2xl tracking-tight tabular-nums text-white"
        aria-live="off"
      >
        {formatClockTime(now, timeFormat)}
      </div>
      <div className="justify-end text-xs text-white/50 font-body">
        {formatClockDate(now, dateFormat)}
      </div>
    </div>
  )
}

export default Clock
