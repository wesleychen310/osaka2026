/* Exam PA GPT-zone private lecture reader (separate from Muse zone). Public shell only; lecture HTML stays in owner-only Google Drive.
   OAuth pattern and client reused from learning/atpa-modules/reader.js. */
(() => {
"use strict";
const CLIENT_ID = "57818954523-lfovhnonguj7nkq6hh030fs50lrmrouu.apps.googleusercontent.com";
const SCOPE = "https://www.googleapis.com/auth/drive.readonly";
const SESSION_KEY = "hanami-kyoto-google-token-v3";
const $ = id => document.getElementById(id);
const FOLDER_ID = "1hTB2eADkvJy4ZkaymWa5_ie6YgKEtKM9";
let tokenClient = null, files = [], current = null, blobUrl = null;

function status(msg) { $("status").textContent = msg; }
function loadSaved() {
  try {
    const o = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
    if (o && o.access_token && Number(o.expires_at) > Date.now() + 90000) return o.access_token;
  } catch (_) {}
  return null;
}
function remember(t) {
  const expiry = Number(t.expires_in) || 3500;
  try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({access_token: t.access_token, expires_at: Date.now() + expiry * 1000})); } catch (_) {}
  return t.access_token;
}
function clearToken() {
  try { sessionStorage.removeItem(SESSION_KEY); } catch (_) {}
  try { window.HanamiAuth && window.HanamiAuth.forget && window.HanamiAuth.forget(); } catch (_) {}
}

function label(name) { return name.replace(/\.html?$/i, ""); }
// Standalone workbooks use opaque origins. Only their bounded study state crosses the frame.
const workbook = name => /^PA-\d+(?:\.\d+)+\.html$/i.test(name);
let revision = 0;
window.addEventListener("message", e => {
  const frame = $("lecture");
  if (!current || !workbook(current.name) || e.source !== frame.contentWindow ||
      e.origin !== "null" || frame.hidden || !e.data || e.data.book !== current.name) return;
  const key = "pa.study.v1." + current.id;
  try {
    if (e.data.action === "read") {
      e.source.postMessage({book:current.name, state:JSON.parse(localStorage.getItem(key)||"{}")}, "*");
    } else if (e.data.action === "save") {
      const raw = JSON.stringify(e.data.state);
      if (raw.length > 180000) throw Error();
      localStorage.setItem(key, raw);
    }
  } catch { e.source.postMessage({book:current.name, storageError:true}, "*"); }
});
function renderNav() {
  const nav = $("sections"); nav.textContent = "";
  for (const f of files) {
    const a = document.createElement("a");
    a.href = "?f=" + encodeURIComponent(f.name);
    a.textContent = workbook(f.name) ? "§ " + label(f.name).slice(3) : label(f.name); a.title = f.name;
    if (current && f.id === current.id) a.setAttribute("aria-current", "page");
    a.addEventListener("click", ev => { ev.preventDefault(); history.pushState(null, "", a.href); select(f); });
    nav.appendChild(a);
  }
}
async function drive(url, token, what) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  let res;
  try { res = await fetch(url, {headers: {"Authorization": "Bearer " + token}, cache: "no-store", signal: controller.signal}); }
  catch (e) { throw new Error(what + "時網路連線失敗或逾時，請重試。"); }
  finally { clearTimeout(timer); }
  if (res.status === 401) { clearToken(); throw new Error("Google 授權已過期，請重新登入。"); }
  if (res.status === 403 || res.status === 404) throw new Error("目前帳號無法讀取 GPT 講義資料夾，請切換 Google 帳號。");
  if (!res.ok) throw new Error(what + "時 Google Drive 回應 HTTP " + res.status);
  return res;
}
async function listFiles(token) {
  const q = "'" + FOLDER_ID + "' in parents and trashed=false and mimeType='text/html'";
  let out = [], pageToken = "";
  do {
    const u = "https://www.googleapis.com/drive/v3/files?q=" + encodeURIComponent(q)
      + "&fields=" + encodeURIComponent("nextPageToken,files(id,name,modifiedTime,size)")
      + "&pageSize=200" + (pageToken ? "&pageToken=" + encodeURIComponent(pageToken) : "");
    const j = await (await drive(u, token, "列出 GPT 講義")).json();
    out = out.concat(j.files || []); pageToken = j.nextPageToken || "";
  } while (pageToken);
  out.sort((a, b) => a.name.localeCompare(b.name, "zh-Hant", {numeric: true, sensitivity: "base"}));
  return out;
}
// A remote frame may report a wider layout viewport than its visible host.
const hostFrame = $("lecture");
function syncWidth() {
  if (current && workbook(current.name) && !hostFrame.hidden && hostFrame.clientWidth)
    hostFrame.contentWindow.postMessage({paWidth:hostFrame.clientWidth}, "*");
}
hostFrame.addEventListener("load", syncWidth);
if (window.ResizeObserver) new ResizeObserver(syncWidth).observe(hostFrame);
else window.addEventListener("resize", syncWidth);
const fitFrame = `<script>
addEventListener("message", function(e) {
  if (e.source === parent && Number.isInteger(e.data?.paWidth) && e.data.paWidth > 0)
    document.body.style.maxWidth = e.data.paWidth + "px";
});
</script>`;
async function showLecture(token) {
  if (!current) return;
  const request = ++revision;
  $("gate").hidden = false; $("lecture").hidden = true; $("retry").hidden = true; $("empty").hidden = true;
  status("正在載入 " + label(current.name) + "…");
  const html = await (await drive("https://www.googleapis.com/drive/v3/files/" + encodeURIComponent(current.id) + "?alt=media", token, "下載講義")).text();
  if (revision !== request) return;
  if (blobUrl) URL.revokeObjectURL(blobUrl);
  blobUrl = URL.createObjectURL(new Blob([workbook(current.name) ? html.replace(/<\/html>\s*$/i, fitFrame + "</html>") : html], {type: "text/html;charset=utf-8"}));
  const frame = $("lecture"); if (workbook(current.name)) frame.setAttribute("sandbox","allow-scripts allow-popups allow-popups-to-escape-sandbox");
  else frame.removeAttribute("sandbox");
  frame.src = blobUrl; frame.hidden = false; $("gate").hidden = true;
  document.title = label(current.name) + "｜Exam PA GPT 版";
}
function fail(e) {
  $("gate").hidden = false; $("lecture").hidden = true; $("retry").hidden = false;
  status((e && e.message) || "講義載入失敗，請再試一次。");
}
function select(f) {
  ++revision;
  current = f; renderNav();
  const saved = loadSaved();
  if (saved) showLecture(saved).catch(fail);
  else { $("lecture").hidden=true; $("gate").hidden=false; status("請重新登入以讀取講義。"); }
}
async function loadFolder(token) {
  $("gate").hidden = false; $("lecture").hidden = true; $("retry").hidden = true; $("empty").hidden = true;
  status("正在列出 GPT 講義…");
  files = await listFiles(token);
  if (!files.length) {
    current = null; renderNav();
    status("尚無 GPT 講義。");
    $("empty").hidden = false;
    return;
  }
  const name = new URLSearchParams(location.search).get("f");
  current = files.find(f => f.name === name) || (current && files.find(f => f.id === current.id)) || files[0];
  renderNav();
  await showLecture(token);
}
function initClient() {
  if (tokenClient || !(window.google && window.google.accounts && window.google.accounts.oauth2)) return !!tokenClient;
  tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: CLIENT_ID, scope: SCOPE,
    callback: async response => {
      if (response && response.error) { status("Google 授權未完成：" + response.error); return; }
      try {
        const t = remember(response);
        try { Promise.resolve(window.HanamiAuth && window.HanamiAuth.remember && window.HanamiAuth.remember(t)).catch(() => {}); } catch (_) {}
        await loadFolder(t);
      } catch (e) { fail(e); }
    }
  });
  return true;
}
function requestLogin(switchAccount) {
  if (!initClient()) { status("Google 登入元件尚未就緒，請稍候重試。"); $("retry").hidden = false; return; }
  status("正在等待 Google 帳號授權…");
  try {
    if (window.HanamiAuth && window.HanamiAuth.request) window.HanamiAuth.request(tokenClient, !!switchAccount);
    else tokenClient.requestAccessToken({prompt: switchAccount ? "select_account" : "consent"});
  } catch (e) { status("無法開啟 Google 授權視窗，請重新整理網頁。"); }
}
$("sign-in").addEventListener("click", () => requestLogin(false));
$("switch-account").addEventListener("click", () => { clearToken(); requestLogin(true); });
$("retry").addEventListener("click", () => { const t = loadSaved(); if (t) loadFolder(t).catch(fail); else requestLogin(false); });
window.addEventListener("popstate", () => {
  const name = new URLSearchParams(location.search).get("f");
  const f = files.find(x => x.name === name) || files[0];
  if (f) select(f);
});
const savedToken = loadSaved();
if (savedToken) loadFolder(savedToken).catch(fail);
else status("請使用擁有私人講義存取權的 Google 帳號登入。");
})();
