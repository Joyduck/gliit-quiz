import { useState, useEffect, useMemo } from "react";
import { S } from "../styles";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuestionScreen({ index, question, onAnswer, total }) {
  const [selected, setSelected] = useState(null);
  const [entering, setEntering] = useState(true);
  const shuffled = useMemo(() => shuffle(question.options), [index]);

  useEffect(() => {
    setSelected(null);
    setEntering(true);
    const t = setTimeout(() => setEntering(false), 40);
    return () => clearTimeout(t);
  }, [index]);

  const pick = (i) => {
    if (selected !== null) return;
    setSelected(i);
    setTimeout(() => onAnswer(shuffled[i].type, shuffled[i].text), 350);
  };

  const pct = (index / total) * 100;

  return (
    <div style={{
      ...S.screen,
      opacity: entering ? 0 : 1,
      transform: entering ? "translateX(16px)" : "translateX(0)",
      transition: "all 0.25s ease",
    }}>
      <div style={S.progWrap}>
        <div style={S.progTrack}>
          <div style={{ ...S.progFill, width: `${pct}%` }} />
        </div>
        <span style={S.progLabel}>{index + 1}/{total}</span>
      </div>

      <div style={S.qCard}>
        <span style={S.qNum}>Q{index + 1}</span>
        <h2 style={S.qText}>{question.q}</h2>
      </div>

      <div style={S.opts}>
        {shuffled.map((o, i) => (
          <button
            key={i}
            onClick={() => pick(i)}
            style={{
              ...S.optBtn,
              ...(selected === i ? S.optSel : {}),
              opacity: selected !== null && selected !== i ? 0.45 : 1,
              transform: selected === i ? "scale(0.97)" : "scale(1)",
            }}
          >
            <span style={{
              ...S.optMark,
              ...(selected === i ? S.optMarkSel : {}),
            }}>
              {String.fromCharCode(65 + i)}
            </span>
            <span style={S.optText}>{o.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
