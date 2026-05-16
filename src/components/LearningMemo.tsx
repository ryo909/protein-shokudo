import { RESULT_COPY } from "../data/copy";

type LearningMemoProps = {
  lesson: string;
  hint: string;
};

export default function LearningMemo({ lesson, hint }: LearningMemoProps) {
  return (
    <section className="learning-memo">
      <h2>{RESULT_COPY.learningMemo}</h2>
      <p>{lesson}</p>
      <p>{hint}</p>
    </section>
  );
}
