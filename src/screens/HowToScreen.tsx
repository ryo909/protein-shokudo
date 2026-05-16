import AppShell from "../components/AppShell";
import NoticeBox from "../components/NoticeBox";
import { APP_COPY, GRADE_INFO, HOWTO_COPY } from "../data/copy";

type HowToScreenProps = {
  onBack: () => void;
};

export default function HowToScreen({ onBack }: HowToScreenProps) {
  return (
    <AppShell title={HOWTO_COPY.screenTitle} onBack={onBack}>
      <p className="lead-text">{HOWTO_COPY.intro}</p>

      <section className="paper-section">
        <h2>{HOWTO_COPY.stepsTitle}</h2>
        <div className="howto-steps">
          {HOWTO_COPY.steps.map((step, index) => (
            <div className="howto-step" key={step}>
              <span className="howto-step-number">{index + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="paper-section">
        <h2>{HOWTO_COPY.ruleTitle}</h2>
        <div className="rule-list">
          {Object.values(GRADE_INFO).map((info) => (
            <div key={info.grade}>
              <strong>{info.grade}</strong>
              <span>{info.label}</span>
              <small>{info.diffRangeLabel}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="paper-section">
        <h2>{HOWTO_COPY.tipsTitle}</h2>
        <ul>
          {HOWTO_COPY.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <NoticeBox title={HOWTO_COPY.noticeTitle} tone="warning">
        <p>{APP_COPY.fullNotice}</p>
      </NoticeBox>
    </AppShell>
  );
}
