import { hotel, flights, lights, days, tasks } from './trip-data.js?v=20261209-return-final';
import { categories, places } from './places.js?v=20261208-nearby66';

const $ = (selector) => document.querySelector(selector);
const escape = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

function maps(query) {
  return 'https://www.google.com/maps/search/?' + new URLSearchParams({ api: '1', query });
}

function gptMenuUrl(name) {
  return 'https://chatgpt.com/?q=' + encodeURIComponent("你是日本餐廳菜單整理員＋繁中翻譯員。請查詢「" + name + "」該分店最新公開菜單，優先官方及近期資料，列出來源與資料日期。以手機友善的兩欄 Markdown 表格完整整理：日文原文品名＋日圓價格｜繁體中文翻譯＋約新台幣（依最新合理匯率四捨五入）。區分午餐、晚餐、季節及聖誕套餐（如適用），註明稅、服務費、座位費與最後點餐時間，確認2026/12/23–12/29的營業資訊及訂位方式；不明資料明確標示，不推測價格。文末推薦熟食招牌、兩人點餐搭配，附官方菜單及用餐環境實拍來源。");
}

function directions(origin, destination, travelmode) {
  return 'https://www.google.com/maps/dir/?' + new URLSearchParams({
    api: '1', origin, destination, travelmode,
  });
}
const hotelQuery = hotel.query + ' ' + hotel.address;

function link(label, url, primary = false) {
  return `<a ${primary ? 'class="primary"' : ''} href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;
}

function badge(label) {
  const confirmed = ['已確認', '已預約'].includes(label);
  return `<span class="badge${confirmed ? ' confirmed' : ''}">${escape(label)}</span>`;
}

const dayButtons = $('#days');
dayButtons.innerHTML = days.map(({ date, weekday }, index) => `
  <button type="button" role="tab" id="date-${index}" data-index="${index}" aria-selected="false" aria-controls="day-detail" tabindex="-1" aria-label="${date}（${weekday}）">
    <strong>${date}</strong><small>${weekday}</small>
  </button>`).join('');
const tabs = [...dayButtons.children];

function showDay(index, focus = false) {
  const day = days[index];
  for (const button of tabs) {
    const selected = Number(button.dataset.index) === index;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  }
  const panel = $('#day-detail');
  panel.setAttribute('aria-labelledby', tabs[index].id);
  panel.innerHTML = `<p class="kicker">${day.date}（${day.weekday}）</p><h3>${escape(day.title)}</h3>
    <p class="muted">文化重點＝歷史、建築與氣質店；鎖定餐廳／餐飲候選＝尚未訂位，依當日營業及候位擇一。</p>
    <ol class="timeline">${day.stops.map((stop) => `<li>
      ${badge(stop.status)}<span class="muted">${escape(stop.time)}</span>
      <p><strong>${escape(stop.title)}</strong>　${escape(stop.note)}</p>
      ${stop.mapLinks?.length ? `<p class="muted"><strong>鰻魚名店候選</strong></p>${stop.mapLinks.map(([name, query]) => `<p><strong>${escape(name)}</strong></p><div class="actions">${link('Google Maps', maps(query))}${link('GPT 菜單介紹', gptMenuUrl(query))}</div>`).join('')}` : ''}
      ${!stop.mapLinks?.length && (stop.query || stop.official || stop.gptMenu || stop.restaurant) ? `<div class="actions">${stop.query ? link('Google Maps', maps(stop.query)) : ''}${(stop.gptMenu || stop.restaurant) ? link('GPT 菜單介紹', gptMenuUrl(stop.query || stop.title)) : ''}${stop.official ? link('官方公告', stop.official) : ''}</div>` : ''}
      ${stop.alternatives?.length ? '<p class="muted"><strong>同餐備案（擇一）</strong></p>' + stop.alternatives.map(([name,query]) => '<div class="actions">'+link(name+' 地圖', maps(query))+link('GPT 菜單介紹',gptMenuUrl(query))+'</div>').join('') : ''}
    </li>`).join('')}</ol>`;
  if (day.date === '12/29') panel.insertAdjacentHTML('afterbegin', '<p class="actions"><a class="primary" href="#accessible-route">12/29｜六本木至東京站電梯路線與 N’EX</a></p>');
  if (focus) tabs[index].focus();
}

dayButtons.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) showDay(Number(button.dataset.index));
});
dayButtons.addEventListener('keydown', (event) => {
  const index = tabs.indexOf(event.target);
  if (index < 0) return;
  let next;
  if (event.key === 'Home') next = 0;
  if (event.key === 'End') next = days.length - 1;
  if (event.key === 'ArrowLeft') next = (index - 1 + days.length) % days.length;
  if (event.key === 'ArrowRight') next = (index + 1) % days.length;
  if (next === undefined) return;
  event.preventDefault();
  showDay(next, true);
});
const tokyoDate = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tokyo', month: '2-digit', day: '2-digit', year: 'numeric' });
const date = Object.fromEntries(tokyoDate.formatToParts(new Date()).map(({ type, value }) => [type, value]));
const today = date.year === '2026' ? days.findIndex((day) => day.date === date.month + '/' + date.day) : -1;
const requestedDay = Number(new URLSearchParams(window.location.search).get('day'));
showDay(Number.isInteger(requestedDay) && requestedDay >= 1 && requestedDay <= days.length ? requestedDay - 1 : Math.max(0, today));

const categoryButtons = $('#categories');
const quickButtons = $('#quick-categories');
const search = $('#search');
const area = $('#area');
const walkLimit = $('#walk-limit');
let category = '';
let quickCategory = '';
const quickGroups = {
  '正餐': ['牛舌', '鰻魚', '牡蠣', '海鮮', '蟹料理', '和食', '定食', '洋食', '燒肉', '鐵板燒', '烏龍麵', '拉麵', '速食'],
  '早餐與咖啡': ['早餐', '咖啡', '甜點', '麵包', '下午茶'],
  '日常採買': ['超市', '便利商店', '藥妝', 'ATM'],
  '美術與文化': ['美術館', '文化', '神社', '建築', '展望台'],
  '逛街與散步': ['購物', '散步', '燈飾', '老舖', '工藝'],
  '交通': ['車站', '機場巴士'],
};
const filterButtons = (values, all) => ['', ...values].map((value) => `
  <button type="button" data-category="${escape(value)}" aria-pressed="${value === ''}">${escape(value || all)}</button>`).join('');
const showCategories = () => {
  categoryButtons.innerHTML = filterButtons(quickGroups[quickCategory] || categories, '全部細分類');
};
quickButtons.innerHTML = filterButtons(Object.keys(quickGroups), '全部');
showCategories();
for (const name of new Set(places.map((place) => place.area))) {
  area.add(new Option(name, name));
}
const normalize = (value) => value.normalize('NFKC').toLocaleLowerCase();
const searchText = places.map((place) => normalize([
  place.name, place.japanese, place.aliases, place.mapQuery, place.area, place.address, place.note, place.order, place.kinds.join(' '),
].join(' ')));

const diningKinds = new Set(['牛舌', '鰻魚', '洋食', '燒肉', '拉麵', '咖啡', '甜點', '牡蠣', '海鮮', '蟹料理', '和食', '定食', '鐵板燒', '烏龍麵', '速食', '早餐', '麵包', '下午茶']);
function placeCard(place) {
  const query = place.mapQuery || place.japanese + ' ' + place.address;
  const travelmode = place.travelmode || (place.walk ? 'walking' : 'transit');
  const walk = place.walk && `自六本木 APA 出發 · 步行約 ${place.walk.minutes} 分`;
  const details = [
    ['地址', place.address],
    ['適合時段', place.visit],
    ['餐點參考價', place.price || (place.order ? '以分店當日菜單為準' : '')],
    ['提醒', place.caution],
  ].filter(([, value]) => value);
  return `<article class="card place">
    <p class="kicker">${escape(place.kinds.join('・'))} · ${escape(place.area)}</p>
    <h3>${escape(place.name)}</h3>
    <p class="jp" lang="ja">${escape(place.japanese)}</p>
    ${walk ? `<p class="walk-text">${escape(walk)}</p>` : ''}
    <p>${escape(place.note)}</p>
    ${place.order ? `<p><strong>推薦</strong> ${escape(place.order)}</p>` : ''}
    ${place.hours ? `<p class="muted">${escape(place.hours)}</p>` : ''}
    <div class="actions">${link('Google Maps', maps(query), true)}${link('Apple 地圖', 'https://maps.apple.com/?q=' + encodeURIComponent(query))}
      ${place.kinds.some(kind => diningKinds.has(kind)) ? link('GPT 菜單介紹', gptMenuUrl(query)) : ''}
      ${link(travelmode === 'walking' ? '飯店出發步行' : '從飯店查路線', directions(hotelQuery, place.routeQuery || query, travelmode))}
      ${place.official ? link('官方網站', place.official) : ''}${place.menu ? link('官方菜單', place.menu) : ''}
      ${place.reference ? link('查證來源', place.reference) : ''}</div>
    <details><summary>地址、時段與提醒</summary>
      <dl>${details.map(([label, value]) => `<dt>${label}</dt><dd>${escape(value)}</dd>`).join('')}</dl>
    </details>
  </article>`;
}

function renderPlaces() {
  const words = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
  const group = quickGroups[quickCategory];
  const results = places.filter((place, index) => (!category || place.kinds.includes(category))
    && (!group || place.kinds.some((kind) => group.includes(kind)))
    && (!area.value || place.area === area.value)
    && (!walkLimit.value || (place.walk?.minutes ?? Infinity) <= Number(walkLimit.value))
    && words.every((word) => searchText[index].includes(word)));
  for (const [container, value] of [[quickButtons, quickCategory], [categoryButtons, category]]) {
    for (const button of container.children) button.setAttribute('aria-pressed', String(value === button.dataset.category));
  }
  $('#results-count').textContent = `顯示 ${results.length}／${places.length} 個地點`;
  $('#catalog').innerHTML = results.length ? results.map(placeCard).join('')
    : '<p class="card">找不到符合條件的地點。可換個關鍵字或清除篩選。</p>';
}

quickButtons.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  quickCategory = button.dataset.category;
  category = '';
  showCategories();
  renderPlaces();
});
categoryButtons.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  category = button.dataset.category;
  renderPlaces();
});
search.addEventListener('input', renderPlaces);
area.addEventListener('change', renderPlaces);
walkLimit.addEventListener('change', renderPlaces);
$('#clear').addEventListener('click', () => {
  quickCategory = '';
  category = '';
  search.value = '';
  area.value = '';
  walkLimit.value = '';
  showCategories();
  renderPlaces();
  search.focus();
});
renderPlaces();

const lightCard = (light) => `<article class="card">
  <p class="kicker">${escape(light.area)} · 最後一天 ${escape(light.through)}</p>
  <h3>${escape(light.name)}</h3><p class="jp" lang="ja">${escape(light.japanese)}</p>
  <p><strong>${escape(light.dates)} · ${escape(light.hours)}</strong></p>
  <p>${escape(light.note)}</p>
  <p class="muted"><strong>交通</strong> ${escape(light.access)}</p>
  <div class="actions">${link('Google Maps', maps(light.query), true)}${link('官方公告', light.official)}</div>
</article>`;
const lightFilters = $('#light-filters');
const lightChoices = {
  '12/25 最後一天': (event) => event.lastDate === '2026-12-25',
  '12/26 還能看': (event) => event.firstDate <= '2026-12-26' && event.lastDate >= '2026-12-26',
  '12/28 還能看': (event) => event.firstDate <= '2026-12-28' && event.lastDate >= '2026-12-28',
};
function showLights(choice) {
  const matches = choice ? lights.filter(lightChoices[choice]) : lights;
  $('#light-cards').innerHTML = matches.map(lightCard).join('');
  for (const button of lightFilters.children) button.setAttribute('aria-pressed', String(choice === button.dataset.category));
}
lightFilters.innerHTML = filterButtons(Object.keys(lightChoices), '全部');
lightFilters.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) showLights(button.dataset.category);
});
showLights('');

$('#stay-cards').innerHTML = flights.map((flight) => `<article class="card">
  <p class="kicker">${flight.date} · 當地時間</p><h3>台灣虎航 ${flight.code}</h3>
  <p>${escape(flight.route)}</p>
  <p class="muted">${escape(flight.checkIn)}</p>
  <div class="actions">${link('成田 T2 地圖', maps(flight.airport), true)}${link('桃園 T1 地圖', maps('Taiwan Taoyuan International Airport Terminal 1'))}</div>
</article>`).join('');

const storageKey = 'tokyo2026.checklist.v2';
let saved = new Map();
try {
  const data = JSON.parse(localStorage.getItem(storageKey));
  if (data && typeof data === 'object') saved = new Map(Object.entries(data));
} catch {
  // The source statuses remain available with storage disabled.
}

// Apply verified status changes once, preserving all other manual checks.
try {
  const migration = 'tokyo2026.checklist.verified-20261202';
  if (!localStorage.getItem(migration)) {
    saved.set('apa-reply', true);
    saved.set('robata-dinner', false);
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(saved)));
    localStorage.setItem(migration, '1');
  }
} catch {
  saved.set('apa-reply', true);
  saved.set('robata-dinner', false);
}
const taskList = $('#tasks');
taskList.innerHTML = tasks.map(([id, title, status, note, url]) => `
  <label class="task">
    <input type="checkbox" data-task="${id}" ${(saved.get(id) ?? ['已確認', '已預約'].includes(status)) ? 'checked' : ''}>
    <span><strong>${escape(title)}</strong><small>${badge(status)}${escape(note)}
    ${url ? link('官方入口', url) : ''}</small></span>
  </label>`).join('');

function showProgress() {
  $('#task-progress').textContent = `已勾選 ${taskList.querySelectorAll('input:checked').length}／${tasks.length}`;
}

taskList.addEventListener('change', ({ target }) => {
  saved.set(target.dataset.task, target.checked);
  try {
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(saved)));
  } catch {
    $('#prepare .section-note').textContent = '目前瀏覽器無法保存勾選，重新整理後將還原。';
  }
  showProgress();
});
showProgress();
