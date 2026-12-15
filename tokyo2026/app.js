import { hotel, flights, lights, days } from './trip-data.js?v=261215-journal1';
import { categories, places } from './places.js?v=261215-journal1';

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
  const isMap = String(url).includes('google.com/maps');
  const cls = isMap ? 'maps-button' : primary ? 'primary' : '';
  return `<a ${cls ? `class="${cls}"` : ''} href="${escape(url)}" target="_blank" rel="noopener noreferrer">${isMap ? icon('map') : ''}${escape(label)}</a>`;
}
const mapButton = (label, query) => link(label, maps(query), true);


const labels = ['六本木','澀谷','丸之內','橫濱','新美術館','新宿','返台'];
const notes = [
  ['領取音樂會紙票','入住後到 FamilyMart 領兩張《第九》紙票。若到得晚，先去櫸坂看燈，回程再領。','機場到飯店','#airport-transit'],
  ['12:00 蟹道樂・澀谷公園通店','已訂兩位禁菸桌席，建議 11:45 到 HUMAX 大樓 9 樓。午餐後往代官山，17:00 逛惠比壽聖誕市集。','訂位詳情與地圖','#crab-shibuya'],
  ['聖誕節最後一晚','KITTE、行幸通點燈今天結束。若要取消 12/27 晚餐，免費期限為今天 18:00 前。','查看餐廳','#food'],
  ['出門帶兩張紙票','13:20 入場，14:00 開演。港未來站走 6 號出口連通道，建議 13:00 到音樂廳。','會場交通','https://yokohama-minatomiraihall.jp/access/'],
  ['18:00 法式晚餐','17:20 離開檜町公園，回國立新美術館 3F。Menu Vertical 兩人合計 ¥14,080，現場付款。','晚餐詳情','#food'],
  ['新宿蘋果糖','午餐先考慮 Café La Bohème 新宿御苑店，尚未訂位。午後到新宿三丁目買蘋果糖，晚餐自由安排。','餐廳與備案','#food'],
  ['16:00 結束採買','16:15–16:20 先到新丸之內大樓 B1。預約 16:30 取件，17:03 東京站發車，17:54 抵達成田 T2。','寄物與電梯路線','#accessible-route']
];
const paths = {
  map:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  train:'<rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 11h14M9 15h.4M15 15h.4M9 18l-3 4m9-4 3 4M12 3v8"/>',
  plane:'<path d="m3 10 7 2 8-8q5-2 3 3l-7 7 1 7-2 1-3-6-5 3-1 2-1-3-2-2 3-1 3-3-6-1Z"/>',
  bag:'<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V3h6v4M9 10v7m6-7v7M7 20v2m10-2v2"/>',
  book:'<path d="M4 18V5q0-2 3-2h13v18H7q-3 0-3-2t3-2h13M9 7h7M9 11h4"/>',
  arrow:'<path d="m9 5 7 7-7 7"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
  star:'<path d="M12 1Q13 11 22 12Q13 13 12 23Q11 13 2 12Q11 11 12 1Z" fill="currentColor"/>'
};
const icon = name => `<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6">${paths[name]}</svg>`;
const dayButtons = $('#days');
dayButtons.innerHTML = days.map(({ date, weekday }, i) => `
  <button type="button" role="tab" id="date-${i}" data-index="${i}" aria-selected="false" aria-controls="day-detail" tabindex="-1" aria-label="${date}（${weekday}）${labels[i]}">
    <small>週${weekday}</small><strong>${date.slice(3)}</strong><span>${labels[i]}</span>
  </button>`).join('');
const tabs = [...dayButtons.children];
const overview = $('#overview');
const week = $('#week');
function toggleWeek(on) {
  overview.innerHTML = icon('list') + (on ? '收起總覽' : '七天總覽');
  overview.setAttribute('aria-expanded',String(on));
  week.hidden = !on;
}
toggleWeek(false);
overview.onclick = () => toggleWeek(week.hidden);
week.innerHTML = days.map((d,i) => `<button type="button" data-index="${i}"><span>${d.date}（${d.weekday}）</span><b>${escape(d.title)}</b>${icon('arrow')}</button>`).join('');
const links = [['map','回飯店','https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(hotelQuery)],['plane','航班與住宿','#stay'],['train','回程電梯路線','#accessible-route'],['bag','退稅懶人包','#taxrefund'],['book','行前清單','#prepare']];
const quickLinks = links.map(([key,name,url])=>`<a href="${escape(url)}" ${url.startsWith('http')?'target="_blank" rel="noopener noreferrer"':''}>${icon(key)}${name}${icon('arrow')}</a>`).join('');

const APA='アパホテル〈六本木駅前〉 東京都港区六本木6-7-8', EXIT4A='メトロシティ六本木 東京都港区六本木7-14-11', NRT='成田空港 第2ターミナル', TPE='桃園國際機場 第一航廈';
const mapSets = {
 '全鋒送機':[['桃園 T1',TPE]], '全鋒接機':[['桃園 T1',TPE]],
 '台灣虎航 IT200':[['桃園 T1',TPE],['成田 T2',NRT]],
 'TYO-NRT 巴士 → 東京站':[['成田 T2 巴士站','成田空港 第2ターミナル バスのりば'],['東京站','東京駅'],['備案・Grand Hyatt','グランド ハイアット 東京']],
 '東京站 → 霞關 → 六本木':[['東京 Metro 東京站','東京メトロ 東京駅'],['霞關站','霞ケ関駅'],['六本木 4a',EXIT4A],['APA 飯店',APA]],
 '六本木 → 中目黑 → 澀谷':[['六本木站','六本木駅'],['中目黑站','中目黒駅'],['澀谷・八公口','渋谷駅 ハチ公口']],
 '澀谷十字路口・公園通':[['澀谷十字路口','渋谷スクランブル交差点'],['公園通','渋谷公園通り 宇田川町']],
 '澀谷 → 代官山':[['澀谷站','渋谷駅'],['代官山站','代官山駅']],
 '代官山 → 惠比壽花園廣場':[['代官山站','代官山駅'],['JR 惠比壽東口','JR恵比寿駅 東口'],['惠比壽花園廣場','恵比寿ガーデンプレイス']],
 '惠比壽 → 銀座':[['惠比壽站','東京メトロ 恵比寿駅'],['銀座站','銀座駅']],
 '銀座晚餐・現場機動':[['候選・銀座 楸','銀座 楸 ひさぎ'],['候選・牛舌利助','牛たん 利助 銀座']],
 '日本橋三越本店・三井本館':[['日本橋三越本店','日本橋三越本店'],['三井本館','三井本館 日本橋']],
 'KITTE／丸之內午餐・現場機動':[['KITTE 丸之內','KITTE 丸の内'],['候選・駒形前川','駒形前川 丸の内店'],['候選・萬作','宮崎料理 万作 KITTE 丸の内']],
 '丸の内ブリックスクエア・三菱一号館':[['Brick Square','丸の内ブリックスクエア'],['三菱一号館','三菱一号館 丸の内']],
 'ROSETTE｜明治生命館':[['ROSETTE・明治生命館','ROSETTE 明治生命館 丸の内']],
 '二重橋廣場':[['二重橋 Square','二重橋スクエア 丸の内'],['二重橋前站','二重橋前駅']],
 '六本木 → 中目黑 → 港未來':[['六本木站','六本木駅'],['中目黑站','中目黒駅'],['港未來站','みなとみらい駅 横浜']],
 '港未來海濱散步':[['臨港公園','臨港パーク 横浜'],['少走・皇后廣場','クイーンズスクエア横浜']],
 '港未來 → 中目黑 → 六本木':[['港未來站','みなとみらい駅 横浜'],['中目黑站','中目黒駅'],['六本木站','六本木駅'],['候選・表參道 Hills','表参道ヒルズ 神宮前 東京']],
 '檜町公園・東京ミッドタウン':[['檜町公園','檜町公園'],['東京中城','東京ミッドタウン 六本木']],
 'Brasserie Paul Bocuse Le Musée':[['Bocuse・國立新美術館 3F','ブラッスリー ポール・ボキューズ ミュゼ 東京都港区六本木7-22-2 国立新美術館 3F']],
 '毘沙門天 善國寺・赤城神社':[['善國寺','毘沙門天 善国寺 神楽坂'],['赤城神社','赤城神社 神楽坂']],
 'Café La Bohème 新宿御苑店':[['Café La Bohème','Café La Bohème 新宿御苑店']],
 '晚餐自由安排':[],
 '六本木 → 霞關 → 東京站':[['六本木 4a',EXIT4A],['霞關站','霞ケ関駅'],['東京 Metro 東京站','東京メトロ 東京駅']],
 'ecbo cloak 寄放行李':[['新丸之內大樓 B1','新丸ビル 東京都千代田区丸の内1-5-1']],
 '取回兩個行李箱':[['新丸之內大樓 B1','新丸ビル 東京都千代田区丸の内1-5-1']],
 '新丸之內大樓・丸之內大樓':[['新丸ビル','新丸の内ビルディング'],['丸ビル','丸の内ビルディング']],
 '丸之內仲通・丸之內 Brick Square':[['丸之內仲通','丸の内仲通り 東京'],['Brick Square','丸の内ブリックスクエア'],['侯布雄精品店','ラ ブティック ドゥ ジョエル・ロブション 丸の内ブリックスクエア店']],
 'N’EX 成田特快 43 號':[['JR 東京站地下中央口','JR 東京駅 丸の内地下中央口'],['空港第2ビル站','空港第2ビル駅'],['成田 T2',NRT]],
 '台灣虎航 IT203':[['成田 T2',NRT],['桃園 T1',TPE]],
};
function row(stop) {
  const {time, title, note, status, query, official, restaurant, alternatives} = stop;
  const isFixed = status === '已確認';
  const type = ['取回兩個行李箱','成田機場報到及退稅'].includes(title) ? 'fixed deadline' : isFixed ? 'fixed' : status.startsWith('待') ? 'pending' : '';
  const label = ({'文化重點':'景點','候選':'彈性','鎖定餐廳':'用餐候選','餐飲候選':'用餐候選','待確認':'待核對'})[status] || status;
  const placeMaps = mapSets[title] ?? (query ? [['Google Maps', query]] : []);
  const actions = [
    ...placeMaps.map(([name,q]) => mapButton(name,q)),
    restaurant ? link('GPT 菜單',gptMenuUrl(query||title)) : '',
    official ? link('官方資訊 ↗',official) : ''
  ].join('');
  return `<li class="${type}"><div class="point">${icon(isFixed?'star':'clock')}</div><div class="body">
    <div class="when"><time>${escape(time)}</time><span>${escape(label)}</span></div>
    <h4>${placeMaps.length===1 ? `<a class="place-title" href="${escape(maps(placeMaps[0][1]))}" target="_blank" rel="noopener noreferrer">${escape(title)}</a>` : escape(title)}</h4><p>${escape(note)}</p>
    ${actions?`<div class="actions">${actions}</div>`:''}
    ${alternatives?.length?`<details><summary>其他餐廳（${alternatives.length}）</summary>${alternatives.map(([name,q])=>`<div class="actions">${mapButton(name,q)} ${link('GPT 菜單',gptMenuUrl(q))}</div>`).join('')}</details>`:''}
  </div></li>`;
}

const chapterImages=[
 ['https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Tokyo_Tower%2C_Minato_City.jpg/960px-Tokyo_Tower%2C_Minato_City.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20251230092608','夜色中的東京鐵塔與港區高樓','東京タワー・港区','六本木 — 東京タワー'],
 ['https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Shibuya_Crossing._Tokyo._%2843460991501%29.jpg/960px-Shibuya_Crossing._Tokyo._%2843460991501%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20240421220532','澀谷站八公口前的十字路口','渋谷スクランブル交差点','渋谷 — 代官山 — 恵比寿 — 銀座'],
 ['https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Tokyo_Station_City_%28234809375%29.jpeg/960px-Tokyo_Station_City_%28234809375%29.jpeg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20260423051852','KITTE 一帶的東京夜景','丸の内・KITTE','日本橋 — 丸の内 — 二重橋'],
 ['https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/FujiXeroxBuilding.jpg/960px-FujiXeroxBuilding.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20190125120212','橫濱港未來的建築','みなとみらい・横浜','横浜みなとみらい'],
 ['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/National_Art_Center%2C_Tokyo_-_DSC06720.JPG/960px-National_Art_Center%2C_Tokyo_-_DSC06720.JPG?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20150221211535','國立新美術館室內','国立新美術館・六本木','国立新美術館 — 乃木坂'],
 ['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Evening_view_-_Kagurazaka%2C_Tokyo_-_DSC04515.jpg/960px-Evening_view_-_Kagurazaka%2C_Tokyo_-_DSC04515.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20160831200638','神樂坂傍晚街景','神楽坂','神楽坂 — 新宿'],
 ['https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Tokyo_Station_Marunouchi_Building_Night_view1_201912.jpg/960px-Tokyo_Station_Marunouchi_Building_Night_view1_201912.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20200330154631','東京站丸之內站舍夜景','東京駅・丸の内','丸の内 — 二重橋 — 成田'],
];
let activeIndex = -1;
function showDay(index, focus=false) {
  activeIndex = index;
  const day = days[index];
  tabs.forEach((button,i)=>{
    button.setAttribute('aria-selected', String(i===index));
    button.tabIndex = i===index ? 0 : -1;
  });
  const panel = $('#day-detail');
  panel.setAttribute('aria-labelledby',tabs[index].id);
  const [tip,desc,title,url]=notes[index];
  const [img,alt,caption,routeJp]=chapterImages[index];
  panel.innerHTML = `<div class="chapter"><figure><img src="${escape(img)}" alt="${escape(alt)}" loading="${index?'lazy':'eager'}"><figcaption>${escape(caption)}</figcaption></figure>
    <div class="chapter-copy"><span class="day-no">DAY 0${index+1} · ${escape(day.date)}（${escape(day.weekday)}）</span><div class="big-date">${escape(day.date.slice(3))}</div><h3>${escape(day.title)}</h3><p class="route-jp" lang="ja">${escape(routeJp)}</p><p>${escape(desc)}</p></div></div>
    <div class="day-body"><div class="schedule"><ol class="timeline">${day.stops.map(row).join('')}</ol>
      <div class="pager">${index?`<button data-index="${index-1}">← ${days[index-1].date} ${labels[index-1]}</button>`:''}
      ${index<6?`<button data-index="${index+1}">${days[index+1].date} ${labels[index+1]} →</button>`:'<a href="#trip">回到日期 ↑</a>'}</div></div>
    <aside>
      <div class="memo"><div class="memo-label">${icon('star')} 今日提醒</div><h4>${tip}</h4><p>${desc}</p><a href="${url}" ${url.startsWith('http')?'target="_blank" rel="noopener noreferrer"':''}>${title} ${icon('arrow')}</a></div>
      <div class="quick"><h4>旅途捷徑</h4>${quickLinks}</div>
    </aside></div>`;
  if(focus) tabs[index].focus({preventScroll:true});
}
function pick(index,focus=false,scroll=false) {
  const url = new URL(location.href);
  url.searchParams.set('day',String(index+1));
  url.hash='trip';
  history.replaceState(null,'',url);
  toggleWeek(false);
  showDay(index,focus);
  if(scroll || dayButtons.getBoundingClientRect().top<60) dayButtons.scrollIntoView({block:'start'});
}
$('#trip').addEventListener('click',e=>{
  const target = e.target.closest('button[data-index]');
  if(target)pick(Number(target.dataset.index),true,!dayButtons.contains(target));
});
dayButtons.addEventListener('keydown',e=>{
  const i = tabs.indexOf(e.target);
  const n = {Home:0,End:6,ArrowLeft:(i+6)%7,ArrowRight:(i+1)%7}[e.key];
  if(Number.isInteger(n)){e.preventDefault(); pick(n,true);}
});
const tokyoDate = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tokyo', month: '2-digit', day: '2-digit', year: 'numeric' });
const date = Object.fromEntries(tokyoDate.formatToParts(new Date()).map(({ type, value }) => [type, value]));
const today = date.year === '2026' ? days.findIndex((day) => day.date === date.month + '/' + date.day) : -1;
const menu = $('#menu');
document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))menu.open=false;});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && menu.open){menu.open=false;menu.querySelector('summary').focus();}});
const pages = [...document.querySelectorAll('main > section')];
function route() {
  const id = location.hash.slice(1);
  const target = document.getElementById(id);
  const page = target?.closest('main > section')||$('#trip');
  const requested = Number(new URLSearchParams(location.search).get('day'));
  const index = Number.isInteger(requested)&&requested>=1&&requested<=7 ? requested-1 : Math.max(0,today);
  if(activeIndex!==index)showDay(index);
  pages.forEach(el=>el.hidden=el!==page);
  document.body.classList.toggle('guide',page.id!=='trip');
  document.querySelectorAll('.mainnav a:not(.brand)').forEach(a=>{
    if(a.hash==='#'+page.id) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  requestAnimationFrame(()=>{
    if(target && page.contains(target) && page!==target)target.scrollIntoView({block:'start'});
    else window.scrollTo(0,0);
  });
}
window.addEventListener('hashchange',route);
window.addEventListener('popstate',route);
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(a && a.hash===location.hash){e.preventDefault();route();}
});
route();
const tasks=[
  ['cover','確認旅平險、海外醫療及不便險涵蓋至 12/30 返家'],
  ['vjw','兩人已完成 VJW 原申報，再核對六本木 APA 住宿地址'],
  ['sim','兩張 eSIM 已購，分配手機並確認安裝與起算時間'],
  ['case','量兩個 29 吋行李箱，含輪子及把手，核對巴士限制與託運重量'],
  ['driver','全鋒來回接送已預約，核對派車簡訊與上車地點'],
  ['bus','12/23 抵達後購買巴士票，依行李尺寸與班次決定路線'],
  ['ticket','12/23 到日本 FamilyMart 領兩張《第九》紙票']
];
$('#tasks').innerHTML=tasks.map(([key,label])=>`<label class="task"><input type="checkbox" value="${key}"><span>${label}</span></label>`).join('');
for(const box of document.querySelectorAll('.task input')){
  const key = 'tokyo26:'+box.value;
  try {box.checked = localStorage.getItem(key)==='1';}catch{}
  box.onchange=()=>{try{localStorage.setItem(key,box.checked?'1':'0');}catch{$('#prepare .section-note').textContent='目前無法儲存勾選，下次開啟將重設。';}};
}

$('#place-total').textContent = places.length + ' 處';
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
  '交通': ['車站'],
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
    <h3><a class="place-title" href="${escape(maps(query))}" target="_blank" rel="noopener noreferrer">${escape(place.name)}</a></h3>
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
  <h3><a class="place-title" href="${escape(maps(light.query))}" target="_blank" rel="noopener noreferrer">${escape(light.name)}</a></h3><p class="jp" lang="ja">${escape(light.japanese)}</p>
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
  <div class="actions">${link('成田 T2 地圖', maps('成田空港 第2ターミナル'), true)}${link('桃園 T1 地圖', maps('桃園國際機場 第一航廈'))}</div>
</article>`).join('');


// 靜態卡片：外部連結新分頁、Maps 統一為主要按鈕、補齊路線地點
const queryFixes={
 'Brasserie Paul Bocuse Le Musee Tokyo':'ブラッスリー ポール・ボキューズ ミュゼ 東京都港区六本木7-22-2 国立新美術館 3F',
 'APA Hotel Roppongi Ekimae':APA,
 'Century Court Marunouchi Rosette':'ROSETTE 明治生命館 丸の内',
 'Jojoen Roppongi Honten':'叙々苑 六本木本店 東京都港区六本木7-14-4 レム六本木ビル2F',
 'Iseju Tokyo':'伊勢重 日本橋小伝馬町',
 'Balcony by 6th Azabudai Hills':'Balcony by 6th 麻布台ヒルズ',
};
function enhanceLinks(root=document){
  root.querySelectorAll('a[href^="http"]').forEach(a=>{
    a.target='_blank'; a.rel='noopener noreferrer';
    if(a.href.includes('google.com/maps')){
      try{const u=new URL(a.href); for(const k of ['query','origin','destination']){const v=u.searchParams.get(k); if(queryFixes[v])u.searchParams.set(k,queryFixes[v]);} a.href=u.href;}catch{}
      if(a.closest('.actions'))a.classList.add('maps-button');
    }
  });
}
function addMaps(el,pairs,prepend=false){
  if(!el)return; let box=el.querySelector(':scope > .actions')||el.querySelector('.actions');
  if(!box){box=document.createElement('div');box.className='actions';el.append(box);}
  const html=pairs.map(([n,q])=>mapButton(n,q)).join('');
  box.insertAdjacentHTML(prepend?'afterbegin':'beforeend',html);
}
addMaps($('#hotel'),[['六本木 4a 電梯',EXIT4A]]);
addMaps($('#airport-transit'),[['東京站','東京駅'],['霞關站','霞ケ関駅'],['六本木 4a',EXIT4A],['APA 飯店',APA]]);
const routeCards=[...document.querySelectorAll('#accessible-route > .card')];
addMaps(routeCards[1],[['六本木站','六本木駅'],['霞關站','霞ケ関駅'],['東京 Metro 東京站','東京メトロ 東京駅']],true);
addMaps(routeCards[2],[['東京 Metro 東京站','東京メトロ 東京駅']],true);
addMaps(routeCards[3],[['空港第2ビル站','空港第2ビル駅']]);
addMaps(routeCards[4],[['成田 T2',NRT],['桃園 T1',TPE]],true);
addMaps($('#taxrefund-airport'),[['成田 T2',NRT]],true);
addMaps($('#taxrefund-arrival'),[['成田 T2',NRT]]);
// 已訂餐飲以所在地章節照片定調（非店內照）
const foodCards=[...document.querySelectorAll('#food .card')];
[[foodCards[0],1,'澀谷・所在地'],[foodCards[1],4,'國立新美術館・所在地']].forEach(([card,i,cap])=>{
  if(card)card.insertAdjacentHTML('afterbegin',`<figure class="card-photo"><img src="${escape(chapterImages[i][0])}" alt="${escape(chapterImages[i][1])}" loading="lazy"><figcaption>${cap}</figcaption></figure>`);
});
// 單一地點卡片標題可按
document.querySelectorAll('#food .card, #shopping .card, #hotel').forEach(card=>{
  const h=card.querySelector('h3'), m=card.querySelector('.actions a[href*="google.com/maps/search"]');
  if(h&&m&&!h.querySelector('a'))h.innerHTML=`<a class="place-title" href="${escape(m.href)}" target="_blank" rel="noopener noreferrer">${h.innerHTML}</a>`;
});
enhanceLinks();
