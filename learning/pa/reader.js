/* Exam PA private lecture reader. Public shell only; lecture HTML stays in owner-only Google Drive.
   OAuth pattern and client reused from learning/atpa-modules/reader.js. */
(() => {
"use strict";
const CLIENT_ID = "57818954523-lfovhnonguj7nkq6hh030fs50lrmrouu.apps.googleusercontent.com";
const SCOPE = "https://www.googleapis.com/auth/drive.readonly";
const SESSION_KEY = "hanami-kyoto-google-token-v3";
const $ = id => document.getElementById(id);
let tokenClient = null, sections = [], current = null, blobUrl = null;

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
function renderNav() {
  const nav = $("sections"); nav.textContent = "";
  for (const s of sections) {
    const a = document.createElement("a");
    a.href = "?s=" + encodeURIComponent(s.id);
    a.textContent = s.id + " " + s.zh;
    a.title = s.id + " " + s.title;
    if (current && s.id === current.id) a.setAttribute("aria-current", "page");
    a.addEventListener("click", ev => {
      ev.preventDefault();
      history.pushState(null, "", a.href);
      select(s);
    });
    nav.appendChild(a);
  }
}
async function fetchLecture(section, token) {
  const endpoint = "https://www.googleapis.com/drive/v3/files/" + encodeURIComponent(section.fileId) + "?alt=media";
  let res;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  try {
    res = await fetch(endpoint, {headers: {"Authorization": "Bearer " + token}, cache: "no-store", signal: controller.signal});
  } catch (e) { throw new Error("下載 §" + section.id + " 時網路連線失敗或逾時，請重試。"); }
  finally { clearTimeout(timer); }
  if (res.status === 401) { clearToken(); throw new Error("Google 授權已過期，請重新登入。"); }
  if (res.status === 403 || res.status === 404) throw new Error("目前帳號無法讀取 §" + section.id + "，請切換 Google 帳號。");
  if (!res.ok) throw new Error("讀取 §" + section.id + " 時 Google Drive 回應 HTTP " + res.status);
  return res.text();
}
async function showLecture(token) {
  if (!current) return;
  $("gate").hidden = false; $("lecture").hidden = true; $("retry").hidden = true;
  status("正在載入 §" + current.id + " " + current.title + "…");
  const html = await fetchLecture(current, token);
  if (blobUrl) URL.revokeObjectURL(blobUrl);
  blobUrl = URL.createObjectURL(new Blob([html], {type: "text/html;charset=utf-8"}));
  const frame = $("lecture");
  frame.src = blobUrl;
  frame.hidden = false; $("gate").hidden = true;
  document.title = "PA " + current.id + " " + current.title + "｜Exam PA";
}
function fail(e) {
  $("gate").hidden = false; $("lecture").hidden = true; $("retry").hidden = false;
  status((e && e.message) || "講義載入失敗，請再試一次。");
}
function select(section) {
  current = section; renderNav();
  const saved = loadSaved();
  if (saved) showLecture(saved).catch(fail);
  else status("請使用擁有私人講義存取權的 Google 帳號登入。");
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
        await showLecture(t);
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
$("retry").addEventListener("click", () => { const t = loadSaved(); if (t) showLecture(t).catch(fail); else requestLogin(false); });
window.addEventListener("popstate", () => {
  const id = new URLSearchParams(location.search).get("s");
  const s = sections.find(x => x.id === id) || sections[0];
  if (s) select(s);
});
async function main() {
  try {
    const res = await fetch("./manifest.json?v=20261216-1", {cache: "no-store"});
    if (!res.ok) throw new Error("章節清單載入失敗（HTTP " + res.status + "）。");
    sections = (await res.json()).sections || [];
    if (!sections.length) throw new Error("章節清單是空的。");
    const id = new URLSearchParams(location.search).get("s");
    select(sections.find(x => x.id === id) || sections[0]);
  } catch (e) { fail(e); }
}
main();
})();
