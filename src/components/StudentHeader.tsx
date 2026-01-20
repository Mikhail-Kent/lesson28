import React from "react";

type Props = {
  title: string;
  backTo?: string;
};

export default function StudentHeader({ title, backTo }: Props) {
  return (
    <header style={{ padding: 12, borderBottom: "1px solid #eee", marginBottom: 12 }}>
      <a href={backTo ?? "/"} style={{ marginRight: 12, textDecoration: "none" }}>
        ← Назад
      </a>
      <span style={{ fontWeight: 700 }}>{title}</span>
    </header>
  );
}
