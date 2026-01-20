import React, { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/layout/Header";
import FooterHint from "../components/layout/FooterHint";
import { SEASONS } from "../data/seasons";
import { STYLES } from "../data/styles";

export default function SeasonPage() {
  const { seasonKey } = useParams();
  const navigate = useNavigate();

  const season = useMemo(
    () => SEASONS.find((s) => s.key === seasonKey) || SEASONS[0],
    [seasonKey]
  );

  return (
    <div style={styles.shell}>
      <Header title={`${season.label} 코디`} backTo="/" />

      <main style={styles.page}>
        <div style={styles.sectionTitle}>{season.label} 스타일</div>

        <div style={styles.row}>
          {STYLES.map((st) => (
            <button
              key={st.key}
              style={styles.chip}
              onClick={() => navigate(`/season/${season.key}/style/${st.key}`)}
            >
              <span style={{ marginRight: 8 }}>{st.icon}</span>
              <span>{st.label}</span>
            </button>
          ))}
        </div>

        <div style={styles.infoCard}>
          <div style={styles.infoTitle}>정보 안내</div>
          <div style={styles.infoText}>
            이 서비스는 쇼핑/판매가 아니라 코디와 아이템을 정리해주는 가이드입니다.
            “보러가기”를 누르면 외부 플랫폼으로 이동합니다.
          </div>
        </div>
      </main>

      <FooterHint />
    </div>
  );
}

const styles = {
  shell: { minHeight: "100vh", background: "#f6f6f4", paddingBottom: 64 },
  page: { padding: 14, display: "flex", flexDirection: "column", gap: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 750 },
  row: { display: "flex", gap: 10, overflowX: "auto", paddingBottom: 6 },
  chip: {
    flex: "0 0 auto",
    borderRadius: 999,
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#fff",
    padding: "10px 12px",
    fontSize: 13,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },
  infoCard: { padding: 14, borderRadius: 18, background: "#fff", border: "1px solid rgba(0,0,0,0.06)" },
  infoTitle: { fontWeight: 750, marginBottom: 6 },
  infoText: { fontSize: 13, opacity: 0.8, lineHeight: 1.5 },
};
