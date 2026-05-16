type AppHeaderProps = {
  title: string;
  onBack?: () => void;
};

export default function AppHeader({ title, onBack }: AppHeaderProps) {
  return (
    <header className="app-header">
      {onBack ? (
        <button className="icon-button" type="button" onClick={onBack} aria-label="戻る">
          ←
        </button>
      ) : (
        <span className="header-spacer" />
      )}
      <h1>{title}</h1>
      <span className="header-spacer" />
    </header>
  );
}
