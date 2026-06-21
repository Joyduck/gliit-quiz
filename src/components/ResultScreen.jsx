import { useState, useEffect } from "react";
import { TYPES, IMAGES } from "../data/types";
import { S } from "../styles";

export default function ResultScreen({ typeIndex, onCTA }) {
  const t = TYPES[typeIndex];
  const [phase, setPhase] = useState(0);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    setTimeout(() => setPhase(1), 100);
    setTimeout(() => setPhase(2), 500);
  }, []);

  const shareUrl = window.location.origin + window.location.pathname;
  const shareText = `우리 아이는 '${t.name}' 유형이래요! 당신의 아이는?`;

  const copyToClipboard = (text) => {
    if (navigator.clipboard) {
      return navigator.clipboard.writeText(text).catch(() => {
        fallbackCopy(text);
      });
    }
    fallbackCopy(text);
  };

  const fallbackCopy = (text) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  };

  const handleShare = async () => {
    if (navigator.share) {
      navigator.share({
        title: "우리 아이 문해력 유형 테스트",
        text: shareText,
        url: shareUrl,
      }).catch(() => {});
    } else {
      await copyToClipboard(`${shareText}\n${shareUrl}`);
      setToast(true);
      setTimeout(() => setToast(false), 2000);
    }
  };

  return (
    <div style={S.screen}>
      <div style={{
        ...S.shareCard,
        background: t.bgGrad,
        opacity: phase >= 1 ? 1 : 0,
        transform: phase >= 1 ? "scale(1)" : "scale(0.92)",
        transition: "all 0.5s cubic-bezier(.21,1.02,.55,1)",
      }}>
        <img
          src={IMAGES.types[typeIndex]}
          alt={t.name}
          style={S.shareCharImg}
        />
        <h2 style={S.shareName}>{t.name}</h2>
        <p style={S.shareTagline}>{t.tagline}</p>
        <div style={S.shareKeywords}>
          {t.keywords.map((k, i) => (
            <span key={i} style={S.shareKw}>#{k}</span>
          ))}
        </div>
        <div style={S.sharePct}>
          전체 참여자 중 <strong>{t.percent}%</strong>가 이 유형
        </div>
        <div style={S.shareWatermark}>gliit.me</div>
      </div>

      <div style={{
        ...S.traitBox,
        opacity: phase >= 2 ? 1 : 0,
        transform: phase >= 2 ? "translateY(0)" : "translateY(12px)",
        transition: "all 0.4s ease",
      }}>
        <p style={S.traitTitle}>{t.emoji} {t.name}의 특징</p>
        {t.traits.map((tr, i) => (
          <p key={i} style={S.traitItem}>• {tr}</p>
        ))}
        <p style={S.traitFuture}>{t.future}</p>
        <p style={S.traitGrowth}>
          <span style={S.growthIcon}>🌱</span> {t.growth}
        </p>
      </div>

      <button
        style={{
          ...S.shareBtn,
          opacity: phase >= 2 ? 1 : 0,
          transition: "opacity 0.3s",
        }}
        onClick={handleShare}
      >
        친구에게 공유하기 📤
      </button>

      {toast && (
        <div style={{
          position: "fixed", bottom: 80, left: "50%", transform: "translateX(-50%)",
          background: "#333", color: "#fff", padding: "10px 24px", borderRadius: 10,
          fontSize: 14, fontWeight: 600, zIndex: 9999,
          animation: "fadeInOut 2s ease",
        }}>
          복사되었습니다!
        </div>
      )}

      <div style={{
        ...S.ctaBox,
        opacity: phase >= 2 ? 1 : 0,
        transition: "opacity 0.4s ease 0.2s",
      }}>
        <div style={S.ctaDivider} />
        <p style={S.ctaTitle}>
          <strong>'{t.name}'</strong> 유형에 딱 맞는<br/>
          학습 커리큘럼을 무료로 받아보세요
        </p>
        <p style={S.ctaDesc}>
          아이의 강점을 살리고 성장 포인트를 잡아주는<br/>
          맞춤 독서·글쓰기 커리큘럼을 이메일로 보내드려요
        </p>
        <button style={S.primaryBtn} onClick={onCTA}>
          맞춤 커리큘럼 받기
        </button>
      </div>

      <p style={S.footer}>글잇 gliit | AI 문해력 교육</p>
    </div>
  );
}
