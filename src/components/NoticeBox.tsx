import type { ReactNode } from "react";

type NoticeBoxProps = {
  title?: string;
  children: ReactNode;
  tone?: "note" | "warning";
};

export default function NoticeBox({ title, children, tone = "note" }: NoticeBoxProps) {
  return (
    <section className={`notice-box notice-${tone}`}>
      {title ? <h2>{title}</h2> : null}
      <div>{children}</div>
    </section>
  );
}
