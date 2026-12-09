"use client";
import { useState } from "react";

const QUESTIONS = [
  { q: "You bought a share at ₹100 and it is now ₹120. What is your position?", a: ["A profit of ₹20", "A loss of ₹20", "No change"], c: 0 },
  { q: "What does your portfolio value include?", a: ["Only your cash", "Only your stocks", "Cash plus the value of your stocks"], c: 2 },
  { q: "Why spread money across several stocks?", a: ["To reduce the impact of one bad stock", "To guarantee profit", "To pay lower prices"], c: 0 },
  { q: "You buy 1 share at ₹100 and 1 at ₹200. What is your average cost?", a: ["₹100", "₹150", "₹200"], c: 1 }
];

export default function Quiz() {
  const [picked, setPicked] = useState({});   // question number -> chosen answer number
  const answered = Object.keys(picked).length;
  const score = QUESTIONS.filter((q, i) => picked[i] === q.c).length;

  return (
    <>
      <p className="progress-text">
        {answered === QUESTIONS.length ? `Your score: ${score} out of ${QUESTIONS.length}` : `${answered} of ${QUESTIONS.length} answered`}
      </p>
      {QUESTIONS.map((q, i) => (
        <div className="quiz-question" key={i}>
          <p>{q.q}</p>
          {q.a.map((answer, j) => {
            const done = picked[i] !== undefined;
            const cls = done && j === q.c ? "correct" : done && j === picked[i] ? "incorrect" : "";
            return <button key={j} type="button" className={cls} disabled={done} onClick={() => setPicked({ ...picked, [i]: j })}>{answer}</button>;
          })}
          <small>{picked[i] === undefined ? "" : picked[i] === q.c ? "Correct." : "Not quite. The correct answer is highlighted."}</small>
        </div>
      ))}
    </>
  );
}
