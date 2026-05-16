import { KITCHEN_COPY } from "../data/copy";
import { formatProtein, getRemainingProtein } from "../lib/game";

type ProteinSummaryProps = {
  target: number;
  total: number;
};

export default function ProteinSummary({ target, total }: ProteinSummaryProps) {
  const remaining = getRemainingProtein(target, total);
  const remainingLabel = remaining >= 0 ? KITCHEN_COPY.remaining : KITCHEN_COPY.over;

  return (
    <section className="protein-summary" aria-label="タンパク質サマリー">
      <div>
        <span>{KITCHEN_COPY.target}</span>
        <strong>{formatProtein(target)}</strong>
      </div>
      <i />
      <div>
        <span>{KITCHEN_COPY.current}</span>
        <strong>{formatProtein(total)}</strong>
      </div>
      <i />
      <div>
        <span>{remainingLabel}</span>
        <strong>{formatProtein(Math.abs(remaining))}</strong>
      </div>
    </section>
  );
}
