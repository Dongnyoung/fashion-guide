import React from "react";
import { useNavigate } from "react-router-dom";
import { SEASONS } from "../data/seasons";
import FooterHint from "../components/layout/FooterHint";
import Header from "../components/layout/Header";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={styles.shell}>
      <Header title="STYLE GUIDE" backTo={null} />

      <main style={styles.page}>
        <div style={styles.hero}>
          <div style={styles.heroEyebrow}>오늘 뭐 입지?</div>
          <div style={styles.heroTitle}>계절로 시작하는 남자 코디 가이드</div>
          <div style={styles.heroDesc}>
            판매가 아니라 정리. 코디를 보고, 아이템을 이해하고, 외부에서 확인하세요.
          </div>
        </div>

        <div style={styles.grid2x2}>
          {SEASONS.map((s) => (
            <button
              key={s.key}
              style={styles.seasonCard}
              onClick={() => navigate(`/season/${s.key}`)}
            >
              <div style={styles.seasonCardTop}>
                <div style={styles.seasonLabel}>{s.label}</div>
                <div style={styles.seasonSub}>{s.subtitle}</div>
              </div>
              <div style={styles.pill}>탐색하기</div>
            </button>
          ))}
        </div>
      </main>

      <FooterHint />
    </div>
  );
}

const styles = {
  shell: { minHeight: "100vh", background: "#f6f6f4", paddingBottom: 64 },
  page: { padding: 14, display: "flex", flexDirection: "column", gap: 12 },
  hero: { padding: 14, borderRadius: 18, background: "#fff", border: "1px solid rgba(0,0,0,0.06)" },
  heroEyebrow: { fontSize: 12, opacity: 0.75, marginBottom: 6 },
  heroTitle: { fontSize: 20, fontWeight: 750, lineHeight: 1.2, marginBottom: 6 },
  heroDesc: { fontSize: 13, opacity: 0.78, lineHeight: 1.5 },
  grid2x2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 },
  seasonCard: {
    borderRadius: 18,
    border: "1px solid rgba(0,0,0,0.06)",
    background: "#fff",
    padding: 14,
    textAlign: "left",
    cursor: "pointer",
    minHeight: 120,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  seasonCardTop: { display: "flex", flexDirection: "column", gap: 6 },
  seasonLabel: { fontSize: 16, fontWeight: 750 },
  seasonSub: { fontSize: 12, opacity: 0.75 },
  pill: {
    fontSize: 12,
    padding: "6px 10px",
    borderRadius: 999,
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#f7f7f7",
    width: "fit-content",
  },
};
