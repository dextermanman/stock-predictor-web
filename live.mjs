// 웹 화면 실시간 분석: 저장된 과거 시세(hist.json) + 지금 시세·뉴스(중계 서버) → 서버가 학습해 둔 모델로 바로 다시 계산
// live.mjs?v=... 로 불렸으면 core.mjs도 같은 꼬리표로 불러 옛 파일(브라우저 캐시)을 안 씀
const core = await import('./core.mjs' + new URL(import.meta.url).search);

export async function liveAnalyze({ base, hist, fetchBatch }) {
  const syms = core.liveSymbols();
  const priceUrls = syms.map((s) => core.chartUrl(s, '5d'));
  const newsUrls = [...new Set(core.liveNewsQueries().map(core.newsUrl))];
  const [pg, ng] = await Promise.all([fetchBatch(priceUrls), fetchBatch(newsUrls).catch(() => ({}))]);
  const live = {};
  syms.forEach((s, i) => { const b = pg[priceUrls[i]]; if (b) { try { live[s] = core.parseChart(JSON.parse(b), s); } catch {} } });
  const liveCount = Object.keys(live).length;
  if (!liveCount) throw new Error('실시간 시세를 못 받았어요');

  core.IO.prices = async (sym) => {
    const h = (hist[sym] || []).map(([date, open, high, low, close, volume]) => ({ date, open, high, low, close, volume }));
    const l = live[sym];
    if (!l) { if (!h.length) throw new Error('시세 없음: ' + sym); return { rows: h, meta: {} }; }
    const first = l.rows[0]?.date;
    return { rows: h.filter((r) => r.date < first).concat(l.rows), meta: l.meta };
  };
  core.IO.text = async (u) => ng[u] || '';
  const newsOk = Object.values(ng).some(Boolean);

  // 번역: 서버가 이미 번역해 둔 제목은 그대로 쓰고, 새 제목만 중계 서버에 물어봄(15초 넘으면 원문으로)
  const known = new Map([...(base.globalNews?.headlines || []), ...base.stocks.flatMap((s) => s.headlines || [])].filter((h) => h.ko).map((h) => [h.title, h.ko]));
  core.IO.translate = async (texts) => {
    const out = {}, need = [];
    for (const t of texts) (known.has(t) ? (out[t] = known.get(t)) : need.push(t));
    if (need.length) {
      try {
        const r = await fetch(core.PROXY, { method: 'POST', body: JSON.stringify({ translate: need }), signal: AbortSignal.timeout(15000) });
        Object.assign(out, (await r.json()).tr || {});
      } catch {}
    }
    return out;
  };
  const saved = Object.fromEntries(base.stocks.filter((s) => s.model).map((s) => [s.symbol, s.model]));
  const { globalNews, results } = await core.analyzeAll(saved);
  const stocks = results.map((r) => {
    delete r._rows;
    const b = base.stocks.find((x) => x.symbol === r.symbol);
    if (r.error || !b) return b ? { ...b, liveError: r.error } : r;
    const out = { ...r, record: b.record };
    if (!newsOk) { out.headlines = b.headlines; out.stockNewsScore = b.stockNewsScore; }
    return out;
  });
  return {
    ...base, generatedAt: new Date().toISOString(), baseGeneratedAt: base.generatedAt, live: { prices: liveCount, of: syms.length, news: newsOk },
    globalNews: newsOk && globalNews.headlines.length ? globalNews : base.globalNews, stocks,
  };
}
