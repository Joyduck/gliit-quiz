import { useState, useEffect, useRef } from "react";

const QUESTIONS = [
  {
    q: "아이가 새로운 장난감이나 게임을 받으면\n가장 먼저?",
    options: [
      { text: "설명서 안 보고 자기만의 방식으로 논다", type: 0 },
      { text: "설명서부터 꼼꼼히 읽는다", type: 1 },
      { text: "같이 할 사람부터 찾는다", type: 2 },
      { text: "규칙과 전략을 파악한 뒤 시작한다", type: 3 },
    ],
  },
  {
    q: "아이가 친구들 사이에서\n주로 하는 역할은?",
    options: [
      { text: "새로운 놀이나 이야기를 만들어낸다", type: 0 },
      { text: "모르는 것에 대해 설명해준다", type: 1 },
      { text: "분위기를 이끌고 친구들을 모은다", type: 2 },
      { text: "규칙을 정하고 공정하게 진행한다", type: 3 },
    ],
  },
  {
    q: "\"이 책 어땠어?\"라고 물으면\n아이의 대답은?",
    options: [
      { text: "\"나라면 결말을 다르게 했을 텐데!\"", type: 0 },
      { text: "\"○○가 ○○한 이유가 진짜 신기했어\"", type: 1 },
      { text: "재밌었던 장면을 실감나게 다시 들려준다", type: 2 },
      { text: "\"근데 이 부분은 좀 말이 안 되지 않아?\"", type: 3 },
    ],
  },
  {
    q: "가족 여행 갈 때\n아이의 모습은?",
    options: [
      { text: "여행지에서 상상 속 모험을 만들어낸다", type: 0 },
      { text: "여행지에 대해 미리 찾아보고 간다", type: 1 },
      { text: "만나는 사람마다 말 걸고 금방 친해진다", type: 2 },
      { text: "일정표나 지도를 보며 계획을 세운다", type: 3 },
    ],
  },
  {
    q: "아이가 \"심심해~\"라고 하면\n주로 어떻게 하나요?",
    options: [
      { text: "혼자서 뭔가를 만들거나 그리기 시작한다", type: 0 },
      { text: "궁금한 걸 찾아보거나 책을 펼친다", type: 1 },
      { text: "전화하거나 누군가와 놀고 싶어한다", type: 2 },
      { text: "보드게임이나 퍼즐을 꺼낸다", type: 3 },
    ],
  },
  {
    q: "아이의 글쓰기(일기, 독후감)를 보면\n어떤 느낌인가요?",
    options: [
      { text: "엉뚱하고 재미있는 이야기로 가득하다", type: 0 },
      { text: "알게 된 것을 꼼꼼하게 정리해서 적는다", type: 1 },
      { text: "말하듯이 생생하고 감정이 풍부하다", type: 2 },
      { text: "짧지만 핵심을 정확하게 짚는다", type: 3 },
    ],
  },
  {
    q: "아이가 모르는 것을 만나면?",
    options: [
      { text: "자기 나름대로 상상해서 답을 만든다", type: 0 },
      { text: "끝까지 파서 알아내야 직성이 풀린다", type: 1 },
      { text: "주변 사람에게 바로 물어본다", type: 2 },
      { text: "단서를 모아 스스로 추리해본다", type: 3 },
    ],
  },
  {
    q: "아이가 가장 신나는 순간은\n언제인 것 같아요?",
    options: [
      { text: "자기 작품(그림, 이야기 등)을 완성했을 때", type: 0 },
      { text: "새로운 사실이나 지식을 알게 됐을 때", type: 1 },
      { text: "발표하거나 이야기해서 주목받을 때", type: 2 },
      { text: "어려운 문제를 스스로 풀어냈을 때", type: 3 },
    ],
  },
  {
    q: "\"왜 그렇게 생각해?\"라고 물으면\n아이의 반응은?",
    options: [
      { text: "\"그냥 그런 느낌이 들어!\" 직감형", type: 0 },
      { text: "어디서 읽거나 배운 걸 근거로 든다", type: 1 },
      { text: "다른 사람 말이나 경험을 인용한다", type: 2 },
      { text: "차근차근 논리적 이유를 설명한다", type: 3 },
    ],
  },
  {
    q: "아이의 미래 모습을 상상하면?",
    options: [
      { text: "작가, 감독, 크리에이터 같은 창작 분야", type: 0 },
      { text: "과학자, 연구원, 전문가 같은 탐구 분야", type: 1 },
      { text: "앵커, 리더, CEO 같은 소통 분야", type: 2 },
      { text: "변호사, 개발자, 분석가 같은 논리 분야", type: 3 },
    ],
  },
];

const TYPES = [
  {
    name: "창작형 스토리텔러",
    emoji: "🎨",
    color: "#7C5CFC",
    bgGrad: "linear-gradient(145deg, #7C5CFC 0%, #A78BFA 50%, #C4B5FD 100%)",
    tagline: "세상에 없는 이야기를 만들어내는 아이",
    percent: 24,
    traits: [
      "남들이 생각하지 못하는 독창적인 관점을 가지고 있어요",
      "상상력으로 이야기를 만들어내는 능력이 탁월해요",
      "자기만의 세계관이 뚜렷한, 미래의 크리에이터예요",
    ],
    keywords: ["창의력", "상상력", "독창성"],
    future: "이 유형의 아이들은 글쓰기, 예술, 콘텐츠 창작 분야에서 강한 잠재력을 보여요.",
    growth: "상상력을 글로 옮기는 구조화 능력까지 갖추면, 진짜 작가의 날개를 달 수 있어요.",
  },
  {
    name: "지식 탐험가",
    emoji: "🔬",
    color: "#0EA5A0",
    bgGrad: "linear-gradient(145deg, #0EA5A0 0%, #2DD4BF 50%, #6EE7D8 100%)",
    tagline: "궁금한 건 끝까지 파고드는 아이",
    percent: 21,
    traits: [
      "새로운 지식을 흡수하는 속도와 깊이가 남달라요",
      "한번 관심을 가지면 전문가 수준으로 파고들어요",
      "정확한 정보를 중시하는, 미래의 탐구자예요",
    ],
    keywords: ["탐구력", "집중력", "지식흡수력"],
    future: "이 유형의 아이들은 과학, 연구, 전문직 분야에서 강한 잠재력을 보여요.",
    growth: "아는 것을 자기 언어로 표현하는 힘까지 키우면, 지식이 진짜 실력이 돼요.",
  },
  {
    name: "소통의 리더",
    emoji: "🎤",
    color: "#F97316",
    bgGrad: "linear-gradient(145deg, #F97316 0%, #FB923C 50%, #FDBA74 100%)",
    tagline: "사람의 마음을 움직이는 아이",
    percent: 30,
    traits: [
      "자기 생각을 표현하는 데 거침이 없어요",
      "또래 사이에서 자연스럽게 리더 역할을 해요",
      "공감 능력이 뛰어난, 미래의 커뮤니케이터예요",
    ],
    keywords: ["표현력", "리더십", "공감능력"],
    future: "이 유형의 아이들은 리더십, 미디어, 커뮤니케이션 분야에서 강한 잠재력을 보여요.",
    growth: "말의 힘에 논리적 깊이까지 더하면, 설득력 있는 진짜 리더가 될 수 있어요.",
  },
  {
    name: "논리 전략가",
    emoji: "🧩",
    color: "#3B82F6",
    bgGrad: "linear-gradient(145deg, #3B82F6 0%, #60A5FA 50%, #93C5FD 100%)",
    tagline: "차근차근 생각의 힘이 강한 아이",
    percent: 25,
    traits: [
      "논리적으로 따져보고 판단하는 능력이 뛰어나요",
      "꼼꼼하고 체계적인 사고방식을 가지고 있어요",
      "정확한 분석력을 가진, 미래의 전략가예요",
    ],
    keywords: ["논리력", "분석력", "체계성"],
    future: "이 유형의 아이들은 법률, IT, 경영 전략 분야에서 강한 잠재력을 보여요.",
    growth: "논리적 사고에 자기 생각을 적극적으로 펼치는 자신감까지 더하면, 어디서든 빛나요.",
  },
];

// ─── Image URLs (replace with your generated images) ───
// 결과 카드 캐릭터: 600×600px, PNG 투명 배경
// 첫 화면 메인 이미지: 800×520px (약 3:2 비율), PNG or JPG
const IMAGES = {
  intro: "https://placehold.co/800x520/7C5CFC/white?text=메인+이미지\\n800x520",
  types: [
    "https://placehold.co/600x600/7C5CFC/white?text=창작형\\n600x600",
    "https://placehold.co/600x600/0EA5A0/white?text=탐험가\\n600x600",
    "https://placehold.co/600x600/F97316/white?text=소통형\\n600x600",
    "https://placehold.co/600x600/3B82F6/white?text=전략가\\n600x600",
  ],
};

function IntroScreen({ onStart }) {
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

function QuestionScreen({ index, question, onAnswer, total }) {
  const [selected, setSelected] = useState(null);
  const [entering, setEntering] = useState(true);

  useEffect(() => {
    setSelected(null);
    setEntering(true);
    const t = setTimeout(() => setEntering(false), 40);
    return () => clearTimeout(t);
  }, [index]);

  const pick = (i) => {
    if (selected !== null) return;
    setSelected(i);
    setTimeout(() => onAnswer(question.options[i].type), 350);
  };

  const pct = ((index) / total) * 100;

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
        {question.options.map((o, i) => (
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

function LoadingScreen() {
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

function ResultScreen({ typeIndex, onCTA }) {
  const t = TYPES[typeIndex];
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    setTimeout(() => setPhase(1), 100);
    setTimeout(() => setPhase(2), 500);
  }, []);

  return (
    <div style={S.screen}>
      <p style={{
        ...S.resultLabel,
        opacity: phase >= 1 ? 1 : 0,
        transition: "opacity 0.4s",
      }}>우리 아이 문해력 유형</p>

      {/* ---- share card ---- */}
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

      {/* ---- traits ---- */}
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

      {/* ---- share btn ---- */}
      <button
        style={{
          ...S.shareBtn,
          opacity: phase >= 2 ? 1 : 0,
          transition: "opacity 0.3s",
        }}
        onClick={() => {
          if (navigator.share) {
            navigator.share({
              title: "우리 아이 문해력 유형 테스트",
              text: `우리 아이는 '${t.name}' 유형이래요! 😊 당신의 아이는?`,
              url: window.location.href,
            }).catch(() => {});
          }
        }}
      >
        친구에게 공유하기 📤
      </button>

      {/* ---- CTA ---- */}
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

function ContactScreen({ typeIndex }) {
  const t = TYPES[typeIndex];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [grade, setGrade] = useState("");
  const [done, setDone] = useState(false);

  const valid = name.trim() && email.includes("@") && grade;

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
            {["초1","초2","초3","초4","초5","초6"].map(g => (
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

        <button
          style={{ ...S.primaryBtn, opacity: valid ? 1 : 0.4, marginTop: 20 }}
          onClick={() => valid && setDone(true)}
        >
          커리큘럼 받기
        </button>
        <p style={S.privacy}>
          입력하신 정보는 커리큘럼 안내 목적으로만 사용되며 제3자에게 제공되지 않습니다.
        </p>
      </div>
    </div>
  );
}

// ─── App ──────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("intro");
  const [qi, setQi] = useState(0);
  const [scores, setScores] = useState([0,0,0,0]);
  const [result, setResult] = useState(0);
  const ref = useRef(null);

  const top = () => { if (ref.current) ref.current.scrollTop = 0; };

  const answer = (type) => {
    const s = [...scores]; s[type]++;
    setScores(s);
    if (qi + 1 >= QUESTIONS.length) {
      const mx = Math.max(...s);
      setResult(s.indexOf(mx));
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
      {screen === "contact" && <ContactScreen typeIndex={result} />}
    </div>
  );
}

// ─── Styles ──────────────────────────────────
const S = {
  container: {
    maxWidth: 440, margin: "0 auto", minHeight: "100vh",
    background: "#FAFAFA",
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    overflowY: "auto", WebkitFontSmoothing: "antialiased",
  },
  screen: {
    padding: "24px 20px", minHeight: "100vh",
    display: "flex", flexDirection: "column", alignItems: "center",
  },
  footer: {
    fontSize: 12, color: "#CCC", marginTop: "auto", paddingTop: 32, paddingBottom: 16,
  },

  /* intro card */
  introCard: {
    width: "100%", background: "#fff", borderRadius: 24,
    overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
    border: "1px solid #EEEEEE",
  },
  introImg: {
    width: "100%", height: "auto", display: "block",
    objectFit: "cover", aspectRatio: "800 / 520",
  },
  introContent: {
    padding: "24px 24px 28px", textAlign: "center",
  },
  introTitle: {
    fontSize: 26, fontWeight: 800, color: "#1A1A2E",
    lineHeight: 1.4, margin: "0 0 12px",
  },
  introSub: { fontSize: 15, color: "#777", lineHeight: 1.6, marginBottom: 20 },
  introBadges: {
    display: "flex", justifyContent: "center", gap: 8,
    flexWrap: "wrap", marginBottom: 32,
  },
  introBadge: {
    fontSize: 12.5, color: "#888", background: "#F0F0F0",
    padding: "5px 12px", borderRadius: 20, fontWeight: 500,
  },

  /* primary btn */
  primaryBtn: {
    width: "100%", maxWidth: 340, padding: "16px 0", borderRadius: 14,
    border: "none", background: "linear-gradient(135deg, #7C5CFC, #5A3FD9)",
    color: "#fff", fontSize: 17, fontWeight: 700, cursor: "pointer",
    boxShadow: "0 4px 18px rgba(124,92,252,0.28)",
  },

  /* progress */
  progWrap: { width: "100%", display: "flex", alignItems: "center", gap: 12, marginBottom: 28 },
  progTrack: { flex: 1, height: 5, background: "#EBEBEB", borderRadius: 3, overflow: "hidden" },
  progFill: {
    height: "100%", background: "linear-gradient(90deg,#7C5CFC,#B490FF)",
    borderRadius: 3, transition: "width 0.4s ease",
  },
  progLabel: { fontSize: 13, fontWeight: 600, color: "#AAA", minWidth: 40, textAlign: "right" },

  /* question */
  qCard: { width: "100%", marginBottom: 24 },
  qNum: { fontSize: 13, fontWeight: 700, color: "#7C5CFC", letterSpacing: 1, marginBottom: 8, display: "block" },
  qText: {
    fontSize: 20, fontWeight: 700, color: "#1A1A2E", lineHeight: 1.5,
    wordBreak: "keep-all", whiteSpace: "pre-line",
  },

  /* options */
  opts: { width: "100%", display: "flex", flexDirection: "column", gap: 10 },
  optBtn: {
    display: "flex", alignItems: "flex-start", gap: 12,
    width: "100%", padding: "15px 16px", borderRadius: 12,
    border: "1.5px solid #E8E8EE", background: "#fff",
    cursor: "pointer", textAlign: "left", transition: "all 0.2s ease",
    WebkitTapHighlightColor: "transparent",
  },
  optSel: { border: "1.5px solid #7C5CFC", background: "#F6F3FF" },
  optMark: {
    display: "flex", alignItems: "center", justifyContent: "center",
    minWidth: 28, height: 28, borderRadius: 8,
    background: "#F0EDFF", color: "#7C5CFC",
    fontSize: 13, fontWeight: 700, flexShrink: 0, marginTop: 1,
  },
  optMarkSel: { background: "#7C5CFC", color: "#fff" },
  optText: { fontSize: 15, color: "#333", lineHeight: 1.5, wordBreak: "keep-all" },

  /* result */
  resultLabel: {
    fontSize: 14, color: "#999", marginTop: 16, marginBottom: 14, fontWeight: 500,
  },

  /* share card */
  shareCard: {
    width: "100%", padding: "40px 24px 28px", borderRadius: 24,
    textAlign: "center", color: "#fff", position: "relative",
    marginBottom: 20, overflow: "hidden",
  },
  shareCharImg: {
    width: 150, height: 150, objectFit: "contain",
    marginBottom: 8, borderRadius: 0,
  },
  shareName: { fontSize: 26, fontWeight: 800, margin: "0 0 8px", color: "#fff" },
  shareTagline: { fontSize: 15, opacity: 0.92, marginBottom: 16, fontWeight: 400 },
  shareKeywords: { display: "flex", justifyContent: "center", gap: 8, marginBottom: 18 },
  shareKw: {
    fontSize: 13, padding: "4px 12px", borderRadius: 20,
    background: "rgba(255,255,255,0.22)", fontWeight: 500,
  },
  sharePct: { fontSize: 13, opacity: 0.8 },
  shareWatermark: {
    position: "absolute", bottom: 10, right: 16,
    fontSize: 11, opacity: 0.35, fontWeight: 600,
  },

  /* traits */
  traitBox: {
    width: "100%", background: "#fff", borderRadius: 16, padding: "22px 20px",
    marginBottom: 16, border: "1px solid #EEEEEE",
  },
  traitTitle: { fontSize: 15, fontWeight: 700, color: "#333", marginBottom: 14 },
  traitItem: {
    fontSize: 14.5, color: "#555", lineHeight: 1.7, margin: "0 0 8px",
    wordBreak: "keep-all",
  },
  traitFuture: {
    fontSize: 13.5, color: "#888", lineHeight: 1.6,
    marginTop: 14, paddingTop: 14, borderTop: "1px solid #F0F0F0",
  },
  traitGrowth: {
    fontSize: 14, color: "#5A4B2F", lineHeight: 1.65,
    marginTop: 14, padding: "14px 16px", borderRadius: 12,
    background: "#FFF9ED", border: "1px solid #F0E6CE",
    wordBreak: "keep-all",
  },
  growthIcon: { marginRight: 4 },

  /* share btn */
  shareBtn: {
    width: "100%", padding: "14px 0", borderRadius: 12,
    border: "1.5px solid #E0E0E0", background: "#fff",
    fontSize: 15, fontWeight: 600, color: "#555",
    cursor: "pointer", marginBottom: 8,
  },

  /* cta */
  ctaBox: { width: "100%", textAlign: "center", marginTop: 8 },
  ctaDivider: { width: 40, height: 1, background: "#E0E0E0", margin: "20px auto" },
  ctaTitle: {
    fontSize: 17, color: "#1A1A2E", lineHeight: 1.55, marginBottom: 8, fontWeight: 400,
  },
  ctaDesc: { fontSize: 13.5, color: "#999", lineHeight: 1.6, marginBottom: 22 },

  /* form */
  formWrap: { width: "100%", marginTop: 8 },
  field: { marginBottom: 18 },
  label: { display: "block", fontSize: 13, fontWeight: 600, color: "#555", marginBottom: 7 },
  input: {
    width: "100%", padding: "14px 16px", borderRadius: 12,
    border: "1.5px solid #E0E0E0", fontSize: 15, outline: "none",
    background: "#fff", boxSizing: "border-box",
  },
  gradeGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 },
  gradeBtn: {
    padding: "12px 0", borderRadius: 10, border: "1.5px solid #E0E0E0",
    background: "#fff", fontSize: 14, fontWeight: 600, color: "#666", cursor: "pointer",
  },
  privacy: { fontSize: 11.5, color: "#CCC", textAlign: "center", lineHeight: 1.6, marginTop: 14 },

  /* done */
  doneCard: {
    width: "100%", background: "#fff", borderRadius: 20,
    padding: "40px 24px", textAlign: "center", marginTop: 32,
    border: "1px solid #EEE",
  },
  doneTitle: { fontSize: 22, fontWeight: 800, color: "#1A1A2E", marginBottom: 16 },
  doneDesc: { fontSize: 15, color: "#555", lineHeight: 1.75, marginBottom: 20 },
  doneLine: { width: 50, height: 1, background: "#E8E8EE", margin: "0 auto 20px" },
  doneExtra: {
    background: "#F8F7FF", borderRadius: 14, padding: "20px", textAlign: "center",
  },
  doneExtraTitle: { fontSize: 15, fontWeight: 700, color: "#333", marginBottom: 8 },
  doneExtraDesc: { fontSize: 14, color: "#666", lineHeight: 1.7, marginBottom: 10 },
  doneExtraHint: { fontSize: 13, color: "#7C5CFC", fontWeight: 600 },
};
