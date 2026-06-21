import { useState, useEffect } from "react";
import { IMAGES } from "../data/types";
import { S } from "../styles";

export default function IntroScreen({ onStart }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 60); }, []);

  return (
    <div style={{
      ...S.screen,
      justifyContent: "center",
      opacity: show ? 1 : 0,
      transition: "opacity 0.5s ease",
    }}>
      <div style={S.introCard}>
        <img
          src={IMAGES.intro}
          alt="문해력 유형 테스트"
          style={S.introImg}
        />
        <div style={S.introContent}>
          <h1 style={S.introTitle}>
            우리 아이<br/>문해력 유형 테스트
          </h1>
          <p style={S.introSub}>
            10가지 질문으로 알아보는<br/>우리 아이의 읽기·쓰기 성향
          </p>
          <div style={S.introBadges}>
            <span style={S.introBadge}>⏱ 2분</span>
            <span style={S.introBadge}>📊 4가지 유형</span>
            <span style={S.introBadge}>👨‍👩‍👧 13만명 참여</span>
          </div>
          <button style={S.primaryBtn} onClick={onStart}>
            테스트 시작하기
          </button>
        </div>
      </div>
      <p style={S.footer}>글잇 gliit | AI 문해력 교육</p>
    </div>
  );
}
