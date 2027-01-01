import { PauseIcon, PlayIcon } from './icons';
import styles from './PauseButton.module.css';

export interface PauseLabels {
  /** Name of the button that stops the motion. */
  pauseLabel?: string;
  /** Name of the button that starts it again. */
  playLabel?: string;
}

interface PauseButtonProps extends PauseLabels {
  paused: boolean;
  onPausedChange: (paused: boolean) => void;
}

/** Motion that goes on for more than five seconds needs a way to stop it (WCAG 2.2.2). */
export function PauseButton({
  paused,
  onPausedChange,
  pauseLabel = 'Pause animation',
  playLabel = 'Play animation',
}: PauseButtonProps) {
  return (
    <button
      type="button"
      className={styles.button}
      aria-label={paused ? playLabel : pauseLabel}
      onClick={() => onPausedChange(!paused)}
    >
      {paused ? <PlayIcon size={14} /> : <PauseIcon size={14} />}
    </button>
  );
}
