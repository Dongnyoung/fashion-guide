import React, { useMemo } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/layout/Header";
import FooterHint from "../components/layout/FooterHint";
import OutfitCard from "../components/cards/OutfitCard";
import { SEASONS } from "../data/seasons";
import { STYLES } from "../data/styles";
import { SAMPLE_OUTFITS, SAMPLE_INFLUENCERS, GROOMING_CREATORS } from "../data/sample";
import { buildMusinsaSearchUrl } from "../utils/musinsa";

export default function StyleDetailPage() {
  const { seasonKey, styleKey } = useParams();

  const season = useMemo(
    () => SEASONS.find((s) => s.key === seasonKey) || SEASONS[0],
    [seasonKey]
  );
  const styleLabel = STYLES.find((s) => s.key === styleKey)?.label ?? styleKey;

  const outfits = useMemo(
    () => SAMPLE_OUTFITS.filter((o) => o.season === season.key && o.style === styleKey),
    [season.key, styleKey]
  );

  const itemTypes = useMemo(() => {
    const set = new Set();
    outfits.forEach((o) => (o.items || []).forEach((it) => set.add(it)));
    return Array.from(set).slice(0, 10);
  }, [outfits]);

  return (
    <div style={styles.shell}>
      <Header title={`${season.label} · ${styleLabel}`} backTo={`/season/${season.key}`} />

      <main style={styles.page}>
        {/* 베스트 코디 */}
        <div style={styles.sectionHeaderRow}>
          <div>
            <div style={styles.sectionTitle}>베스트 코디</div>
            <div style={styles.sectionSub}>{season.label} · {styleLabel}</div>
          </div>
        </div>

        <div style={styles.hScroll}>
          {outfits.length === 0 ? (
            <div style={styles.emptyCard}>아직 코디가 없습니다. (MVP에서는 수동 추가)</div>
          ) : (
            outfits.map((o) => <OutfitCard key={o.id} outfit={o} />)
          )}
        </div>

        {/* 인플루언서 */}
        <div style={{ height: 10 }} />
        <div style={styles.sectionTitle}>이 스타일의 인플루언서</div>
        <div style={styles.list}>
          {SAMPLE_INFLUENCERS.map((inf) => (
            <a key={inf.id} href={inf.url} target="_blank" rel="noreferrer" style={styles.listRow}>
              <div style={styles.avatar}>{inf.name.slice(0, 1)}</div>
              <div style={{ flex: 1 }}>
                <div style={styles.listTitle}>{inf.name}</div>
                <div style={styles.listSub}>{inf.platform}</div>
              </div>
              <div style={styles.tag}>{inf.platform}</div>
            </a>
          ))}
        </div>

        {/* 아이템 */}
        <div style={{ height: 10 }} />
        <div style={styles.sectionTitle}>자주 쓰이는 아이템</div>

        {outfits.length === 0 ? (
          <div style={styles.emptyCard}>아직 코디가 없습니다. (MVP에서는 수동 추가)</div>
        ) : (
          outfits.map((o) => (
            <div key={o.id} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {/* 코디 제목/ID 헤더 */}
              <div style={styles.sectionHeaderRow}>
                <div>
                  <div style={styles.sectionTitle}>

                    {/* 원하면 o.id도 같이 */}
                    {o.creatorName}
                  </div>
                  <div style={styles.sectionSub}>
                    코디 : {o.sourceType} · {o.creatorName}
                  </div>
                </div>
              </div>

              {/* 해당 코디의 아이템만 */}
              <div style={styles.itemsGrid}>
                {(o.items || []).slice(0, 10).map((item) => (
                  <div key={`${o.id}-${item}`} style={styles.itemCard}>
                    <div style={styles.itemName}>{item}</div>
                    <div style={styles.itemMeta}>아이템 · {o.creatorName} 기반</div>
                    <a
                      style={styles.primaryLinkBtn}
                      href={buildMusinsaSearchUrl(`${item} 남자`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      무신사에서 보기
                    </a>
                    <div style={styles.tinyNote}>외부 쇼핑몰로 이동합니다</div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}

        {/* 남자관리 */}
        <div style={{ height: 10 }} />
        <div style={styles.sectionHeaderRow}>
          <div>
            <div style={styles.sectionTitle}>남자 관리</div>
            <div style={styles.sectionSub}>헤어 · 피부 · 향까지 같이 정리</div>
          </div>
          <span style={styles.muted}>옵션 섹션</span>
        </div>

        <div style={styles.list}>
          {GROOMING_CREATORS.map((g) => (
            <a key={g.id} href={g.url} target="_blank" rel="noreferrer" style={styles.listRow}>
              <div style={styles.avatar}>{g.name.slice(0, 1)}</div>
              <div style={{ flex: 1 }}>
                <div style={styles.listTitle}>{g.name}</div>
                <div style={styles.listSub}>{g.topic} · {g.platform}</div>
              </div>
              <div style={styles.tag}>{g.platform}</div>
            </a>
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
  sectionHeaderRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 750 },
  sectionSub: { fontSize: 12, opacity: 0.68, marginTop: 2 },
  hScroll: { display: "flex", gap: 12, overflowX: "auto", paddingBottom: 6, scrollSnapType: "x mandatory" },
  emptyCard: { padding: 14, borderRadius: 18, background: "#fff", border: "1px dashed rgba(0,0,0,0.2)" },
  list: { display: "flex", flexDirection: "column", gap: 10 },
  listRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 16,
    background: "#fff",
    border: "1px solid rgba(0,0,0,0.06)",
    textDecoration: "none",
    color: "inherit",
  },
  avatar: { width: 36, height: 36, borderRadius: 12, display: "grid", placeItems: "center", background: "#111", color: "#fff", fontWeight: 800 },
  listTitle: { fontSize: 13, fontWeight: 750 },
  listSub: { fontSize: 12, opacity: 0.7, marginTop: 2 },
  tag: { fontSize: 11, padding: "6px 10px", borderRadius: 999, border: "1px solid rgba(0,0,0,0.08)", background: "#f7f7f7" },
  itemsGrid: { display: "grid", gridTemplateColumns: "1fr", gap: 10 },
  itemCard: { padding: 12, borderRadius: 16, background: "#fff", border: "1px solid rgba(0,0,0,0.06)" },
  itemName: { fontSize: 13, fontWeight: 800, marginBottom: 4 },
  itemMeta: { fontSize: 12, opacity: 0.72, marginBottom: 10 },
  primaryLinkBtn: { display: "inline-block", width: "100%", textAlign: "center", padding: "10px 12px", borderRadius: 14, background: "#111", color: "#fff", textDecoration: "none", fontSize: 13, fontWeight: 750 },
  tinyNote: { fontSize: 11, opacity: 0.6 },
  muted: { fontSize: 12, opacity: 0.6 },
};
