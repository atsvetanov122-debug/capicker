const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
const state = {
  category: params.get('category') || 'engines',
  region: params.get('region') || 'US',
  q: params.get('q') || '',
  minPrice: params.get('minPrice') || '',
  maxPrice: params.get('maxPrice') || '',
  condition: params.get('condition') || '',
  sort: params.get('sort') || 'BestMatch',
  page: parseInt(params.get('page') || '1', 10)
};

// Fill form
$('#category').value = state.category;
$('#region').value   = state.region;
$('#q').value        = state.q;
$('#minPrice').value = state.minPrice;
$('#maxPrice').value = state.maxPrice;
$('#condition').value= state.condition;
$('#sort').value     = state.sort;

async function fetchResults() {
  const sp = new URLSearchParams({
    category: state.category,
    region: state.region,
    q: state.q,
    minPrice: state.minPrice,
    maxPrice: state.maxPrice,
    condition: state.condition,
    sort: state.sort,
    page: String(state.page),
    limit: '48'
  });
  const r = await fetch(`/api?${sp.toString()}`);
  if (!r.ok) {
    const t = await r.text();
    throw new Error(`API error ${r.status}: ${t}`);
  }
  return r.json();
}

function render(items, count) {
  const box = $('#results');
  box.innerHTML = '';
  if (!items || items.length === 0) {
    box.innerHTML = '<p class="muted">No results. Try different keywords or region.</p>';
    return;
  }
  for (const it of items) {
    const card = document.createElement('a');
    card.className = 'item';
    card.href = it.url || '#';
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.innerHTML = `
      <div class="thumb">${it.image ? `<img src="${it.image}" alt="">` : '<div class="ph"></div>'}</div>
      <div class="meta">
        <h3>${it.title || 'Untitled'}</h3>
        <p class="muted">${it.condition || ''} ${it.seller ? ' • ' + it.seller : ''}</p>
        <div class="price">${it.price || ''}</div>
      </div>
    `;
    box.appendChild(card);
  }
  $('#pager').innerHTML = `
    <div class="pager-row">
      <button ${state.page<=1?'disabled':''} id="prev">Prev</button>
      <span>Page ${state.page}</span>
      <button id="next">Next</button>
    </div>
  `;
  $('#prev')?.addEventListener('click', () => { state.page=Math.max(1,state.page-1); updateUrl(); load(); });
  $('#next')?.addEventListener('click', () => { state.page=state.page+1; updateUrl(); load(); });
}

function updateUrl() {
  const sp = new URLSearchParams();
  Object.entries(state).forEach(([k,v]) => { if (v) sp.set(k, String(v)); });
  history.replaceState({}, '', `?${sp.toString()}`);
}

async function load() {
  $('#results').innerHTML = '<p class="muted">Loading…</p>';
  try {
    const { items, count } = await fetchResults();
    render(items, count);
  } catch (err) {
    $('#results').innerHTML = `<pre class="error">${String(err)}</pre>`;
  }
}
document.getElementById('filters').addEventListener('submit', (e) => {
  e.preventDefault();
  state.category = $('#category').value;
  state.region   = $('#region').value;
  state.q        = $('#q').value.trim();
  state.minPrice = $('#minPrice').value.trim();
  state.maxPrice = $('#maxPrice').value.trim();
  state.condition= $('#condition').value;
  state.sort     = $('#sort').value;
  state.page     = 1;
  updateUrl();
  load();
});
load();
