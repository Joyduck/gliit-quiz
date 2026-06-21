export const S = {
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

  primaryBtn: {
    width: "100%", maxWidth: 340, padding: "16px 0", borderRadius: 14,
    border: "none", background: "linear-gradient(135deg, #7C5CFC, #5A3FD9)",
    color: "#fff", fontSize: 17, fontWeight: 700, cursor: "pointer",
    boxShadow: "0 4px 18px rgba(124,92,252,0.28)",
  },

  progWrap: { width: "100%", display: "flex", alignItems: "center", gap: 12, marginBottom: 28 },
  progTrack: { flex: 1, height: 5, background: "#EBEBEB", borderRadius: 3, overflow: "hidden" },
  progFill: {
    height: "100%", background: "linear-gradient(90deg,#7C5CFC,#B490FF)",
    borderRadius: 3, transition: "width 0.4s ease",
  },
  progLabel: { fontSize: 13, fontWeight: 600, color: "#AAA", minWidth: 40, textAlign: "right" },

  qCard: { width: "100%", marginBottom: 24 },
  qNum: { fontSize: 13, fontWeight: 700, color: "#7C5CFC", letterSpacing: 1, marginBottom: 8, display: "block" },
  qText: {
    fontSize: 20, fontWeight: 700, color: "#1A1A2E", lineHeight: 1.5,
    wordBreak: "keep-all", whiteSpace: "pre-line",
  },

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

  resultLabel: {
    fontSize: 14, color: "#999", marginTop: 16, marginBottom: 14, fontWeight: 500,
  },

  shareCard: {
    width: "100%", padding: "40px 24px 28px", borderRadius: 24,
    textAlign: "center", color: "#fff", position: "relative",
    marginBottom: 20, overflow: "hidden",
  },
  shareCharImg: {
    width: 300, height: 300, objectFit: "contain",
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

  shareBtn: {
    width: "100%", padding: "14px 0", borderRadius: 12,
    border: "1.5px solid #E0E0E0", background: "#fff",
    fontSize: 15, fontWeight: 600, color: "#555",
    cursor: "pointer", marginBottom: 8,
  },

  ctaBox: { width: "100%", textAlign: "center", marginTop: 8 },
  ctaDivider: { width: 40, height: 1, background: "#E0E0E0", margin: "20px auto" },
  ctaTitle: {
    fontSize: 17, color: "#1A1A2E", lineHeight: 1.55, marginBottom: 8, fontWeight: 400,
  },
  ctaDesc: { fontSize: 13.5, color: "#999", lineHeight: 1.6, marginBottom: 22 },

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
