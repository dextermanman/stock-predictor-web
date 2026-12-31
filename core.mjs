// 주가 예측 핵심 계산 (브라우저와 Node 둘 다에서 돌아감, 의존성 없음)
// 데이터 받는 방법(IO)만 바꿔 끼우면 웹 화면에서도 실시간으로 같은 분석을 함.
const UA = { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36' };

export const STOCKS = [
  { id: 'hynix', name: 'SK하이닉스', symbol: '000660.KS', currency: 'KRW', market: '^SOX', marketName: '美 반도체지수(SOX)', leadMarket: true, group: 'kr', kind: '주식',
    ext: [
      { sym: '^SOX', name: '美 반도체지수', scale: 0.025, sign: 1, max: 30, lead: 'same' },
      { sym: '^IXIC', name: '나스닥', scale: 0.02, sign: 1, max: 15, lead: 'same' },
      { sym: '^VIX', name: '공포지수(VIX)', scale: 0.10, sign: -1, max: 15, lead: 'same' },
      { sym: 'EWY', name: '한국 ETF(美장)', scale: 0.02, sign: 1, max: 10, lead: 'same' },
      { sym: 'KRW=X', name: '원달러 환율', scale: 0.008, sign: -1, max: 10, lead: 'same' },
    ],
    news: [{ q: 'SK하이닉스', lang: 'ko' }, { q: '"SK Hynix"', lang: 'en' }] },
  { id: 'samsung', name: '삼성전자', symbol: '005930.KS', currency: 'KRW', market: '^SOX', marketName: '美 반도체지수(SOX)', leadMarket: true, group: 'kr', kind: '주식',
    ext: [
      { sym: '^SOX', name: '美 반도체지수', scale: 0.025, sign: 1, max: 30, lead: 'same' },
      { sym: '^IXIC', name: '나스닥', scale: 0.02, sign: 1, max: 15, lead: 'same' },
      { sym: '^VIX', name: '공포지수(VIX)', scale: 0.10, sign: -1, max: 15, lead: 'same' },
      { sym: 'EWY', name: '한국 ETF(美장)', scale: 0.02, sign: 1, max: 10, lead: 'same' },
      { sym: 'KRW=X', name: '원달러 환율', scale: 0.008, sign: -1, max: 10, lead: 'same' },
    ],
    news: [{ q: '삼성전자 주가', lang: 'ko' }, { q: '"Samsung Electronics" shares', lang: 'en' }] },
  { id: 'spacex', name: '스페이스X', symbol: 'SPCX', currency: 'USD', group: 'us', kind: '주식', market: 'NQ=F', marketName: '나스닥100 선물',
    ext: [
      { sym: '^N225', name: '닛케이(아시아장)', scale: 0.015, sign: 1, max: 10, lead: 'next' },
      { sym: '000001.SS', name: '상해(아시아장)', scale: 0.015, sign: 1, max: 10, lead: 'next' },
      { sym: '^VIX', name: '공포지수(VIX)', scale: 0.10, sign: -1, max: 10, lead: 'same' },
    ],
    news: [{ q: 'SpaceX stock SPCX', lang: 'en' }, { q: '스페이스X 주가', lang: 'ko' }] },
  { id: 'tesla', name: '테슬라', symbol: 'TSLA', currency: 'USD', group: 'us', kind: '주식', market: 'NQ=F', marketName: '나스닥100 선물',
    ext: [
      { sym: '^N225', name: '닛케이(아시아장)', scale: 0.015, sign: 1, max: 10, lead: 'next' },
      { sym: '000001.SS', name: '상해(아시아장)', scale: 0.015, sign: 1, max: 10, lead: 'next' },
      { sym: '^VIX', name: '공포지수(VIX)', scale: 0.10, sign: -1, max: 10, lead: 'same' },
    ],
    news: [{ q: 'Tesla stock', lang: 'en' }, { q: '테슬라 주가', lang: 'ko' }] },
  { id: 'anthropic', name: '앤트로픽', symbol: 'ANT', currency: 'USD', group: 'us', kind: '주식', market: 'NQ=F', marketName: '나스닥100 선물',
    ext: [
      { sym: '^N225', name: '닛케이(아시아장)', scale: 0.015, sign: 1, max: 10, lead: 'next' },
      { sym: '000001.SS', name: '상해(아시아장)', scale: 0.015, sign: 1, max: 10, lead: 'next' },
      { sym: '^VIX', name: '공포지수(VIX)', scale: 0.10, sign: -1, max: 10, lead: 'same' },
    ],
    news: [{ q: 'Anthropic stock ANT', lang: 'en' }, { q: '앤트로픽 주가', lang: 'ko' }] },
  { id: 'google', name: '구글 알파벳', symbol: 'GOOGL', currency: 'USD', group: 'us', kind: '주식', market: 'NQ=F', marketName: '나스닥100 선물',
    ext: [
      { sym: '^N225', name: '닛케이(아시아장)', scale: 0.015, sign: 1, max: 10, lead: 'next' },
      { sym: '000001.SS', name: '상해(아시아장)', scale: 0.015, sign: 1, max: 10, lead: 'next' },
      { sym: '^VIX', name: '공포지수(VIX)', scale: 0.10, sign: -1, max: 10, lead: 'same' },
    ],
    news: [{ q: 'Alphabet Google stock GOOGL', lang: 'en' }, { q: '구글 알파벳 주가', lang: 'ko' }] },
  { id: 'tigerai', name: 'TIGER 글로벌AI전력인프라', short: 'TIGER AI전력', symbol: '491010.KS', currency: 'KRW', group: 'kretf', kind: 'ETF', leadMarket: true,
    market: '^IXIC', marketName: '나스닥',
    ext: [
      { sym: 'VRT', name: '버티브(美장)', scale: 0.04, sign: 1, max: 20, lead: 'same' },
      { sym: 'GEV', name: 'GE버노바(美장)', scale: 0.03, sign: 1, max: 15, lead: 'same' },
      { sym: 'BE', name: '블룸에너지(美장)', scale: 0.06, sign: 1, max: 15, lead: 'same' },
      { sym: '^IXIC', name: '나스닥', scale: 0.02, sign: 1, max: 15, lead: 'same' },
      { sym: 'KRW=X', name: '원달러 환율', scale: 0.008, sign: 1, max: 10, lead: 'same' },
    ],
    news: [{ q: 'TIGER 글로벌AI전력인프라', lang: 'ko' }, { q: 'AI 전력 인프라 버티브 블룸에너지', lang: 'ko' }, { q: 'Vertiv Bloom Energy GE Vernova stocks', lang: 'en' }] },
  { id: 'gold', name: '금', symbol: 'GC=F', currency: 'USD', unit: '온스', group: 'cmdty', kind: '원자재', market: null, marketName: null,
    ext: [
      { sym: 'DX-Y.NYB', name: '달러인덱스', scale: 0.006, sign: -1, max: 15, lead: 'same' },
      { sym: '^TNX', name: '美 10년 금리', scale: 0.03, sign: -1, max: 15, lead: 'same' },
      { sym: '^VIX', name: '공포지수(VIX)', scale: 0.10, sign: 1, max: 10, lead: 'same' },
      { sym: '^GSPC', name: 'S&P500', scale: 0.015, sign: 1, max: 10, lead: 'same' },
    ],
    news: [{ q: 'gold price', lang: 'en' }, { q: '금값', lang: 'ko' }] },
  { id: 'silver', name: '은', symbol: 'SI=F', currency: 'USD', unit: '온스', group: 'cmdty', kind: '원자재', market: null, marketName: null,
    ext: [
      { sym: 'DX-Y.NYB', name: '달러인덱스', scale: 0.006, sign: -1, max: 15, lead: 'same' },
      { sym: '^TNX', name: '美 10년 금리', scale: 0.03, sign: -1, max: 15, lead: 'same' },
      { sym: '^VIX', name: '공포지수(VIX)', scale: 0.10, sign: 1, max: 10, lead: 'same' },
      { sym: '^GSPC', name: 'S&P500', scale: 0.015, sign: 1, max: 10, lead: 'same' },
    ],
    news: [{ q: 'silver price', lang: 'en' }, { q: '은값', lang: 'ko' }] },
];

// 국제 정세 뉴스 (모든 종목 공통)
// ---------------- 락업(보호예수) 해제 일정 ----------------
export const fmtShares = (n) => (n >= 1e8 ? +(n / 1e8).toFixed(n >= 1e9 ? 1 : 2) + "억 주" : Math.round(n / 1e4).toLocaleString("ko-KR") + "만 주");
// 상장 전 주주가 일정 기간 못 파는 주식이 풀리는 날. 숫자는 모두 "최대" 물량(풀린다고 다 파는 건 아님).
// 출처: 각 회사 SEC 최종 투자설명서(424B4) 일정표. date가 null이면 실적 발표일에 따라 정해져 아직 미정.
export const LOCKUPS = {
  SPCX: {
    total: 13.581e9, totalLabel: "전체 주식", ipo: "2026-06-12 상장, 공모가 $135",
    sources: [{ name: "SEC 투자설명서", url: "https://sec.gov/Archives/edgar/data/1181412/000162828026042639/spaceexplorationtechnologi.htm" }, { name: "Orbit Economics 일정 정리", url: "https://orbiteconomics.com/spacex-lockup-schedule/" }],
    events: [
      { date: "2026-08-06", shares: 911.5e6, who: "2분기 실적 이틀 뒤, 180일 그룹 20%" },
      { date: "2026-08-20", shares: 319.0e6, who: "70일째, 180일 그룹 7%" },
      { date: "2026-09-09", shares: 319.0e6, who: "90일째, 7%" },
      { date: "2026-09-10", shares: 59.1e6, who: "계열사 보유분" },
      { date: "2026-09-24", shares: 328.4e6, who: "105일째, 7%" },
      { date: "2026-10-09", shares: 328.4e6, who: "120일째, 7%" },
      { date: "2026-10-22", shares: 1.3e9, who: "3분기 실적 이틀 뒤, 28%" },
      { date: "2026-10-26", shares: 328.4e6, who: "135일째(10-24 토요일), 7%" },
      { date: "2026-12-08", shares: 797.6e6, who: "180일 락업 종료, 남은 물량 전부" },
      { date: null, cond: "4분기 실적 발표 이틀 뒤", shares: 351.9e6, who: "장기 락업 그룹 20% (머스크 제외)" },
      { date: "2027-03-18", shares: 176.0e6, who: "280일째, 장기 그룹 10% (장 마감 후, 첫 거래 3-19)" },
      { date: null, cond: "2027년 1분기 실적 발표 이틀 뒤", shares: 351.9e6, who: "장기 그룹 20%" },
      { date: "2027-05-17", shares: 176.0e6, who: "340일째, 장기 그룹 10%" },
      { date: "2027-06-14", shares: 351.9e6, who: "366일째(6-12 토요일), 장기 그룹 20%" },
      { date: "2027-06-14", shares: 6.4e9, who: "일론 머스크 보유 전량 (6-12 장 마감 후 해제)", big: true },
      { date: null, cond: "2027년 2분기 실적 발표 이틀 뒤", shares: 351.9e6, who: "장기 그룹 나머지" },
    ],
  },
  ANT: {
    ipoShares: 0.984e9, totalLabel: "공모 주식", ipo: "2026-11-19 상장, 공모가 $83 · 락업 대상 약 155억 주",
    sources: [{ name: "SEC 투자설명서", url: "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm" }, { name: "Perpys 일정 정리", url: "https://perpys.com/ipo/anthropic/lock-up" }],
    events: [
      { date: "2026-11-19", shares: 315e6, who: "상장일, 임원·직원 보유분 10%" },
      { date: "2026-12-15", shares: 303e6, who: "27일째, 일부 주주 (A주 1.74억 + N주 1.29억)" },
      { date: "2027-01-05", shares: 303e6, who: "48일째" },
      { date: "2027-01-19", shares: 353e6, who: "62일째" },
      { date: "2027-02-02", shares: 353e6, who: "76일째" },
      { date: null, cond: "2026년 연간 실적 발표 이틀 뒤 (연간 보고서 마감 2027-03-31)", shares: 1.7e9, who: "직원 35% 추가 + 대주주 일부", big: true },
      { date: null, cond: "연간 실적 발표 뒤 13·27·41·55·69일째 (5번)", shares: 480e6, who: "회당 최대 4.8억 주" },
      { date: null, cond: "2027년 1분기 실적 이틀 뒤 또는 2027-05-17 중 빠른 날", shares: 3.0e9, who: "180일 락업 종료, 공동창업자 최대 29% 포함", big: true },
      { date: null, cond: "그 뒤 34·48·62·76일째 (4번)", shares: 447e6, who: "회당 최대 4.47억 주" },
      { date: null, cond: "2027년 2분기 실적 발표 뒤", shares: 558e6, who: "대주주 일부, 이후 회당 5.02억 주씩 추가" },
      { date: null, cond: "2027년 3분기 실적 발표 또는 2027-11-18 중 빠른 날", shares: 1.9e9, who: "공동창업자·0.5% 이상 대주주 전량 해제", big: true },
    ],
  },
};

export const GLOBAL_NEWS = [
  { q: 'Fed interest rate stocks', lang: 'en' }, { q: 'tariffs trade war markets', lang: 'en' },
  { q: 'geopolitical tensions stock market', lang: 'en' }, { q: 'chip export controls China', lang: 'en' },
  { q: '뉴욕증시', lang: 'ko' }, { q: '코스피 외국인', lang: 'ko' }, { q: '반도체 수출 규제', lang: 'ko' }, { q: '관세 증시', lang: 'ko' },
];
const GLOBAL_NEWS_WEIGHT = 0.3; // 뉴스 점수 = 종목뉴스 70% + 국제정세 30%

// 종합 점수 가중치 (합 1)
const W = { tech: 0.55, news: 0.30, market: 0.15 };

// ---------------- 데이터 수집 ----------------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getJSON(url) {
  // 야후는 짧은 시간에 몰리면 429를 주므로 호스트를 바꿔가며 재시도
  let last;
  for (let k = 0; k < 4; k++) {
    const u = k % 2 ? url.replace('query1.', 'query2.') : url;
    const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (r.ok) return r.json();
    last = r.status; await sleep(800 * (k + 1));
  }
  throw new Error(`가격 서버 응답 ${last}`);
}

// 데이터 받는 방법. 기본은 직접 인터넷(Node). 웹 화면은 여기를 바꿔 끼움(중계 서버 + 저장된 과거 시세).
export const IO = { prices: null, text: null, translate: null };
// 중계 서버(구글 앱스 스크립트): 웹 화면의 실시간 시세·뉴스 + 영어 뉴스 제목 번역
export const PROXY = 'https://script.google.com/macros/s/AKfycbyDrdWCjVzbo4ePZMh1JAra86fApu1b-hueQ85dIA88dODFlp68HlfKjYGd72_FM3VM/exec';
async function translateKo(texts) {
  if (IO.translate) return IO.translate(texts);
  const r = await fetch(PROXY, { method: 'POST', body: JSON.stringify({ translate: texts }), signal: AbortSignal.timeout(40000) });
  return (await r.json()).tr || {};
}
// 영어 뉴스 제목에 한국어 번역(ko)을 붙임. 실패해도 분석은 그대로 진행
export async function addKorean(lists) {
  const items = lists.flat().filter((h) => h && h.lang === 'en' && !h.ko && h.title);
  const texts = [...new Set(items.map((h) => h.title))];
  if (!texts.length) return 0;
  let map = {};
  try { for (let s = 0; s < texts.length; s += 120) Object.assign(map, await translateKo(texts.slice(s, s + 120))); } catch { return 0; }
  let n = 0;
  for (const h of items) { const k = map[h.title]; if (k) { h.ko = decode(String(k)).replace(/[\u200b\u200c\ufeff]/g, '').replace(/\s+/g, ' ').trim(); n++; } }
  return n;
}
export const chartUrl = (symbol, range) => `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=1d`;
export const newsUrl = ({ q, lang }) => `https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:4d')}&${lang === 'ko' ? 'hl=ko&gl=KR&ceid=KR:ko' : 'hl=en-US&gl=US&ceid=US:en'}`;

export async function fetchPrices(symbol, range = '2y') {
  if (IO.prices) return IO.prices(symbol, range);
  return parseChart(await getJSON(chartUrl(symbol, range)), symbol);
}

export function parseChart(j, symbol) {
  const res = j?.chart?.result?.[0];
  if (!res) throw new Error('가격 데이터 없음: ' + symbol);
  const q = res.indicators.quote[0];
  const rows = [];
  res.timestamp.forEach((t, i) => {
    if (q.close[i] == null) return;
    rows.push({
      date: new Date((t + res.meta.gmtoffset) * 1000).toISOString().slice(0, 10),
      open: q.open[i], high: q.high[i], low: q.low[i], close: q.close[i], volume: q.volume[i] || 0,
    });
  });
  // 같은 날짜 중복 제거(장중 데이터가 마지막에 붙는 경우)
  const dedup = [];
  for (const r of rows) {
    if (dedup.length && dedup[dedup.length - 1].date === r.date) dedup[dedup.length - 1] = r; else dedup.push(r);
  }
  // 야후가 마지막 거래일 막대의 종가를 비워 보내는 경우가 있음 → 현재가(meta)로 채움 (장중엔 실시간 가격)
  const m = res.meta;
  if (m.regularMarketPrice != null && m.regularMarketTime) {
    const md = new Date((m.regularMarketTime + m.gmtoffset) * 1000).toISOString().slice(0, 10);
    const last = dedup.at(-1);
    const p = m.regularMarketPrice;
    if (last && last.date === md) {
      last.close = p;
      if (m.regularMarketDayHigh != null) last.high = Math.max(last.high ?? p, m.regularMarketDayHigh, p);
      if (m.regularMarketDayLow != null) last.low = Math.min(last.low ?? p, m.regularMarketDayLow, p);
    } else if (!last || last.date < md) {
      dedup.push({ date: md, open: p, high: m.regularMarketDayHigh ?? p, low: m.regularMarketDayLow ?? p, close: p, volume: m.regularMarketVolume || 0 });
    }
  }
  return { rows: dedup, meta: res.meta };
}

const decode = (s) => s.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).trim();

export async function fetchNews({ q, lang }) {
  const url = newsUrl({ q, lang });
  const xml = IO.text ? await IO.text(url) : await (await fetch(url, { headers: UA })).text();
  const items = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const b = m[1];
    const get = (tag) => decode((b.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`)) || [])[1] || '');
    let title = get('title');
    const source = get('source');
    if (source && title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3));
    items.push({ title, link: get('link'), source, time: new Date(get('pubDate')).getTime() || 0, lang });
  }
  return items;
}

// ---------------- 뉴스 호재/악재 판단 (키워드 사전) ----------------
const POS = {
  ko: ['상승', '급등', '강세', '반등', '신고가', '최고가', '사상 최대', '사상최대', '최대 실적', '호실적', '어닝 서프라이즈', '흑자', '수주', '공급 계약', '계약 체결',
    '상향', '매수', '순매수', '돌파', '랠리', '호재', '수혜', '승인', '성공', '기대감', '훈풍', '껑충', '불기둥', '회복', '개선', '증가', '확대', '목표가 올', '질주', '최고치'],
  en: ['surge', 'soar', 'jump', 'rally', 'beat', 'beats', 'upgrade', 'record', 'gain', 'gains', 'rise', 'rises', 'bullish', 'outperform', 'buy rating', 'approval',
    'approved', 'success', 'wins', 'win ', 'contract', 'climb', 'climbs', 'boost', 'strong', 'raises', 'raised', 'tops', 'higher', 'rebound', 'all-time high', 'upside'],
};
const NEG = {
  ko: ['하락', '급락', '약세', '폭락', '신저가', '적자', '하향', '매도', '순매도', '우려', '리스크', '감소', '부진', '악재', '쇼크', '손실', '둔화', '경고', '소송',
    '리콜', '조사', '제재', '관세', '실패', '폭발', '지연', '쪼그라', '공포', '차익실현', '털썩', '뚝', '추락', '먹구름', '최저', '파업', '목표가 내', '고점 논란', '거품', '버블', '보복', '위태'],
  en: ['plunge', 'plunges', 'fall', 'falls', 'drop', 'drops', 'slump', 'miss', 'misses', 'downgrade', 'cut', 'cuts', 'loss', 'bearish', 'sell rating', 'recall', 'probe',
    'lawsuit', 'delay', 'crash', 'fear', 'fears', 'concern', 'warning', 'tariff', 'explosion', 'tumble', 'tumbles', 'sink', 'sinks', 'slide', 'slides', 'lower', 'weak',
    'investigation', 'bubble', 'retaliation', 'risks', 'risk ', 'stall', 'stalls', 'escalate', 'curbs', 'selloff', 'sell-off', 'lockup', 'lock-up', 'decline', 'declines', 'down '],
};

// 거시/국제 표현 (먼저 검사하고 지움: 'rate cut'의 cut이 악재로 잡히지 않게)
const MACRO_POS = ['금리 인하', '금리인하', '인하 기대', 'rate cut', 'rate cuts', '휴전', 'ceasefire', '타결', 'trade deal', '무역 합의', '관세 유예', '관세 인하',
  '규제 완화', '완화', 'eases', 'easing', 'stimulus', '부양책', 'soft landing', '연착륙', '외국인 순매수', '물가 둔화', 'inflation cools', 'cooler inflation'];
const MACRO_NEG = ['strong sell', 'downgrades', '금리 인상', '금리인상', 'rate hike', 'rate hikes', '전쟁', 'war', '공습', 'strike on', 'missile', '미사일', '긴장', 'tensions', '제재', 'sanctions',
  '침체', 'recession', '셧다운', 'shutdown', '관세 부과', '관세 폭탄', 'new tariffs', '수출 규제', '수출 통제', 'export controls', 'export ban', '인플레이션 우려', 'hot inflation',
  '외국인 순매도', '외국인 매도', '디폴트', 'default', '위기', 'crisis', '봉쇄', 'blockade', 'invasion', '침공', '쇼크'];

export function scoreHeadline(title, lang) {
  let t = ' ' + title.toLowerCase() + ' ';
  const hits = { pos: [], neg: [] };
  for (const w of MACRO_POS) if (t.includes(w.toLowerCase())) { hits.pos.push(w); t = t.split(w.toLowerCase()).join(' '); }
  for (const w of MACRO_NEG) if (t.includes(w.toLowerCase())) { hits.neg.push(w); t = t.split(w.toLowerCase()).join(' '); }
  for (const w of POS[lang]) if (t.includes(w.toLowerCase())) hits.pos.push(w.trim());
  for (const w of NEG[lang]) if (t.includes(w.toLowerCase())) hits.neg.push(w.trim());
  const raw = hits.pos.length - hits.neg.length;
  return { score: Math.max(-1, Math.min(1, raw / 2)), hits };
}

function newsScore(items) {
  // 최근 뉴스일수록 가중치 큼 (반감기 36시간)
  const now = Date.now();
  let sum = 0, wsum = 0;
  for (const it of items) {
    const ageH = Math.max(0, (now - it.time) / 3600000);
    const w = Math.pow(0.5, ageH / 36);
    if (it.score !== 0) { sum += it.score * w; wsum += w; }
    else wsum += w * 0.3; // 중립 뉴스는 살짝만 반영(점수를 0쪽으로 당김)
  }
  return wsum ? Math.max(-100, Math.min(100, (sum / wsum) * 100)) : 0;
}

// ---------------- 기술적 지표 ----------------
const sma = (a, n) => a.map((_, i) => (i < n - 1 ? null : a.slice(i - n + 1, i + 1).reduce((s, x) => s + x, 0) / n));
function ema(a, n) {
  const k = 2 / (n + 1); const out = []; let prev = null;
  a.forEach((x, i) => { prev = i === 0 ? x : x * k + prev * (1 - k); out.push(prev); });
  return out;
}
function rsi(c, n = 14) {
  const out = Array(c.length).fill(null); let g = 0, l = 0;
  for (let i = 1; i < c.length; i++) {
    const d = c[i] - c[i - 1];
    const up = Math.max(d, 0), dn = Math.max(-d, 0);
    if (i <= n) { g += up / n; l += dn / n; if (i === n) out[i] = 100 - 100 / (1 + g / (l || 1e-9)); }
    else { g = (g * (n - 1) + up) / n; l = (l * (n - 1) + dn) / n; out[i] = 100 - 100 / (1 + g / (l || 1e-9)); }
  }
  return out;
}
function stdev(a, n) {
  return a.map((_, i) => {
    if (i < n - 1) return null;
    const s = a.slice(i - n + 1, i + 1); const m = s.reduce((x, y) => x + y, 0) / n;
    return Math.sqrt(s.reduce((x, y) => x + (y - m) ** 2, 0) / n);
  });
}

export function indicators(rows) {
  const c = rows.map((r) => r.close), v = rows.map((r) => r.volume);
  const ma5 = sma(c, 5), ma20 = sma(c, 20), ma60 = sma(c, 60), sd20 = stdev(c, 20);
  const e12 = ema(c, 12), e26 = ema(c, 26);
  const macd = e12.map((x, i) => x - e26[i]);
  const signal = ema(macd, 9);
  const hist = macd.map((x, i) => x - signal[i]);
  const r14 = rsi(c, 14), vma20 = sma(v, 20);
  const bbU = ma20.map((m, i) => (m == null ? null : m + 2 * sd20[i]));
  const bbL = ma20.map((m, i) => (m == null ? null : m - 2 * sd20[i]));
  return { c, v, ma5, ma20, ma60, macd, signal, hist, rsi: r14, vma20, bbU, bbL };
}

const clamp = (x, a = -1, b = 1) => Math.max(a, Math.min(b, x));

// i번째 날까지의 데이터만 보고 차트 점수(-100~100)와 근거를 만든다
export function techScoreAt(ind, i, mkt = undefined) {
  const { c, v, hist, rsi: r, vma20, bbU, bbL } = ind;
  const parts = [];
  // 상장한 지 얼마 안 된 종목: 20일선이 없으면 있는 날짜만큼의 평균으로 대신
  const avgTo = (k, n) => { const a = c.slice(Math.max(0, k - n + 1), k + 1); return a.reduce((x, y) => x + y, 0) / a.length; };
  const ma20 = (k) => ind.ma20[k] ?? avgTo(Math.max(0, k), 20);
  const short = ind.ma20[i] == null;
  // 1) 추세 (25점): 가격 vs 20일선, 20일선 vs 60일선, 20일선 기울기
  const m20 = ma20(i), m20p = ma20(Math.max(0, i - 5));
  const ma60i = ind.ma60[i] ?? m20;
  const trend = ((c[i] > m20 ? 1 : -1) + (ind.ma60[i] == null ? 0 : m20 > ma60i ? 1 : -1) + (m20 > m20p ? 1 : -1)) / 3;
  parts.push({ key: '추세(이동평균)', val: trend * 25, max: 25,
    why: short ? `상장 ${c.length}거래일: 주가가 평균 ${c[i] > m20 ? '위' : '아래'}, 평균선 ${m20 > m20p ? '상승 중' : '하락 중'}`
      : `${c[i] > m20 ? '주가가 20일선 위' : '주가가 20일선 아래'}, ${ind.ma60[i] == null ? '60일선 없음' : m20 > ma60i ? '20일선>60일선(정배열)' : '20일선<60일선(역배열)'}, 20일선 ${m20 > m20p ? '상승 중' : '하락 중'}` });
  // 2) MACD (20점): 히스토그램 부호 + 방향
  const m = i < 3 ? 0 : (hist[i] > 0 ? 0.5 : -0.5) + (hist[i] > hist[i - 1] ? 0.5 : -0.5);
  parts.push({ key: 'MACD', val: m * 20, max: 20, why: `MACD ${hist[i] > 0 ? '시그널 위' : '시그널 아래'}, 힘이 ${hist[i] > hist[i - 1] ? '세지는 중' : '약해지는 중'}` });
  // 3) RSI (20점): 30 이하 과매도=반등 기대, 70 이상 과매수=조정 주의
  const ri = r[i] ?? 50;
  const rs = ri < 30 ? 1 : ri > 70 ? -1 : (ri - 50) / 40;
  parts.push({ key: 'RSI', val: rs * 20, max: 20, why: `RSI ${ri.toFixed(0)} (${ri < 30 ? '과매도, 반등 기대' : ri > 70 ? '과열, 조정 주의' : ri >= 50 ? '매수세 우위' : '매도세 우위'})` });
  // 4) 볼린저밴드 (15점): 밴드 밖으로 튀면 되돌림
  const pb = bbU[i] == null ? 0.5 : (c[i] - bbL[i]) / (bbU[i] - bbL[i] || 1);
  const bs = pb < 0 ? 1 : pb > 1 ? -1 : pb < 0.15 ? 0.5 : pb > 0.85 ? -0.5 : 0;
  parts.push({ key: '볼린저밴드', val: bs * 15, max: 15, why: `밴드 위치 ${(pb * 100).toFixed(0)}% (${pb < 0 ? '하단 이탈, 되돌림 기대' : pb > 1 ? '상단 돌파, 과열' : pb < 0.15 ? '하단 근처' : pb > 0.85 ? '상단 근처' : '중간'})` });
  // 5) 5일 모멘텀 (10점)
  const r5 = c[i] / c[Math.max(0, i - 5)] - 1;
  parts.push({ key: '5일 흐름', val: clamp(r5 / 0.06) * 10, max: 10, why: `최근 5거래일 ${(r5 * 100).toFixed(1)}%` });
  // 6) 거래량 (10점): 평소의 1.5배 이상이면 그날 방향에 힘 실림
  const vavg = vma20[i] ?? v.slice(0, i + 1).reduce((x, y) => x + y, 0) / (i + 1);
  const vr = vavg ? v[i] / vavg : 1;
  const dayUp = c[i] >= c[Math.max(0, i - 1)];
  const vs = vr > 1.5 ? (dayUp ? 1 : -1) : 0;
  parts.push({ key: '거래량', val: vs * 10, max: 10, why: `평소 대비 ${vr.toFixed(1)}배${vr > 1.5 ? (dayUp ? ' (상승에 힘 실림)' : ' (하락에 힘 실림)') : ''}` });
  // 7) 해외 시장 신호 (한국 종목: 간밤 미국장 / 미국 종목: 개장 전 아시아장, VIX)
  if (Array.isArray(mkt)) for (const e of mkt) parts.push({ key: e.key, val: (e.v == null ? 0 : clamp(e.v)) * e.max, max: e.max, why: e.why, global: true });
  const score = clamp(parts.reduce((s, p) => s + p.val, 0), -100, 100);
  return { score, parts };
}

// 과거 데이터로 "차트 점수만" 썼을 때 적중률 (뉴스는 과거분을 못 구해서 제외)
export function backtest(ind, horizon, lookback = 250, mf = () => undefined) {
  const n = ind.c.length;
  let hit = 0, total = 0, strongHit = 0, strongTotal = 0, upDays = 0;
  for (let i = Math.max(65, n - 1 - horizon - lookback); i < n - horizon; i++) {
    const { score } = techScoreAt(ind, i, mf(i));
    const actual = ind.c[i + horizon] - ind.c[i];
    if (actual > 0) upDays++;
    if (Math.abs(score) < 5) continue;
    const ok = Math.sign(score) === Math.sign(actual);
    total++; if (ok) hit++;
    if (Math.abs(score) >= 30) { strongTotal++; if (ok) strongHit++; }
  }
  const days = Math.min(lookback, n - horizon - 65);
  return {
    horizon, samples: total, hitRate: total ? hit / total : null,
    strongSamples: strongTotal, strongHitRate: strongTotal ? strongHit / strongTotal : null,
    baseUpRate: days > 0 ? upDays / days : null, // 그냥 '항상 상승'이라고 찍었을 때 맞는 비율 (비교 기준)
  };
}

// ---------------- 종목별 학습 보정 (로지스틱 회귀) ----------------
// 6개 차트 신호가 이 종목에서 실제로 얼마나 맞았는지 과거 데이터로 가중치를 배운다.
// 최근 TEST일은 학습에 쓰지 않고 '시험지'로만 써서 정직한 적중률을 잰다.
const TEST = 120, VAL = 120;
// 해외 지표 조합 후보 (ext 배열의 인덱스). 검증 구간 성적으로 종목마다 하나 고름
const CANDIDATES = {
  kr: [[0], [0, 2], [0, 1], [0, 1, 2], [0, 2, 3], [0, 1, 2, 3, 4]],
  us: [[], [0, 1], [2], [0, 1, 2]],
  kretf: [[0], [0, 1], [0, 1, 2], [3], [0, 3], [0, 1, 2, 3], [0, 1, 2, 3, 4]],
  cmdty: [[], [0], [0, 1], [0, 1, 2], [0, 1, 2, 3], [2], [0, 2]],
};
const sig = (z) => 1 / (1 + Math.exp(-z));
function feats(ind, i, mf) { return techScoreAt(ind, i, mf(i)).parts.map((p) => p.val / p.max); }
function fitLR(X, y, lambda = 2, iters = 1500, lr = 0.3) {
  const d = X[0].length; const w = Array(d + 1).fill(0); const n = X.length;
  for (let t = 0; t < iters; t++) {
    const g = Array(d + 1).fill(0);
    for (let k = 0; k < n; k++) {
      const z = w[d] + X[k].reduce((s, x, j) => s + x * w[j], 0);
      const e = sig(z) - y[k];
      for (let j = 0; j < d; j++) g[j] += e * X[k][j];
      g[d] += e;
    }
    for (let j = 0; j < d; j++) w[j] -= lr * (g[j] / n + (lambda / n) * w[j]);
    w[d] -= lr * g[d] / n;
  }
  return w;
}
const predictLR = (w, x) => sig(w[x.length] + x.reduce((s, v, j) => s + v * w[j], 0));

export function fitModel(ind, horizon, mf = () => undefined) {
  const n = ind.c.length; const X = [], y = [], idx = [];
  for (let i = 65; i < n - horizon; i++) { X.push(feats(ind, i, mf)); y.push(ind.c[i + horizon] > ind.c[i] ? 1 : 0); idx.push(i); }
  if (X.length < TEST + VAL + 150) return { usable: false, confidence: '낮음', reason: `상장한 지 얼마 안 돼 학습 데이터 부족(${X.length}일), 기본 규칙 사용`, samples: X.length };
  const cut = X.length - TEST;
  // 조합 고르기용 검증 점수: 시험 구간 바로 앞 VAL일 (시험 구간은 절대 안 봄)
  const vcut = cut - VAL;
  const wVal = fitLR(X.slice(0, vcut), y.slice(0, vcut));
  let vok = 0, vrule = 0;
  for (let k = vcut; k < cut; k++) {
    if ((predictLR(wVal, X[k]) > 0.5 ? 1 : 0) === y[k]) vok++;
    if ((techScoreAt(ind, idx[k], mf(idx[k])).score > 0 ? 1 : 0) === y[k]) vrule++;
  }
  const valAcc = Math.max(vok, vrule) / VAL;
  const wTrain = fitLR(X.slice(0, cut), y.slice(0, cut));
  let ok = 0, ruleOk = 0;
  for (let k = cut; k < X.length; k++) {
    if ((predictLR(wTrain, X[k]) > 0.5 ? 1 : 0) === y[k]) ok++;
    if ((techScoreAt(ind, idx[k], mf(idx[k])).score > 0 ? 1 : 0) === y[k]) ruleOk++;
  }
  const testUp = y.slice(cut).reduce((a, b) => a + b, 0) / TEST;
  const testAcc = ok / TEST, ruleAcc = ruleOk / TEST;
  const baseline = Math.max(testUp, 1 - testUp); // '항상 같은 쪽'으로 찍었을 때
  const w = fitLR(X, y); // 실제 예측엔 전체 기간으로 다시 학습
  const usable = testAcc > 0.5 && testAcc >= ruleAcc;
  const usedAcc = usable ? testAcc : ruleAcc;
  const edge = usedAcc - baseline;
  return { usable, w, testAcc, ruleAcc, usedAcc, baseline, edge, valAcc, testUpRate: testUp, samples: X.length,
    confidence: edge >= 0.05 ? '높음' : edge > 0 ? '보통' : '낮음',
    reason: usable ? '이 종목 맞춤 학습 모델 사용' : '학습 모델이 기본 규칙보다 못해서 기본 규칙 사용' };
}


export function evaluateLog(log, priceMap) {
  for (const e of log) {
    if (e.result) continue;
    const rows = priceMap[e.symbol]; if (!rows) continue;
    const idx = rows.findIndex((r) => r.date === e.baseDate);
    if (idx < 0 || idx + 1 >= rows.length) continue;
    const next = rows[idx + 1];
    const chg = next.close / e.basePrice - 1;
    const actual = chg > 0.002 ? '상승' : chg < -0.002 ? '하락' : '보합';
    e.result = { date: next.date, close: next.close, changePct: +(chg * 100).toFixed(2), actual,
      hit: e.call === '관망' ? null : e.call === actual };
  }
  return log;
}

// ---------------- 메인 ----------------
const label = (s) => (s >= 15 ? '상승' : s <= -15 ? '하락' : '관망');

export async function collectNews(queries, limit) {
  const lists = await Promise.all(queries.map((n) => fetchNews(n).catch(() => [])));
  const seen = new Set(); const out = [];
  for (const it of lists.flat().sort((a, b) => b.time - a.time)) {
    const k = it.title.slice(0, 40); if (seen.has(k)) continue; seen.add(k);
    const sc = scoreHeadline(it.title, it.lang);
    out.push({ ...it, score: sc.score, hits: [...sc.hits.pos.map((w) => '+' + w), ...sc.hits.neg.map((w) => '-' + w)] });
  }
  return out.slice(0, limit);
}

// ---------------- 오늘 왜 올랐나/내렸나 보고서 ----------------
// 가격이 움직인 날(마지막 거래일)을 기준으로 ①해외 시장 ②차트 사건 ③뉴스 에서 같은 방향의 근거를 찾아 세기 순으로 정리
// 보고서에 쓰는 영어 키워드 → 한국어
const KW_KO = { surge: '급등', soar: '급등', jump: '급등', rally: '랠리', beat: '실적 호조', beats: '실적 호조', upgrade: '등급 상향', record: '사상 최고', gain: '상승', gains: '상승',
  rise: '상승', rises: '상승', bullish: '강세 전망', outperform: '시장 수익률 상회', 'buy rating': '매수 의견', approval: '승인', approved: '승인', success: '성공', wins: '수주·승리', win: '수주·승리',
  contract: '계약', climb: '상승', climbs: '상승', boost: '호재', strong: '강세', raises: '상향', raised: '상향', tops: '예상 상회', higher: '상승', rebound: '반등', 'all-time high': '사상 최고가', upside: '상승 여력',
  plunge: '폭락', plunges: '폭락', fall: '하락', falls: '하락', drop: '하락', drops: '하락', slump: '부진', miss: '실적 미달', misses: '실적 미달', downgrade: '등급 하향', downgrades: '등급 하향', cut: '하향', cuts: '하향',
  loss: '손실', bearish: '약세 전망', 'sell rating': '매도 의견', 'strong sell': '강력 매도', recall: '리콜', probe: '조사', lawsuit: '소송', delay: '지연', crash: '폭락', fear: '공포', fears: '우려', concern: '우려',
  warning: '경고', tariff: '관세', explosion: '폭발', tumble: '급락', tumbles: '급락', sink: '하락', sinks: '하락', slide: '하락', slides: '하락', lower: '하락', weak: '약세', investigation: '조사', bubble: '거품',
  retaliation: '보복', risks: '위험', risk: '위험', stall: '정체', stalls: '정체', escalate: '갈등 고조', curbs: '규제', selloff: '매도세', 'sell-off': '매도세', lockup: '락업', 'lock-up': '락업', decline: '하락', declines: '하락', down: '하락',
  'rate cut': '금리 인하', 'rate cuts': '금리 인하', ceasefire: '휴전', 'trade deal': '무역 합의', eases: '완화', easing: '완화', stimulus: '부양책', 'soft landing': '연착륙', 'inflation cools': '물가 둔화', 'cooler inflation': '물가 둔화',
  'rate hike': '금리 인상', 'rate hikes': '금리 인상', war: '전쟁', 'strike on': '공습', missile: '미사일', tensions: '긴장', sanctions: '제재', recession: '침체', shutdown: '셧다운', 'new tariffs': '신규 관세',
  'export controls': '수출 통제', 'export ban': '수출 금지', 'hot inflation': '물가 급등', default: '디폴트', crisis: '위기', blockade: '봉쇄', invasion: '침공' };
const ASIA = new Set(['^N225', '000001.SS']);
const MKT_LABEL = { '^SOX': '미국 반도체지수', '^IXIC': '나스닥', 'NQ=F': '나스닥100 선물', '^GSPC': 'S&P500', '^VIX': '공포지수(VIX)', 'EWY': '한국 ETF(EWY)',
  'KRW=X': '원달러 환율', '^N225': '일본 닛케이', '000001.SS': '상해 지수', 'DX-Y.NYB': '달러인덱스', '^TNX': '미국 10년 금리', 'VRT': '버티브', 'GEV': 'GE버노바', 'BE': '블룸에너지' };
const pctS = (r) => (r > 0 ? '+' : '') + (r * 100).toFixed(2) + '%';

export function explainMove({ st, rows, ind, rets, globalNews, headlines }) {
  const i = rows.length - 1; if (i < 1) return null;
  const D = rows[i].date, chg = rows[i].close / rows[i - 1].close - 1;
  const dir = chg > 0.003 ? 1 : chg < -0.003 ? -1 : 0;
  const word = dir > 0 ? '상승' : dir < 0 ? '하락' : '보합';
  const out = { date: D, changePct: +(chg * 100).toFixed(2), dir, word, reasons: [], news: [], summary: '' };
  if (!dir) { out.summary = `${st.name}은(는) ${D} ${pctS(chg)}로 거의 움직이지 않았어요.`; return out; }
  const kr = /\.KS$/.test(st.symbol);
  // ① 해외 시장: 이 종목 거래 시간 전에(또는 같은 시간에) 끝난 장의 등락
  const syms = new Map();
  for (const g of st.ext) syms.set(g.sym, { sign: g.sign, scale: g.scale });
  if (st.market && !syms.has(st.market)) syms.set(st.market, { sign: 1, scale: 0.015 });
  for (const [sym, g] of syms) {
    const m = rets[sym]; if (!m) continue;
    const prevSession = kr && !ASIA.has(sym) && !/=X$/.test(sym); // 한국 종목에겐 간밤 미국장
    const ds = Object.keys(m).filter((d) => (prevSession ? d < D : d <= D)).sort();
    const d = ds.at(-1); if (!d) continue;
    const r = m[d], z = (g.sign * r) / g.scale; // 주가에 미치는 방향과 세기
    if (Math.sign(z) !== dir || Math.abs(z) < 0.35) continue;
    const name = MKT_LABEL[sym] || sym;
    const when = prevSession ? '간밤 ' : '';
    const tail = g.sign < 0 ? (sym === '^VIX' ? (r < 0 ? '불안이 줄면서 사는 사람이 늘었어요' : '불안이 커지면서 파는 사람이 늘었어요')
      : sym === 'KRW=X' ? (r < 0 ? '원화가 강해져 외국인 돈이 들어오기 좋았어요' : '원화가 약해져 외국인 돈이 빠지기 쉬웠어요')
      : (r < 0 ? '내려서 오히려 호재였어요' : '올라서 부담이 됐어요')) : (sym === 'KRW=X' ? (r > 0 ? '원화가 약해져 달러로 된 자산 값이 원화로 더 커졌어요' : '원화가 강해져 달러로 된 자산 값이 원화로 줄었어요') : dir > 0 ? '같이 끌어올렸어요' : '같이 끌어내렸어요');
    out.reasons.push({ kind: '해외 시장', text: `${when}${name} ${pctS(r)}, ${tail}`, w: Math.min(3, Math.abs(z)) * 1.1 });
  }
  // ② 차트 사건
  const c = ind.c, v = ind.v, up = dir > 0;
  const vavg = ind.vma20[i - 1] ?? ind.vma20[i];
  const vr = vavg ? v[i] / vavg : 1;
  if (vr >= 1.5) out.reasons.push({ kind: '거래량', text: `거래량이 평소의 ${vr.toFixed(1)}배, ${up ? '사려는 돈이 몰렸어요' : '팔려는 물량이 쏟아졌어요'}`, w: Math.min(2.5, vr - 0.5) });
  const ma = ind.ma20;
  if (ma[i] != null && ma[i - 1] != null) {
    if (up && c[i - 1] < ma[i - 1] && c[i] > ma[i]) out.reasons.push({ kind: '차트', text: '20일 평균선을 아래에서 위로 뚫었어요(추세 반전 신호)', w: 1.4 });
    if (!up && c[i - 1] > ma[i - 1] && c[i] < ma[i]) out.reasons.push({ kind: '차트', text: '20일 평균선 아래로 내려왔어요(추세 약화 신호)', w: 1.4 });
  }
  const r1 = ind.rsi[i - 1];
  if (r1 != null && up && r1 < 35) out.reasons.push({ kind: '차트', text: `전날까지 너무 많이 떨어진 상태(RSI ${r1.toFixed(0)})라 되오르는 힘이 있었어요`, w: 1.3 });
  if (r1 != null && !up && r1 > 65) out.reasons.push({ kind: '차트', text: `전날까지 많이 오른 상태(RSI ${r1.toFixed(0)})라 차익을 챙기는 매물이 나왔어요`, w: 1.3 });
  if (ind.bbL[i - 1] != null && up && c[i - 1] <= ind.bbL[i - 1] * 1.01) out.reasons.push({ kind: '차트', text: '볼린저밴드 아래쪽 끝에서 튕겨 올랐어요', w: 1 });
  if (ind.bbU[i - 1] != null && !up && c[i - 1] >= ind.bbU[i - 1] * 0.99) out.reasons.push({ kind: '차트', text: '볼린저밴드 위쪽 끝에서 되밀렸어요', w: 1 });
  const win = c.slice(Math.max(0, i - 20), i);
  if (win.length >= 10 && up && c[i] > Math.max(...win)) out.reasons.push({ kind: '차트', text: '최근 20거래일 중 가장 높은 가격을 뚫었어요(신고가 돌파)', w: 1.2 });
  if (win.length >= 10 && !up && c[i] < Math.min(...win)) out.reasons.push({ kind: '차트', text: '최근 20거래일 중 가장 낮은 가격까지 내려갔어요', w: 1.2 });
  let streak = 0; for (let k = i; k > 0 && Math.sign(c[k] - c[k - 1]) === dir; k--) streak++;
  if (streak >= 3) out.reasons.push({ kind: '흐름', text: `${streak}거래일 연속 ${word}이에요`, w: 0.6 + streak * 0.1 });
  if (up && rows[i].open > rows[i - 1].high) out.reasons.push({ kind: '차트', text: '장이 열자마자 전날 최고가보다 높게 시작했어요(갭 상승)', w: 1 });
  if (!up && rows[i].open < rows[i - 1].low) out.reasons.push({ kind: '차트', text: '장이 열자마자 전날 최저가보다 낮게 시작했어요(갭 하락)', w: 1 });
  // 락업 해제: 이 날 또는 직전 2일 안에 풀린 물량
  const lk = LOCKUPS[st.symbol];
  if (lk) {
    const dd = new Date(D + "T00:00:00Z").getTime();
    const near = lk.events.filter((e) => e.date && dd - new Date(e.date + "T00:00:00Z").getTime() >= 0 && dd - new Date(e.date + "T00:00:00Z").getTime() <= 3 * 86400000);
    if (near.length) {
      const sh = near.reduce((s, e) => s + e.shares, 0);
      const txt = fmtShares(sh);
      if (dir < 0) out.reasons.push({ kind: "락업 해제", text: `${near[0].date.slice(5).replace("-", "월 ")}일 락업이 풀려 최대 ${txt}가 팔 수 있는 물량이 됐어요(매물 부담)`, w: 1.7 });
      else out.reasons.push({ kind: "락업 해제", text: `${near[0].date.slice(5).replace("-", "월 ")}일 최대 ${txt} 락업이 풀렸는데도 사려는 힘이 더 컸어요`, w: 1.0 });
    }
  }
  // ③ 뉴스: 최근 2일, 같은 방향 뉴스
  const recent = (h) => Date.now() - h.time < 48 * 3600000;
  const sameDir = (h) => Math.sign(h.score) === dir;
  out.news = headlines.filter((h) => recent(h) && sameDir(h)).slice(0, 4).map(({ title, link, source, time, hits, lang }) => ({ title, link, source, time, hits, lang }));
  const gl = (globalNews?.headlines || []).filter((h) => recent(h) && sameDir(h));
  const opp = headlines.filter((h) => recent(h) && h.score && !sameDir(h)).length;
  if (out.news.length) {
    const kw = [...new Set(out.news.flatMap((h) => h.hits.filter((x) => x[0] === (dir > 0 ? '+' : '-')).map((x) => KW_KO[x.slice(1).toLowerCase()] || x.slice(1))))].slice(0, 4);
    out.reasons.push({ kind: '뉴스', text: `${dir > 0 ? '호재' : '악재'} 뉴스가 ${out.news.length}건 나왔어요${kw.length ? ` (${kw.join(', ')})` : ''}${opp ? `. 반대 뉴스도 ${opp}건 있었어요` : ''}`, w: 0.8 + out.news.length * 0.35, top: out.news[0].title });
  }
  if (gl.length >= 3) out.reasons.push({ kind: '국제 정세', text: `국제 정세 뉴스도 ${dir > 0 ? '호재' : '악재'} 쪽이 ${gl.length}건 있었어요`, w: Math.min(0.9, 0.5 + gl.length * 0.03), top: gl[0].title });
  out.reasons.sort((a, b) => b.w - a.w);
  out.reasons = out.reasons.slice(0, 5).map(({ w, ...r }) => ({ ...r, strength: w >= 2 ? '큼' : w >= 1.2 ? '보통' : '작음' }));
  // 한 문단 요약
  const r = out.reasons;
  const last = st.name.charCodeAt(st.name.length - 1);
  const josa = last >= 0xac00 && last <= 0xd7a3 && (last - 0xac00) % 28 ? "은" : "는";
  const head = `${st.name}${josa} ${+D.slice(5, 7)}월 ${+D.slice(8)}일 ${pctS(chg)} ${word}했어요.`;
  if (!r.length) out.summary = `${head} 뚜렷한 이유는 못 찾았어요. 해외 시장이나 뉴스와 상관없는 사고파는 물량 영향일 수 있어요.`;
  const ida = (w) => { const k = w.charCodeAt(w.length - 1); return k >= 0xac00 && k <= 0xd7a3 && (k - 0xac00) % 28 ? "이에요" : "예요"; };
  if (r.length) out.summary = `${head} 가장 큰 이유는 ${r[0].kind}${ida(r[0].kind)}. ${r[0].text}.${r[1] ? ` 또 ${r[1].text}.` : ""}${out.news[0] ? ` 대표 뉴스는 “${out.news[0].title}”예요.` : ""}`;
  return out;
}

// saved: 서버(깃허브)에서 미리 학습한 모델. 있으면 무거운 학습을 건너뛰고 최신 가격으로 점수만 다시 계산
export async function analyzeOne(st, marketCache, globalNews, saved = null) {
  const { rows, meta } = await fetchPrices(st.symbol);
  const ind = indicators(rows);
  const i = rows.length - 1;

  // 해외 지표 (2년치, 같은 지수는 한 번만 받음)
  const getM = (sym) => (marketCache[sym] ||= fetchPrices(sym, '2y').catch(() => null));
  const rets = {}, lastDate = {};
  const allExt = st.ext;
  for (const g of allExt) {
    const d = await getM(g.sym); rets[g.sym] = {};
    if (d) { for (let k = 1; k < d.rows.length; k++) rets[g.sym][d.rows[k].date] = d.rows[k].close / d.rows[k - 1].close - 1; lastDate[g.sym] = d.rows.at(-1).date; }
  }
  const makeMf = (ext) => (k) => ext.map((g) => {
    let d;
    if (g.lead === 'same') d = rows[k].date;
    else d = k + 1 < rows.length ? rows[k + 1].date : (lastDate[g.sym] > rows[k].date ? lastDate[g.sym] : null);
    const r = d ? rets[g.sym][d] : null;
    return { key: g.name, v: r == null ? null : (g.sign * r) / g.scale, max: g.max,
      why: r == null ? (g.lead === 'next' ? '아시아장이 아직 안 끝나서 반영 전' : '해당 날짜 데이터 없음') : `${(r * 100).toFixed(2)}% (${d})${g.sign < 0 ? ' · 오르면 주가엔 악재로 작용' : ''}` };
  });
  const mk = st.market ? await getM(st.market) : null;
  const mret = {};
  if (mk) for (let k = 1; k < mk.rows.length; k++) mret[mk.rows[k].date] = mk.rows[k].close / mk.rows[k - 1].close - 1;
  const mLast = mk?.rows.at(-1);

  // 해외 지표 조합 후보마다 학습해 보고, 검증 구간 성적이 가장 좋은 조합을 씀
  const cands = CANDIDATES[st.group].map((ix) => ix.map((j) => allExt[j]));
  const pick = (h) => {
    let best = null;
    CANDIDATES[st.group].forEach((ix, ci) => {
      const ext = cands[ci];
      const mfC = makeMf(ext); const m = fitModel(ind, h, mfC);
      const v = m.valAcc ?? -1;
      if (!best || v > best.v + 0.004) best = { v, m, mf: mfC, ext, ix };
    });
    return best;
  };
  const useSaved = (s) => { const ext = s.ix.map((j) => allExt[j]); return { m: s.m, mf: makeMf(ext), ext, ix: s.ix }; };
  const b1 = saved?.h1 ? useSaved(saved.h1) : pick(1), b5 = saved?.h5 ? useSaved(saved.h5) : pick(5);
  const slim = (b) => { const { usable, w, testAcc, ruleAcc, usedAcc, baseline, edge, valAcc, samples, confidence, reason } = b.m; return { ix: b.ix, m: { usable, w, testAcc, ruleAcc, usedAcc, baseline, edge, valAcc, samples, confidence, reason } }; };
  const mf = b1.mf, m1 = b1.m, m5 = b5.m;
  const rule = techScoreAt(ind, i, mf(i));
  const rule5 = techScoreAt(ind, i, b5.mf(i));
  const globalsUsed = b1.ext.map((g) => g.name);
  const globalsAll = allExt.map((g) => ({ name: g.name, used: globalsUsed.includes(g.name), ...mf(i).find((e) => e.key === g.name) || makeMf([g])(i)[0] }));
  const x = rule.parts.map((p) => p.val / p.max);
  const learned = (m, xx = x) => clamp((predictLR(m.w, xx) - 0.5) * 400, -100, 100);
  const x5 = rule5.parts.map((p) => p.val / p.max);
  const techScore = m1.usable ? learned(m1) : rule.score;
  const tech = { score: techScore, ruleScore: rule.score, mode: m1.usable ? 'learned' : 'rule',
    parts: rule.parts.map((pt, j) => ({ ...pt, weight: m1.usable ? +m1.w[j].toFixed(2) : null })) };

  // 미국 종목: 나스닥 선물이 주가보다 '나중 날짜'에 움직였을 때만(=장 마감 후 새 정보) 반영
  let market = { name: st.marketName, changePct: mLast ? +((mret[mLast.date] || 0) * 100).toFixed(2) : null, date: mLast?.date, used: false, score: 0 };
  if (st.market && !st.leadMarket && mLast && mLast.date > rows[i].date) { market.used = true; market.score = clamp(mret[mLast.date] / 0.02) * 100; }
  if (st.leadMarket) market.used = 'in-tech';

  // 뉴스: 종목 뉴스 + 국제 정세
  const top = await collectNews(st.news, 24);
  const stockNews = newsScore(top);
  const nScore = (1 - GLOBAL_NEWS_WEIGHT) * stockNews + GLOBAL_NEWS_WEIGHT * globalNews.score;

  // 뉴스는 과거 검증을 못 하므로, 차트 모델이 검증상 잘 맞을수록 뉴스 비중을 줄임 (12%~35%)
  const newsW = clamp(0.35 - (m1.edge ?? 0) * 1.5, 0.12, 0.35);
  const final = market.used === true ? (1 - newsW - W.market) * tech.score + newsW * nScore + W.market * market.score
    : (1 - newsW) * tech.score + newsW * nScore;
  // 확률은 '과거 시험 성적'만큼만 자신 있게: 시험 적중률 65%면 최대 ±30%p, 검증 안 된 모델은 ±10%p
  const spread = (m) => (m.usedAcc != null ? clamp((m.usedAcc - 0.5) * 250, 5, 30) : 10);
  const probUp = Math.round(50 + (final / 100) * spread(m1));
  const weekTech = m5.usable ? learned(m5, x5) : rule5.score;
  const weekScore = 0.7 * weekTech + 0.3 * nScore;
  // 1주 예측이 과거 시험에서 '찍기'보다 못했으면 방향을 말하지 않고 관망
  const weekBad = m5.edge != null && m5.edge <= 0;

  const chart = rows.slice(-130).map((r, k) => {
    const j = rows.length - 130 + k;
    return { ...r, ma20: ind.ma20[j], ma60: ind.ma60[j], bbU: ind.bbU[j], bbL: ind.bbL[j], rsi: ind.rsi[j], hist: ind.hist[j] };
  });

  return {
    ...st, news: undefined,
    price: rows[i].close, prevClose: rows[i - 1].close, date: rows[i].date,
    changePct: +((rows[i].close / rows[i - 1].close - 1) * 100).toFixed(2),
    marketState: meta.marketState || null,
    asOf: meta.regularMarketTime ? meta.regularMarketTime * 1000 : null, exchangeTz: meta.exchangeTimezoneName,
    tradingPeriod: meta.currentTradingPeriod?.regular ? { start: meta.currentTradingPeriod.regular.start * 1000, end: meta.currentTradingPeriod.regular.end * 1000 } : null,
    tech: { ...tech, model: { testAcc: m1.testAcc, ruleAcc: m1.ruleAcc, usedAcc: m1.usedAcc, baseline: m1.baseline, reason: m1.reason, samples: m1.samples } },
    confidence: m1.confidence, newsWeight: +newsW.toFixed(2), stockNewsScore: Math.round(stockNews), globals: { used: globalsUsed, all: globalsAll }, newsScore: Math.round(nScore), market,
    final: Math.round(final), call: probUp >= 55 ? '상승' : probUp <= 45 ? '하락' : '관망', probUp,
    week: { score: Math.round(weekScore), call: weekBad ? '관망' : ((q) => (q >= 55 ? '상승' : q <= 45 ? '하락' : '관망'))(Math.round(50 + (weekScore / 100) * spread(m5))), probUp: weekBad ? null : Math.round(50 + (weekScore / 100) * spread(m5)),
      note: weekBad ? '1주 예측은 과거 시험에서 찍기보다 못해서 방향을 말하지 않아요' : null, mode: m5.usable ? 'learned' : 'rule',
      confidence: m5.confidence, model: { testAcc: m5.testAcc, ruleAcc: m5.ruleAcc, usedAcc: m5.usedAcc, baseline: m5.baseline, reason: m5.reason } },
    backtest: { d1: backtest(ind, 1, 250, mf), d5: backtest(ind, 5, 250, mf) },
    headlines: top, chart, rows: undefined,
    lockup: LOCKUPS[st.symbol] || null,
    move: explainMove({ st, rows, ind, rets: { ...rets, ...(st.market ? { [st.market]: mret } : {}) }, globalNews, headlines: top }),
    _rows: rows,
    model: { h1: slim(b1), h5: slim(b5) },
  };
}


// 전체 종목 분석 (국제 정세 뉴스 → 종목별). savedModels: { [symbol]: model } 이 있으면 학습 생략
export async function analyzeAll(savedModels = {}, onProgress = null) {
  const marketCache = {};
  const gItems = await collectNews(GLOBAL_NEWS, 30);
  const globalNews = { score: Math.round(newsScore(gItems)), headlines: gItems, weight: GLOBAL_NEWS_WEIGHT };
  const results = [];
  for (const s of STOCKS) {
    results.push(await analyzeOne(s, marketCache, globalNews, savedModels[s.symbol]).catch((e) => ({ ...s, error: String(e.message || e) })));
    onProgress?.(results.length, STOCKS.length);
  }
  // 영어 뉴스 번역 (화면·보고서용, 점수 계산은 원문으로 이미 끝남)
  const ok = results.filter((r) => !r.error);
  await addKorean([globalNews.headlines, ...ok.map((r) => r.headlines)]);
  const ko = new Map([...globalNews.headlines, ...ok.flatMap((r) => r.headlines)].filter((h) => h.ko).map((h) => [h.title, h.ko]));
  for (const r of ok) {
    const m = r.move; if (!m) continue;
    for (const n of m.news) if (ko.has(n.title)) { n.ko = ko.get(n.title); n.lang = 'en'; }
    for (const x of m.reasons) if (x.top && ko.has(x.top)) x.top = ko.get(x.top);
    if (m.news[0]?.ko) m.summary = m.summary.replace(m.news[0].title, m.news[0].ko.replace(/[.。]$/, ''));
  }
  return { globalNews, results, marketCache };
}

// 웹 화면이 미리 받아둘 시세·뉴스 주소 목록
export function liveSymbols() {
  const set = new Set();
  for (const s of STOCKS) { set.add(s.symbol); for (const g of s.ext) set.add(g.sym); if (s.market) set.add(s.market); }
  return [...set];
}
export function liveNewsQueries() { return [...GLOBAL_NEWS, ...STOCKS.flatMap((s) => s.news)]; }
export { W as WEIGHTS };
