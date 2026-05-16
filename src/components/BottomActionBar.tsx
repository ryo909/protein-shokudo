import type { ReactNode } from "react";

type BottomActionBarProps = {
  children: ReactNode;
};

export default function BottomActionBar({ children }: BottomActionBarProps) {
  return <div className="bottom-action-bar">{children}</div>;
}
