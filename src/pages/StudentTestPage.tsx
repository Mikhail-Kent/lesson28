import React, { useMemo, useState } from "react";
import StudentHeader from "../components/StudentHeader";
import QuestionBlock from "../components/tests/QuestionBlock";
import { Question } from "../types";
import questionsData from "../data/questions.json";

export default function StudentTestPage(props: { testIdParam?: string | number }) {
  const testIdRaw = props.testIdParam ?? "1";
  const testId = Number(testIdRaw);

  const [state] = useState<"loading" | "ready" | "error">("ready");
  const [error] = useState<string | null>(null);

  const questions = useMemo(() => {
    return (questionsData as Question[]).filter((q) => q.testId === testId);
  }, [testId]);

  // Служебные экраны
  if (Number.isNaN(testId)) {
    return (
      <section>
        <StudentHeader title="Тестирование" backTo="/student/tests" />
        <p>Неверный идентификатор теста.</p>
      </section>
    );
  }

  if (state === "loading") {
    return (
      <section>
        <StudentHeader title={`Тестирование №${testId}`} backTo="/student/tests" />
        <p>Загрузка вопросов…</p>
      </section>
    );
  }

  if (state === "error") {
    return (
      <section>
        <StudentHeader title={`Тестирование №${testId}`} backTo="/student/tests" />
        <p style={{ color: "crimson" }}>{error}</p>
      </section>
    );
  }

  // Основной рендер
  return (
    <>
      <StudentHeader title={`Тестирование №${testId}`} backTo="/student/tests" />
      <div style={{ display: "flex", gap: 20, padding: 12 }}>
        <main style={{ flex: 1 }}>
          {questions.map((q, i) => (
            <QuestionBlock key={q.id} index={i} question={q} />
          ))}

          {/* кнопка "Отправить" */}
          <div style={{ marginTop: 8 }}>
            <button
              style={{
                padding: "12px 18px",
                borderRadius: 10,
                border: "none",
                background: "linear-gradient(180deg, #4f8cff, #3675f4)",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Отправить
            </button>
          </div>
        </main>

        {/* правый бокс-таймер */}
        <aside style={{ width: 160, borderLeft: "1px solid #eee", paddingLeft: 12 }}>
          <div style={{ marginBottom: 10, fontWeight: 700 }}>Таймер</div>
          <div>00:59</div>
        </aside>
      </div>
    </>
  );
}
