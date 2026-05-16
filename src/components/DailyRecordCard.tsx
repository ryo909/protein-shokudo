import { HOME_COPY } from "../data/copy";
import type { Grade } from "../types";

type DailyRecordCardProps = {
  visitors: number;
  bestGrade: Grade | null;
  foodCount: number;
};

export default function DailyRecordCard({ visitors, bestGrade, foodCount }: DailyRecordCardProps) {
  return (
    <section className="daily-record ticket-card">
      <div className="ticket-label">{HOME_COPY.todayRecordTitle}</div>
      <div className="record-grid">
        <div>
          <strong>{visitors}</strong>
          <span>{HOME_COPY.visitors}</span>
        </div>
        <i />
        <div>
          <strong>{bestGrade ?? "-"}</strong>
          <span>{HOME_COPY.bestGrade}</span>
        </div>
        <i />
        <div>
          <strong>{foodCount}</strong>
          <span>{HOME_COPY.dictionaryCount}</span>
        </div>
      </div>
    </section>
  );
}
