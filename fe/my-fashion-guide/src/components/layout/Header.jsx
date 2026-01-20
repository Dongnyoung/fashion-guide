import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header({ title, backTo }) {
  const navigate = useNavigate();

  return (
    <header style={styles.header}>
      <button
        style={styles.backBtn}
        onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
        aria-label="뒤로가기"
      >
        ←
      </button>
      <div style={styles.headerTitle}>{title}</div>
      <div style={{ width: 40 }} />
    </header>
  );
}

const styles = {
  header: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    background: "rgba(246,246,244,0.9)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid rgba(0,0,0,0.06)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 14px",
  },
  backBtn: {
    width: 40,
    height: 36,
    borderRadius: 999,
    border: "1px solid rgba(0,0,0,0.08)",
    background: "#fff",
    cursor: "pointer",
  },
  headerTitle: { fontWeight: 650, fontSize: 14, letterSpacing: 0.6 },
};
