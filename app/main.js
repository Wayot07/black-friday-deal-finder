// Friday Finder: search, filter and sort the deals, plus one page per deal.
// Routes: #/ (the board) and #/deal/<id> (one deal).
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { cards, dealPage, listPage, missingPage, percentOff, saveAmount } from './views.js';

const app = document.getElementById('app');
const categories = [...new Set(deals.map((d) => d.category))].sort();
const stores = [...new Set(deals.map((d) => d.store))].sort();

const state = { q: '', cat: '', store: '', disc: 0, sort: 'discount' };

export function applyFilters(all, s) {
  const q = s.q.trim().toLowerCase();
  let out = all.filter(
    (d) =>
      (q === '' || `${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)) &&
      (s.cat === '' || d.category === s.cat) &&
      (s.store === '' || d.store === s.store) &&
      percentOff(d) >= s.disc,
  );
  const by = {
    discount: (a, b) => percentOff(b) - percentOff(a),
    saving: (a, b) => saveAmount(b) - saveAmount(a),
    price: (a, b) => a.price - b.price,
    newlow: (a, b) => (a.verdict === 'NEW LOW' ? 0 : 1) - (b.verdict === 'NEW LOW' ? 0 : 1) || percentOff(b) - percentOff(a),
  };
  return out.sort(by[s.sort] || by.discount);
}

function bindControls() {
  const rerender = () => {
    const grid = app.querySelector('.grid, .empty');
    const count = app.querySelector('#count');
    const shown = applyFilters(deals, state);
    const html = cards(shown);
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    if (grid) grid.replaceWith(tmp.firstElementChild);
    if (count) count.textContent = `Showing ${shown.length} of ${deals.length} deals`;
  };
  app.querySelector('#q').addEventListener('input', (e) => { state.q = e.target.value; rerender(); });
  app.querySelector('#cat').addEventListener('change', (e) => { state.cat = e.target.value; rerender(); });
  app.querySelector('#store').addEventListener('change', (e) => { state.store = e.target.value; rerender(); });
  app.querySelector('#disc').addEventListener('change', (e) => { state.disc = Number(e.target.value); rerender(); });
  app.querySelector('#sort').addEventListener('change', (e) => { state.sort = e.target.value; rerender(); });
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Friday Finder`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    document.title = 'Friday Finder — Real Black Friday Deals, Checked Today';
    app.innerHTML = listPage(applyFilters(deals, state), categories, stores, state, deals.length);
    bindControls();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
