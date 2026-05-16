import type { ReactNode } from "react";
import AppHeader from "./AppHeader";

type AppShellProps = {
  title?: string;
  children: ReactNode;
  onBack?: () => void;
  className?: string;
};

export default function AppShell({ title, children, onBack, className = "" }: AppShellProps) {
  return (
    <main className={`app-shell ${className}`}>
      {title ? <AppHeader title={title} onBack={onBack} /> : null}
      <div className="screen-content">{children}</div>
    </main>
  );
}
