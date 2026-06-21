import { useState, useEffect } from "react";
import { S } from "../styles";

export default function LoadingScreen() {
  const [dots, setDots] = useState(1);
  useEffect(() => {
    const iv = setInterval(() => setDots(d => d >= 3 ? 1 : d + 1), 500);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{ ...S.screen, justifyContent: "center", alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 20 }}>🔍</div>
        <p style={{ fontSize: 17, fontWeight: 600, color: "#333", marginBottom: 8 }}>
          아이의 문해력 유형을 분석하고 있어요{".".repeat(dots)}
        </p>
        <p style={{ fontSize: 14, color: "#999" }}>잠시만 기다려주세요</p>
      </div>
    </div>
  );
}
