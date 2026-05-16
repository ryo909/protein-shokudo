import { APP_COPY, HOME_COPY } from "../data/copy";
import type { Grade } from "../types";
import DailyRecordCard from "../components/DailyRecordCard";
import PrimaryButton from "../components/PrimaryButton";
import SecondaryButton from "../components/SecondaryButton";
import NoticeBox from "../components/NoticeBox";

type HomeScreenProps = {
  visitors: number;
  bestGrade: Grade | null;
  foodCount: number;
  onStart: () => void;
  onDictionary: () => void;
  onHowTo: () => void;
};

export default function HomeScreen({
  visitors,
  bestGrade,
  foodCount,
  onStart,
  onDictionary,
  onHowTo
}: HomeScreenProps) {
  const ownerComment = HOME_COPY.ownerComments[visitors % HOME_COPY.ownerComments.length];

  return (
    <main className="app-shell home-screen">
      <header className="noren">
        {["本", "日", "営", "業", "中"].map((letter) => (
          <span className="noren-strip" key={letter}>
            <b>{letter}</b>
          </span>
        ))}
      </header>

      <section className="home-title-area">
        <p className="home-welcome">{APP_COPY.welcome}</p>
        <h1>{APP_COPY.appName}</h1>
        <p className="home-catch">{APP_COPY.catchphrase}</p>
      </section>

      <DailyRecordCard visitors={visitors} bestGrade={bestGrade} foodCount={foodCount} />

      <section className="home-actions">
        <PrimaryButton onClick={onStart}>{HOME_COPY.mainCta}</PrimaryButton>
        <div className="two-actions">
          <SecondaryButton onClick={onDictionary}>{HOME_COPY.dictionaryCta}</SecondaryButton>
          <SecondaryButton onClick={onHowTo}>{HOME_COPY.howToCta}</SecondaryButton>
        </div>
      </section>

      <div className="home-info-grid">
        <NoticeBox title={HOME_COPY.ownerCommentTitle}>
          <p>{ownerComment}</p>
        </NoticeBox>

        <section className="special-board">
          <span>{HOME_COPY.todaySpecialTitle}</span>
          <strong>{HOME_COPY.todaySpecialText}</strong>
        </section>
      </div>

      <footer className="footer-notice">{APP_COPY.footerNotice}</footer>
    </main>
  );
}
