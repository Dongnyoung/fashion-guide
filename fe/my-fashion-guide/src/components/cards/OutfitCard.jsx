import React from "react";

export default function OutfitCard({ outfit }) {
  return (
    <a
      href={outfit.contentUrl}
      target="_blank"
      rel="noreferrer"
      style={styles.outfitCard}
      aria-label={`${outfit.title} 외부로 이동`}
    >
      <div style={{ ...styles.outfitThumb, backgroundImage: `url(${outfit.thumbnailUrl})` }} />
      <div style={styles.outfitBody}>
        <div style={styles.outfitTitle}>{outfit.title}</div>
        <div style={styles.outfitSubRow}>
          <span style={styles.sourceTag}>{outfit.sourceType}</span>
          <span style={styles.outfitCreator}>{outfit.creatorName}</span>
        </div>
        <div style={styles.tinyNote}>외부 콘텐츠로 이동합니다</div>
      </div>
    </a>
  );
}

const styles = {
  outfitCard: {
    flex: "0 0 auto",
    width: 280,
    borderRadius: 18,
    border: "1px solid rgba(0,0,0,0.06)",
    background: "#fff",
    textDecoration: "none",
    color: "inherit",
    overflow: "hidden",
    scrollSnapAlign: "start",
  },
  outfitThumb: { height: 160, backgroundSize: "cover", backgroundPosition: "center" },
  outfitBody: { padding: 12, display: "flex", flexDirection: "column", gap: 8 },
  outfitTitle: { fontSize: 14, fontWeight: 750, lineHeight: 1.3 },
  outfitSubRow: { display: "flex", gap: 8, alignItems: "center" },
  sourceTag: { fontSize: 11, padding: "4px 8px", borderRadius: 999, background: "#111", color: "#fff" },
  outfitCreator: { fontSize: 12, opacity: 0.75 },
  tinyNote: { fontSize: 11, opacity: 0.6 },
};
