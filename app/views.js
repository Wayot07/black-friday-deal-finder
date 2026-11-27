// HTML for the deal finder pages, built from the deal data.
// Every value is escaped before it goes into the page.

import { CHECKED_LABEL } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
export const saveAmount = (d) => d.was - d.price;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

const VERDICT_CLASS = { 'NEW LOW': 'newlow', STRONG: 'strong', MODEST: 'modest', ROUTINE: 'routine', 'CHECK WAS': 'checkwas' };

export function verdictBadge(d) {
  return `<span class="verdict ${VERDICT_CLASS[d.verdict] || ''}">${escape(d.verdict)}</span>`;
}

export function dealCard(d) {
  return `<article class="card">
  <div class="card-top"><span class="cat">${escape(d.category)}</span>${verdictBadge(d)}</div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="price">${usd(d.price)} <s>${usd(d.was)}</s> <b class="off">${percentOff(d)}% off</b></p>
  <p class="save">You save ${usd(saveAmount(d))}</p>
  <p class="note">${escape(d.note)}</p>
  <p class="meta">Checked ${day(d.checked)} · ${escape(d.source)}</p>
  <p class="cta"><a href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function cards(deals) {
  if (deals.length === 0) return '<p class="empty">No deal matches those filters. Clear the search or widen the filters.</p>';
  return `<div class="grid">${deals.map(dealCard).join('')}</div>`;
}

export function filtersBar(categories, stores, state) {
  const opt = (list, current, allLabel) =>
    `<option value="">${allLabel}</option>` +
    list.map((v) => `<option value="${escape(v)}"${v === current ? ' selected' : ''}>${escape(v)}</option>`).join('');
  return `<section class="filters" aria-label="Search and filters">
  <input id="q" type="search" placeholder="Search deals — try “AirPods”, “TV”, “Dyson”…" value="${escape(state.q)}" aria-label="Search deals">
  <select id="cat" aria-label="Filter by category">${opt(categories, state.cat, 'All categories')}</select>
  <select id="store" aria-label="Filter by store">${opt(stores, state.store, 'All stores')}</select>
  <select id="disc" aria-label="Filter by discount">
    <option value="0"${state.disc === 0 ? ' selected' : ''}>Any discount</option>
    <option value="25"${state.disc === 25 ? ' selected' : ''}>25% off or more</option>
    <option value="40"${state.disc === 40 ? ' selected' : ''}>40% off or more</option>
    <option value="50"${state.disc === 50 ? ' selected' : ''}>50% off or more</option>
  </select>
  <select id="sort" aria-label="Sort deals">
    <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Biggest % off first</option>
    <option value="saving"${state.sort === 'saving' ? ' selected' : ''}>Biggest saving first</option>
    <option value="price"${state.sort === 'price' ? ' selected' : ''}>Lowest price first</option>
    <option value="newlow"${state.sort === 'newlow' ? ' selected' : ''}>New lows first</option>
  </select>
</section>`;
}

export function listPage(deals, categories, stores, state, total) {
  const best = deals.slice().sort((a, b) => percentOff(b) - percentOff(a)).slice(0, 3);
  const bestLine = best.map((d) => `${escape(d.title)} — ${percentOff(d)}% off at ${escape(d.store)}`).join(' · ');
  return `<h1>Friday Finder</h1>
<p class="tagline">Real Black Friday &amp; Cyber Monday deals, checked by hand on ${escape(CHECKED_LABEL)}. No inflated was-prices taken on trust — every deal carries its verdict.</p>
<p class="best"><strong>Best right now:</strong> ${bestLine}</p>
${filtersBar(categories, stores, state)}
<p class="count" id="count">Showing ${deals.length} of ${total} deals</p>
${cards(deals)}
<p class="how">How to read a deal: <b>NEW LOW</b> is the cheapest the source has ever tracked. <b>STRONG</b> is a deep cut on a real list price. <b>MODEST</b> is a small cut — buy for the product, not the saving. <b>ROUTINE</b> is a price that comes back in most sales. <b>CHECK WAS</b> means the list price looks inflated, so the saving overstates the bargain.</p>`;
}

export function dealPage(d) {
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="cat">${escape(d.category)}</span>${verdictBadge(d)}</div>
  <h1>${escape(d.title)}</h1>
  <p class="price big">${usd(d.price)} <s>${usd(d.was)}</s> <b class="off">${percentOff(d)}% off</b></p>
  <p class="save">You save ${usd(saveAmount(d))} — ${percentOff(d)}% off the usual price.</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Verdict</dt><dd><b>${escape(d.verdict)}</b> — ${escape(d.note)}</dd>
    <dt>Checked</dt><dd>${day(d.checked)}</dd>
    <dt>Price read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="cta"><a href="${escape(d.url)}" target="_blank" rel="noopener">View it at ${escape(d.store)} ↗</a></p>
  <p class="warn">Prices move all day on Black Friday — check the price at the store before you pay. The link opens the store's search for this exact product.</p>
</article>`;
}

export function missingPage() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
