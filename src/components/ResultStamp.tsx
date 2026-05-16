import { GRADE_INFO } from "../data/copy";
import type { Grade } from "../types";

type ResultStampProps = {
  grade: Grade;
};

export default function ResultStamp({ grade }: ResultStampProps) {
  const info = GRADE_INFO[grade];
  return (
    <div className="result-stamp" aria-label={`${grade}評価 ${info.label}`}>
      <span className="stamp-rank">{grade}</span>
      <span className="stamp-word">{info.stampText}</span>
    </div>
  );
}
