import { useState, useRef } from "react";
import { QUESTIONS } from "./data/questions";
import { S } from "./styles";
import IntroScreen from "./components/IntroScreen";
import QuestionScreen from "./components/QuestionScreen";
import LoadingScreen from "./components/LoadingScreen";
import ResultScreen from "./components/ResultScreen";
import ContactScreen from "./components/ContactScreen";

export default function App() {
  const [screen, setScreen] = useState("intro");
  const [qi, setQi] = useState(0);
  const [scores, setScores] = useState([0, 0, 0, 0]);
  const [answers, setAnswers] = useState(() => Array(QUESTIONS.length).fill(null));
  const [result, setResult] = useState(0);
  const q3TypeRef = useRef(null);
  const ref = useRef(null);

  const WEIGHTED = new Set([2, 5, 6, 8]);

  const top = () => { if (ref.current) ref.current.scrollTop = 0; };

  const answer = (type, text) => {
    const s = [...scores];
    const weight = WEIGHTED.has(qi) ? 2 : 1;
    s[type] += weight;
    setScores(s);

    const a = [...answers];
    a[qi] = text;
    setAnswers(a);

    if (qi === 2) q3TypeRef.current = type;

    if (qi + 1 >= QUESTIONS.length) {
      const mx = Math.max(...s);
      const tops = s.reduce((acc, v, i) => v === mx ? [...acc, i] : acc, []);
      const q3 = q3TypeRef.current;
      setResult(tops.length === 1 ? tops[0] : (tops.includes(q3) ? q3 : tops[0]));
      setScreen("loading");
      top();
      setTimeout(() => { setScreen("result"); top(); }, 2000);
    } else {
      setQi(qi + 1);
      top();
    }
  };

  return (
    <div ref={ref} style={S.container}>
      {screen === "intro" && <IntroScreen onStart={() => { setScreen("quiz"); top(); }} />}
      {screen === "quiz" && (
        <QuestionScreen index={qi} question={QUESTIONS[qi]} onAnswer={answer} total={QUESTIONS.length} />
      )}
      {screen === "loading" && <LoadingScreen />}
      {screen === "result" && <ResultScreen typeIndex={result} onCTA={() => { setScreen("contact"); top(); }} />}
      {screen === "contact" && <ContactScreen typeIndex={result} answers={answers} />}
    </div>
  );
}
