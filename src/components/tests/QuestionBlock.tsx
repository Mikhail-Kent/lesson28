import React from "react";
import { Question } from "../../types";

type Props = {
  question: Question;
  index: number;
};

export default function QuestionBlock({ question: q, index }: Props) {
  return (
    <section style={{ padding: 12, border: "1px solid #eee", borderRadius: 6, marginBottom: 10 }}>
      <div style={{ marginBottom: 6, color: "#666" }}>Вопрос {index + 1}</div>
      <div style={{ marginBottom: 8, fontWeight: 600 }}>{q.text}</div>

      {q.options && q.options.length > 0 && (
        <ul style={{ marginTop: 6 }}>
          {q.options.map((o, i) => (
            <li key={`${q.id}-${i}`}>{o}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
