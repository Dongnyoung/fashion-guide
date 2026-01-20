import React from "react";

export default function FooterHint() {
  return (
    <div style={styles.footer}>
      <span style={styles.footerText}>
        “보러가기”는 구매가 아닌 외부 링크 안내입니다. (정보 큐레이션/가이드)
      </span>
    </div>
  );
}

const styles = {
  footer: {
    position: "fixed",
    left: 0,
    right: 0,
    bottom: 0,
    padding: "10px 14px",
    background: "rgba(246,246,244,0.9)",
    backdropFilter: "blur(10px)",
    borderTop: "1px solid rgba(0,0,0,0.06)",
  },
  footerText: { fontSize: 12, opacity: 0.75 },
};
