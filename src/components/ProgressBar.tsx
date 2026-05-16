import { getProgressPercent } from "../lib/game";

type ProgressBarProps = {
  target: number;
  total: number;
};

export default function ProgressBar({ target, total }: ProgressBarProps) {
  const percent = getProgressPercent(target, total);
  const visualPercent = Math.min(percent, 100);
  const label = total === target ? "ぴったり！" : total > target ? "多め" : `${percent}%`;

  return (
    <div className="progress-wrap" aria-label={`進捗 ${percent}%`}>
      <div className="progress-bar" style={{ width: `${visualPercent}%` }}>
        <span>{visualPercent > 24 ? label : ""}</span>
      </div>
      <span className="progress-label">{visualPercent <= 24 ? label : ""}</span>
    </div>
  );
}
