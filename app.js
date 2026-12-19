// Sample data only (not live prices). Generated from a fixed seed so it looks the same each visit.
const STOCKS = [
  { symbol: 'ADCO', name: 'AdCo Media', start: 42, drift: 0.004, vol: 0.02, note: 'Advertising platform. Ad spend growth lifts revenue.' },
  { symbol: 'BRND', name: 'BrandWorks', start: 88, drift: 0.002, vol: 0.012, note: 'Consumer brands with strong customer loyalty.' },
  { symbol: 'SHOP', name: 'ShopStream', start: 25, drift: -0.002, vol: 0.03, note: 'E-commerce. Sensitive to marketing cost per customer.' },
  { symbol: 'DATA', name: 'DataPulse', start: 130, drift: 0.003, vol: 0.018, note: 'Analytics tools used by marketing teams.' }
];

function rng(seed) { // small deterministic random generator
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

function series(stock, idx) {
  const rand = rng(1000 + idx * 97);
  const out = [stock.start];
  for (let i = 1; i < 30; i++) {
    const change = stock.drift + (rand() - 0.5) * 2 * stock.vol;
    out.push(+(out[i - 1] * (1 + change)).toFixed(2));
  }
  return out;
}

function chartSvg(data, up) {
  const w = 600, h = 220, pad = 10;
  const min = Math.min(...data), max = Math.max(...data);
  const x = i => pad + (i / (data.length - 1)) * (w - pad * 2);
  const y = v => h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
  const pts = data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const color = up ? '#4ade80' : '#f87171';
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="30 day price chart">` +
    `<polyline fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" points="${pts}"/>` +
    `<text x="${pad}" y="14" fill="#9aa6c8" font-size="12">High ${max.toFixed(2)}</text>` +
    `<text x="${pad}" y="${h - 2}" fill="#9aa6c8" font-size="12">Low ${min.toFixed(2)}</text></svg>`;
}

const list = document.getElementById('watchlist');

function select(i) {
  const s = STOCKS[i], d = s.data;
  const pct = ((d[d.length - 1] - d[0]) / d[0]) * 100;
  document.getElementById('chart-title').textContent = `${s.symbol} – ${s.name}`;
  document.getElementById('chart').innerHTML = chartSvg(d, pct >= 0);
  document.getElementById('chart-note').textContent = `${s.note} 30-day change: ${pct >= 0 ? '+' : ''}${pct.toFixed(1)}% (sample data).`;
  [...list.children].forEach((el, n) => el.classList.toggle('active', n === i));
}

STOCKS.forEach((s, i) => {
  s.data = series(s, i);
  const last = s.data[s.data.length - 1], prev = s.data[s.data.length - 2];
  const day = ((last - prev) / prev) * 100;
  const btn = document.createElement('button');
  btn.className = 'stock';
  btn.innerHTML = `<span><b>${s.symbol}</b><small>${s.name}</small></span>` +
    `<span class="price"><b>$${last.toFixed(2)}</b><small class="${day >= 0 ? 'up' : 'dn'}">${day >= 0 ? '+' : ''}${day.toFixed(2)}%</small></span>`;
  btn.addEventListener('click', () => select(i));
  list.appendChild(btn);
});

select(0);
