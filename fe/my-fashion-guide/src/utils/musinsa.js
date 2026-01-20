export function buildMusinsaSearchUrl(keyword) {
    const q = encodeURIComponent(keyword);
    return `https://www.musinsa.com/search/goods?keyword=${q}`;
  }
  