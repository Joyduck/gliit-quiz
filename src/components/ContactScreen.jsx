import { useState } from "react";
import { TYPES } from "../data/types";
import { S } from "../styles";
import { submitLead } from "../api/submitLead";

export default function ContactScreen({ typeIndex, answers }) {
  const t = TYPES[typeIndex];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [grade, setGrade] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const valid = name.trim() && email.includes("@") && grade && agreed;

  const handleSubmit = async () => {
    if (!valid || submitting) return;
    setSubmitting(true);
    try {
      await submitLead({ name, email, grade, typeName: t.name, answers });
      setDone(true);
    } catch {
      alert("제출 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div style={S.screen}>
        <div style={{ ...S.doneCard, borderTop: `4px solid ${t.color}` }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📬</div>
          <h2 style={S.doneTitle}>신청 완료!</h2>
          <p style={S.doneDesc}>
            <strong>{name}</strong>님,<br/>
            <strong>'{t.name}'</strong> 유형에 맞는<br/>
            맞춤 커리큘럼을 이메일로 보내드릴게요.
          </p>
          <div style={S.doneLine} />
          <div style={S.doneExtra}>
            <p style={S.doneExtraTitle}>💡 더 정확한 분석을 원하시나요?</p>
            <p style={S.doneExtraDesc}>
              아이가 쓴 글(일기, 독후감, 숙제 등) 사진을<br/>
              보내주시면 <strong>AI가 직접 분석한 리포트</strong>를<br/>
              추가로 받아보실 수 있어요!
            </p>
            <p style={S.doneExtraHint}>
              📸 사진 한 장이면 충분해요
            </p>
          </div>
        </div>
        <p style={S.footer}>글잇 gliit | AI 문해력 교육</p>
      </div>
    );
  }

  return (
    <div style={S.screen}>
      <div style={S.formWrap}>
        <div style={{
          textAlign: "center",
          marginBottom: 28,
          padding: "16px",
          background: `${t.color}10`,
          borderRadius: 14,
        }}>
          <span style={{ fontSize: 28 }}>{t.emoji}</span>
          <p style={{
            fontSize: 14, fontWeight: 600, color: t.color, marginTop: 6,
          }}>
            '{t.name}' 맞춤 커리큘럼
          </p>
        </div>

        <div style={S.field}>
          <label style={S.label}>학부모 이름</label>
          <input
            style={S.input}
            placeholder="홍길동"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>
        <div style={S.field}>
          <label style={S.label}>이메일</label>
          <input
            style={S.input}
            placeholder="example@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            type="email"
          />
        </div>
        <div style={S.field}>
          <label style={S.label}>아이 학년</label>
          <div style={S.gradeGrid}>
            {["초4","초5","초6","중1","중2","중3"].map(g => (
              <button
                key={g}
                style={{
                  ...S.gradeBtn,
                  ...(grade === g ? { border: `1.5px solid ${t.color}`, background: `${t.color}10`, color: t.color } : {}),
                }}
                onClick={() => setGrade(g)}
              >{g}</button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex", alignItems: "flex-start", gap: 8,
            marginTop: 20, cursor: "pointer",
          }}
          onClick={() => setAgreed(v => !v)}
        >
          <input
            type="checkbox"
            checked={agreed}
            readOnly
            style={{ marginTop: 2, width: 18, height: 18, accentColor: t.color, flexShrink: 0, cursor: "pointer" }}
          />
          <span style={{ fontSize: 13, color: "#666", lineHeight: 1.5, userSelect: "none" }}>
            개인정보 수집 및 이용에 동의합니다
          </span>
        </div>

        <button
          style={{ ...S.primaryBtn, opacity: valid && !submitting ? 1 : 0.4, marginTop: 16, display: "block", marginLeft: "auto", marginRight: "auto" }}
          onClick={handleSubmit}
        >
          {submitting ? "제출 중..." : "커리큘럼 받기"}
        </button>
        <p style={S.privacy}>
          입력하신 정보는 커리큘럼 안내 목적으로만 사용되며 제3자에게 제공되지 않습니다.
        </p>
      </div>
    </div>
  );
}
