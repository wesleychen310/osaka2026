"use strict";

const VERSION = "soa-fam-samples-shell-20261208.1";
const HERE = new URL("./", self.location.href);
const HOME = new URL("./", HERE).href;
const ASSETS = ["./", "./reader.css?v=20261208.1", "./reader.js?v=20261208.1", "./catalog.json?v=20261208.1"]
  .map(path => new URL(path, HERE).href);

self.addEventListener("install", event => {
  event.waitUntil(caches.open(VERSION)
    .then(cache => cache.addAll(ASSETS.map(url => new Request(url, {cache: "reload"}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith("soa-fam-samples-shell-") && key !== VERSION)
    .map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== HERE.origin) return;
  if (event.request.mode === "navigate" && url.pathname === HERE.pathname) {
    event.respondWith(caches.match(HOME).then(response => response || fetch(event.request)));
  } else if (ASSETS.includes(url.href)) {
    event.respondWith(caches.match(url.href).then(response => response || fetch(event.request)));
  }
});
