"use strict";

const VERSION = "20261208.1";
const DB_NAME = "soa-fam-samples-private";
const DB_STORE = "samples";
const SUPPORTED_SCHEMA = 1;
const MAX_BYTES = 96 * 1024 * 1024;
const PACK_NAME = "SOA-FAM-Import.json";
const PARTS = {s: ["FAM-S", "Topics 1–6"], l: ["FAM-L", "Topics 7–10"]};

const byId = id => document.getElementById(id);
const view = byId("view");
const settings = byId("settings");
const input = byId("file");
const backup = byId("backup");
const status = byId("status");
const offline = byId("offline-status");
const embeddedCatalog = byId("offline-catalog");
const embeddedPack = byId("offline-pack");
const standalone = Boolean(embeddedCatalog && embeddedPack);
const pathname = standalone ? location.pathname.split("/").pop() : "./";
let catalog;
let db;
let offlineRecords;
let zoomed = false;

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function key(part, number) {
  return part + "/" + number;
}

function href(part, number) {
  const query = new URLSearchParams();
  if (part) query.set("part", part);
  if (number) query.set("q", number);
  return query.size ? pathname + "?" + query : pathname;
}

function link(text, url, className) {
  const anchor = node("a", text, className);
  anchor.href = url;
  return anchor;
}

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(DB_STORE);
    request.onsuccess = () => {
      request.result.onversionchange = () => request.result.close();
      resolve(request.result);
    };
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error("請先關閉其他題庫分頁，再重新整理。"));
  });
}

function read(key) {
  return new Promise((resolve, reject) => {
    const request = db.transaction(DB_STORE).objectStore(DB_STORE).get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function save(pack) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(DB_STORE, "readwrite");
    const store = transaction.objectStore(DB_STORE);
    transaction.oncomplete = resolve;
    transaction.onabort = () => reject(transaction.error || new Error("本機資料寫入中斷。"));
    store.clear();
    store.put({schema: pack.schema, release: pack.release, sources: pack.sources}, "metadata");
    for (const row of pack.records) store.put(row, key(row.part, row.number));
  });
}

function listRecords() {
  return new Promise((resolve, reject) => {
    const request = db.transaction(DB_STORE).objectStore(DB_STORE).getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function validateClips(clips) {
  return Array.isArray(clips) && clips.length > 0 && clips.length < 80 && clips.every(clip =>
    clip && Number.isInteger(clip.page) && clip.page > 0 &&
    Number.isInteger(clip.width) && clip.width > 0 && clip.width <= 5000 &&
    Number.isInteger(clip.height) && clip.height > 0 && clip.height <= 5000 &&
    typeof clip.png === "string" && clip.png.length < 5_000_000 &&
    clip.png.startsWith("iVBORw0KGgo") && /^[A-Za-z0-9+/]+={0,2}$/.test(clip.png));
}

function validatePack(pack) {
  if (pack?.schema !== SUPPORTED_SCHEMA || pack.release !== catalog.release || !Array.isArray(pack.records) ||
      !Array.isArray(pack.sources) || pack.sources.length !== 4) {
    throw new Error("資料包版本與目前目錄不同。");
  }
  const remaining = new Set(Object.keys(PARTS).flatMap(part => catalog.parts[part].map(number => key(part, number))));
  for (const row of pack.records) {
    if (!row || !remaining.delete(key(row.part, row.number)) || !/^[A-E]$/.test(row.answer) ||
        !validateClips(row.question) || !validateClips(row.solution)) {
      throw new Error("資料包的題號、答案或原版圖像有缺損。");
    }
  }
  if (remaining.size) throw new Error("資料包缺少題目。");
}

function contents(clips, part, number, kind) {
  const section = node("div", "", "source-content");
  section.lang = "en";
  let group;
  let page;
  for (const clip of clips) {
    if (page !== clip.page) {
      page = clip.page;
      group = node("div", "", "source-page");
      group.dataset.page = page;
      section.append(group);
    }
    if (typeof clip.text === "string" && clip.text) {
      group.append(node("p", clip.text, "native-text"));
    }
    const wrapper = node("div", "", clip.option ? "source option" : "source");
    if (typeof clip.text === "string" && clip.text) wrapper.classList.add("parallel-source");
    const image = document.createElement("img");
    image.alt = PARTS[part][0] + " Q" + number + " · " + kind + " · PDF p." + page +
      (/^[A-E]$/.test(clip.option) ? " · option " + clip.option : "");
    const width = Math.ceil(clip.width * 1.4 / 3);
    image.setAttribute("width", width);
    image.setAttribute("height", Math.ceil(clip.height * 1.4 / 3));
    image.src = "data:image/png;base64," + clip.png;
    wrapper.append(image);
    group.append(wrapper);
  }
  return section;
}

function title(part, number) {
  const heading = node("h1", number ? "Q" + number : "SOA FAM 官方題庫");
  document.title = number ? PARTS[part][0] + " Q" + number + "｜SOA FAM 官方題庫" : "SOA FAM 官方題庫";
  return heading;
}

function routeHome() {
  view.replaceChildren(title());
  const tiles = node("div", "", "tiles");
  for (const [part, [label, topics]] of Object.entries(PARTS)) {
    const anchor = link("", href(part), "tile");
    anchor.append(node("strong", label + "｜" + topics), node("span", catalog.parts[part].length + " 題", "muted"));
    tiles.append(anchor);
  }
  view.append(tiles);
}

function routeIndex(part) {
  const [label, topics] = PARTS[part];
  view.replaceChildren(node("h1", label + "｜" + topics));
  document.title = label + "｜SOA FAM 官方題庫";
  const chapters = new Map();
  for (const number of catalog.parts[part]) {
    const chapter = part === "l" ? number.split(".")[0] : "";
    if (!chapters.has(chapter)) chapters.set(chapter, []);
    chapters.get(chapter).push(number);
  }
  for (const [chapter, numbers] of chapters) {
    if (chapter) view.append(node("h2", "AMLCR Chapter " + chapter));
    const listing = node("div", "", "question-list");
    for (const number of numbers) listing.append(link(number, href(part, number), "question-link"));
    view.append(listing);
  }
}

function questionPager(part, number) {
  const ids = catalog.parts[part];
  const index = ids.indexOf(number);
  const navigation = node("nav", "", "pager");
  navigation.setAttribute("aria-label", "題目導覽");
  navigation.append(
    index === 0 ? node("span") : link("← 上一題 " + ids[index - 1], href(part, ids[index - 1])),
    link("返回目錄", href(part)),
    index === ids.length - 1 ? node("span") : link("下一題 " + ids[index + 1] + " →", href(part, ids[index + 1])),
  );
  return navigation;
}

function setSourceZoom(section, button) {
  section.classList.toggle("zoomed", zoomed);
  button.setAttribute("aria-pressed", String(zoomed));
  button.textContent = zoomed ? "符合螢幕" : "放大原版";
  for (const source of section.querySelectorAll(".source")) {
    if (zoomed && source.scrollWidth > source.clientWidth) source.tabIndex = 0;
    else source.removeAttribute("tabindex");
  }
}

async function routeQuestion(part, number) {
  const section = node("article");
  section.append(node("p", PARTS[part][0], "part-label"), title(part, number));
  view.replaceChildren(section);
  const row = standalone ? offlineRecords.get(key(part, number)) : db && await read(key(part, number));
  if (!row) {
    section.append(node("p", db ? "請先匯入私人資料包，再開始作答。" : "這個瀏覽器目前無法開啟本機題庫。"));
    if (db) settings.open = true;
    section.append(questionPager(part, number));
    return;
  }
  const tools = node("div", "", "tools");
  const zoom = node("button", "放大原版");
  zoom.type = "button";
  zoom.onclick = () => {
    zoomed = !zoomed;
    setSourceZoom(section, zoom);
  };
  tools.append(zoom);
  section.append(tools);
  const question = contents(row.question, part, number, "Question");
  question.classList.add("question-body");
  section.append(question);

  const disclosure = node("details", "", "panel solution");
  const summary = node("summary", "展開官方解答", "primary");
  const body = node("div", "", "solution-body");
  disclosure.append(summary, body);
  disclosure.addEventListener("toggle", () => {
    summary.textContent = disclosure.open ? "收合官方解答" : "展開官方解答";
    if (disclosure.open && !body.hasChildNodes()) {
      const heading = node("h2", "Official Solution");
      const answer = node("p", "Key: " + row.answer);
      heading.lang = answer.lang = "en";
      body.append(heading, answer, contents(row.solution, part, number, "Official Solution"));
      setSourceZoom(section, zoom);
    } else if (!disclosure.open) {
      body.replaceChildren();
    }
  });
  section.append(disclosure, questionPager(part, number), node("p", "Copyright © Society of Actuaries", "license"));
  setSourceZoom(section, zoom);
}

async function route() {
  const query = new URLSearchParams(location.search);
  const part = query.get("part");
  const number = query.get("q");
  view.setAttribute("aria-busy", "true");
  try {
    if (!part && !number) routeHome();
    else if (!Object.hasOwn(PARTS, part) || (number !== null && !catalog.parts[part].includes(number))) {
      view.replaceChildren(node("h1", "查無此題"), link("返回題庫", href()));
      document.title = "查無此題｜SOA FAM 官方題庫";
    } else if (number === null) routeIndex(part);
    else await routeQuestion(part, number);
  } finally {
    view.setAttribute("aria-busy", "false");
  }
}

input.addEventListener("change", async () => {
  const file = input.files[0];
  if (!file || !db) return;
  input.disabled = backup.disabled = true;
  status.textContent = "正在檢查與匯入題庫…";
  try {
    if (file.size > MAX_BYTES) throw new Error("資料檔超過匯入大小上限。");
    const pack = JSON.parse(await file.text());
    validatePack(pack);
    await save(pack);
    status.textContent = "已匯入 " + pack.records.length + " 題。";
    backup.hidden = false;
    await route();
    navigator.storage?.persist?.().catch(() => {});
  } catch (error) {
    status.textContent = error instanceof SyntaxError ? "無法讀取 JSON 資料包。" :
      (error.name === "QuotaExceededError" ? "瀏覽器本機空間不足。" : error.message);
  } finally {
    input.disabled = backup.disabled = false;
    input.value = "";
  }
});

backup.addEventListener("click", async () => {
  try {
    const rows = await listRecords();
    const metadata = rows.find(row => !row.number);
    const pack = {...metadata, records: rows.filter(row => row.number)};
    validatePack(pack);
    const address = URL.createObjectURL(new Blob([JSON.stringify(pack)], {type: "application/json"}));
    const download = link("", address);
    download.download = PACK_NAME;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(address), 30000);
  } catch {
    status.textContent = "備份無法匯出。請保留原始資料包。";
  }
});

window.addEventListener("pageshow", event => {
  if (event.persisted) {
    const disclosure = view.querySelector(".solution");
    if (disclosure) disclosure.open = false;
    if (db && !disclosure) route().catch(showError);
  }
});

function showError(error) {
  view.replaceChildren(node("h1", "題庫載入失敗"), node("p", error.message), link("返回題庫", href()));
  view.setAttribute("aria-busy", "false");
}

async function init() {
  byId("home").href = href();
  if (standalone) {
    byId("portal").hidden = true;
    settings.hidden = true;
    catalog = JSON.parse(embeddedCatalog.textContent);
    const pack = JSON.parse(embeddedPack.textContent);
    validatePack(pack);
    offlineRecords = new Map(pack.records.map(row => [key(row.part, row.number), row]));
    embeddedPack.remove();
  } else {
    const reply = await fetch("catalog.json?v=" + VERSION);
    if (!reply.ok) throw new Error("題號目錄暫時無法讀取。");
    catalog = await reply.json();
    try {
      db = await openDb();
      const metadata = await read("metadata");
      backup.hidden = !metadata || metadata.release !== catalog.release;
      status.textContent = backup.hidden ? "" : "已載入本機題庫。";
    } catch {
      db = null;
      input.disabled = true;
      status.textContent = "此瀏覽器無法使用本機儲存。可開啟資料包內的離線版。";
    }
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready)
        .then(() => { offline.textContent = "離線介面已就緒。"; })
        .catch(() => { offline.textContent = "離線介面暫時無法儲存。"; });
    }
  }
  await route();
}

init().catch(showError);
