// ==UserScript==
// @name         学习通课件抓取（包包版）
// @namespace    https://zdky2028.github.io/
// @version      5.4.5
// @description  学习通课件页一键导出：递归穿透多层 iframe 直取整节原图、打包 ZIP；也支持翻页采集、诊断、可打印 HTML、导出文字
// @author       baobao
// 试跑期关闭自动更新，避免被静默升级到未审版本；稳定后再解开
// // @updateURL    https://cdn.jsdelivr.net/gh/zdky2028/math-pane1@main/chaoxing.user.js
// // @downloadURL  https://cdn.jsdelivr.net/gh/zdky2028/math-pane1@main/chaoxing.user.js
// @match        https://*.chaoxing.com/*
// @match        https://*.chaoxing.cn/*
// @match        https://*.edu.cn/*
// @require      https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js
// @require      https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js
// @grant        GM_xmlhttpRequest
// @connect      *
// 说明：本脚本会向任意域发请求（课件图 CDN 域名可能变化，无法预先写死），
// 仅用于抓取当前登录的学习通课程图，不向任何其他地址上传内容。自用脚本，分享前请注意这一点。
// @run-at       document-start
// ==/UserScript==

(function () {
  'use strict';

  /* ============================================================
     架构说明
     ------------------------------------------------------------
     三层，层间用 Promise 链串起来，任何一层出错只影响当前这一节：

       探测层  deepImages / findSlideImg / imgSig / waitImgChange
               从三层嵌套 iframe 里找出"这一节"的页图 URL，
               并判断图到底换没换 —— 切节成功 ≠ 内容变了，这是 v5 的病根

       处理层  upgradeUrl / imgToJpeg
               thumb 升原图（探测到的 blob 直接复用，不重复下载）、转 JPEG

       输出层  buildPdfFromFiles
               逐页 addPage，用每页自身尺寸，不统一缩放

     节与节：batchStep 链式递归，状态存 localStorage 的 BATCH_KEY
     并发：  owner=tabId，超 180 秒无更新视为残留锁，
             接管前二次读做 CAS，防止两个标签页同时以为接管成功

     已知风险（按「触发概率 × 影响」排，不按「我觉得会不会出」排）：
       多文件下载拦截   高 × 大    49 次 save 必撞 Chrome 提示，点"阻止"后面全废。
                                  脚本改不了浏览器行为，只能提示；真要治得换
                                  showSaveFilePicker 一次授权、后续静默写盘。
       图片解码失败     低 × 中    跳过不连累整节（v5.3.7），但要记账（v5.4.0），
                                  否则用户拿到缺页 PDF 毫不知情 —— 静默比报错危险。
       全部解码失败     极低 × 大  直接抛错记该节失败，不产出 0 页空 PDF（已实测）。
       iframe 未就绪    中 × 中    findSlideImg 返回 null 时提示"退回最大组"，报告可见。
       单页课件         未知 × 中  若某节只有 1 张图，imgSig 恒为 ''，会走超时被判失败。
                                  但「1 张」分不清是单页课件还是没加载完（aihelper 那次教训），
                                  所以不猜、不把 1 张当合法终态。
                                  【以下为纸面推断，真机未验】超时后 how 会带「图未更新」，
                                  日志应同时出现「大图 1 张」和「已拒绝保存」——若真遇到单页却
                                  没出现这个组合，说明判断路径和推演的不一样，这行要改。
                                  确认后改法：findSlideImg() 在 knowledge 子树内命中 /thumb/，
                                  且子树 N 毫秒无新增，才认定为单页；判据顺序要先于 img_stale。
       CAS 竞争         低 × 大    需两标签页同点，已加二次读校验。
       toDataURL 阻塞   不成立     曾担心同步卡 1 秒，实测每页后 await sleep(8)，
                                  单次约 30ms，低于 50ms 长任务阈值，无需改。

     @connect * 是必要的（课件 CDN 域名可能变），代价是可请求任意域。自用脚本。
     ============================================================ */

  /* 同一页面只允许一个实例：防止重复安装导致每节下载两份 */
  if (window.__cxgrab_installed__) return;
  window.__cxgrab_installed__ = true;

  /* ---------------- 基础判断 ---------------- */
  var IS_TOP = true;
  try { IS_TOP = (window.top === window.self); } catch (e) { IS_TOP = false; }

  /* 面板版本直接读篡改猴登记的真实版本，避免和 @version 脱节 */
  var VERSION = (typeof GM_info !== 'undefined' && GM_info.script && GM_info.script.version) ? GM_info.script.version : '5.2.5';
  var IMG_RE = /(ananas\.chaoxing\.com|p\.chaoxing\.com|\/star3\/|\/star\/)/i;
  var PDF_RE = /\.pdf(\?|$)/i;

  var store = new Map();   // key(pathname) -> { url }
  var order = [];          // 顺序
  var netPdf = new Set();  // 网络里见过的 pdf
  var blobs = new Map();   // key -> Blob（本次会话缓存）
  var busy = false;
  var moTimer = null;

  /* ---------------- 网络钩子：抓 pdf 请求 ---------------- */
  try {
    var rawOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (m, u) {
      try {
        var s = String(u || '');
        if (PDF_RE.test(s) || /\/download\b/.test(s)) netPdf.add(s);
      } catch (e) {}
      return rawOpen.apply(this, arguments);
    };
  } catch (e) {}

  try {
    var rawFetch = window.fetch;
    if (rawFetch) {
      window.fetch = function (input) {
        try {
          var u = (typeof input === 'string') ? input : (input && input.url);
          if (u) {
            u = String(u);
            if (PDF_RE.test(u) || /\/download\b/.test(u)) netPdf.add(u);
          }
        } catch (e) {}
        return rawFetch.apply(this, arguments);
      };
    }
  } catch (e) {}

  /* ---------------- 图片归一化 ---------------- */
  function normImg(src) {
    var s = String(src || '').split('#')[0];
    if (/^\/\//.test(s)) s = location.protocol + s;
    // star3/thumb、star3/xxx! 一律换回 origin
    s = s.replace(/\/star3\/(?!origin\/)[^/]+\//gi, '/star3/origin/');
    // 去掉缩放参数
    s = s.replace(/([?&])(x-oss-process|imageMogr2|thumbnail)[^&]*/gi, '$1');
    s = s.replace(/[?&]$/, '');
    return s;
  }

  function keyOf(url) {
    try { return new URL(url, location.href).pathname; } catch (e) { return url; }
  }

  /* ---------------- 收集 ---------------- */
  function collect(src, w, h) {
    if (!src) return false;
    if (/^(data|blob):/i.test(src)) return false;
    if (!IMG_RE.test(src)) return false;
    if (w && h && w < 100 && h < 100) return false;   // 过滤小图标
    var url = normImg(src);
    var k = keyOf(url);
    if (!k || store.has(k)) return false;
    store.set(k, { url: url });
    order.push(k);
    return true;
  }

  function dataURLToBlob(d) {
    var m = String(d).match(/^data:([^;,]+)?(;base64)?,(.*)$/);
    if (!m) return null;
    var type = m[1] || 'image/jpeg';
    var body = m[3] || '';
    try {
      if (m[2]) {
        var bin = atob(body);
        var len = bin.length;
        var arr = new Uint8Array(len);
        for (var i = 0; i < len; i++) arr[i] = bin.charCodeAt(i);
        return new Blob([arr], { type: type });
      }
      return new Blob([decodeURIComponent(body)], { type: type });
    } catch (e) { return null; }
  }

  function collectCanvas(data) {
    if (!data) return false;
    var k = 'cv:' + data.length + ':' + data.slice(-64);
    if (store.has(k)) return false;
    store.set(k, { url: data });
    order.push(k);
    return true;
  }

  function scanDom() {
    var imgs = document.querySelectorAll('img');
    var added = 0;
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      var src = img.currentSrc || img.getAttribute('data-src') || img.getAttribute('data-original') || img.src;
      if (collect(src, img.naturalWidth, img.naturalHeight)) added++;
    }
    // 顺手捞页面上的 pdf 链接
    try {
      var as = document.querySelectorAll('a[href]');
      for (var j = 0; j < as.length; j++) {
        var h = as[j].getAttribute('href') || '';
        if (/\.pdf(\?|$)/i.test(h)) {
          try { netPdf.add(new URL(h, location.href).href); } catch (e) {}
        }
      }
      var ifr = document.querySelectorAll('iframe[src]');
      for (var m = 0; m < ifr.length; m++) {
        var s2 = ifr[m].getAttribute('src') || '';
        if (/\.pdf(\?|$)/i.test(s2) || /\/pdf\//i.test(s2)) {
          try { netPdf.add(new URL(s2, location.href).href); } catch (e) {}
        }
      }
    } catch (e) {}
    return added;
  }

  /* ---------------- 自动翻页采集（顶层与子框架共用） ---------------- */
  var busySince = 0;
  function busyLocked() {
    if (!busy) return false;
    if (busySince && Date.now() - busySince > 45000) { busy = false; busySince = 0; return false; }
    return true;
  }
  function markBusy(v) { busy = v; busySince = v ? Date.now() : 0; }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* 顶层 + 同源 iframe 都要看：学习通课件常常塞在同源 iframe 里 */
  function allDocs() {
    var res = [document];
    var fl = document.querySelectorAll('iframe');
    for (var i = 0; i < fl.length; i++) {
      try {
        var d = fl[i].contentDocument;
        if (d && d.body && d.querySelectorAll) res.push(d);
      } catch (e) {}
    }
    return res;
  }

  function pageInfo() {
    try {
      var t = document.body.innerText || '';
      var m = t.match(/(\d{1,3})\s*\/\s*(\d{1,3})/);
      return m ? (m[1] + '/' + m[2]) : '';
    } catch (e) { return ''; }
  }

  function findNextBtn() {
    var docs = allDocs();
    var sels = ['#next', '.next', '.pageNext', '.nextBtn', '#pageNext',
                '[title*="下一页"]', '[aria-label*="下一页"]', '[class*="next"]'];
    for (var d = 0; d < docs.length; d++) {
      for (var i = 0; i < sels.length; i++) {
        var list = docs[d].querySelectorAll(sels[i]);
        for (var j = 0; j < list.length; j++) {
          var r = list[j].getBoundingClientRect();
          if (r.width > 0 && r.height > 0 && r.width < 220 && r.height < 220) return list[j];
        }
      }
      var all = docs[d].querySelectorAll('a,button,span,div');
      var cap = Math.min(all.length, 2500);
      for (var k = 0; k < cap; k++) {
        var el = all[k];
        var txt = (el.textContent || '').trim();
        if (txt === '下一页' || txt === '>' || txt === '›' || txt === '»') {
          var rr = el.getBoundingClientRect();
          if (rr.width > 0 && rr.height > 0 && rr.width < 160 && rr.height < 160) return el;
        }
      }
    }
    return null;
  }

  function pressRight() {
    // 只往「有课件的那一个文档」发，避免顶层和 iframe 都监听导致一次翻两页
    var host = document;
    var im = findSlideImg();
    if (im && im.ownerDocument) {
      host = im.ownerDocument;
    } else {
      var cv = findSlideCanvas();
      if (cv && cv.ownerDocument) host = cv.ownerDocument;
    }
    var win = host.defaultView || window;
    var opt = { key: 'ArrowRight', code: 'ArrowRight', keyCode: 39, which: 39, bubbles: true, cancelable: true };
    var el = host.activeElement;
    var tag = el && el.tagName ? el.tagName.toUpperCase() : '';
    if (!el || el === host.documentElement || tag === 'INPUT' || tag === 'TEXTAREA') el = host.body;
    if (!el) el = host.documentElement;
    if (!el) return;
    try { el.dispatchEvent(new win.KeyboardEvent('keydown', opt)); } catch (e) {
      try { el.dispatchEvent(new KeyboardEvent('keydown', opt)); } catch (e2) {}
    }
  }

  function clickRightZone() {
    var img = findSlideImg();
    if (!img) return;
    var r = img.getBoundingClientRect();
    var x = Math.min(window.innerWidth - 8, r.right - 24);
    var y = r.top + r.height / 2;
    var el = document.elementFromPoint(x, y);
    if (el && el !== img) { try { el.click(); } catch (e) {} }
    else if (el === img) { try { img.click(); } catch (e) {} }
  }

  function waitSrcChange(oldSrc, timeout) {
    return new Promise(function (res) {
      var t0 = Date.now();
      var iv = setInterval(function () {
        var im = findSlideImg();
        var s = im ? (im.currentSrc || im.src) : '';
        if (s && s !== oldSrc && im.complete && im.naturalWidth > 0) {
          clearInterval(iv); res(true);
        } else if (Date.now() - t0 > timeout) {
          clearInterval(iv); res(false);
        }
      }, 120);
    });
  }

  async function turnPage(oldSrc) {
    pressRight();
    if (await waitSrcChange(oldSrc, 1200)) return true;
    var btn = findNextBtn();
    if (btn) {
      try { btn.click(); } catch (e) {}
      if (await waitSrcChange(oldSrc, 2200)) return true;
    }
    clickRightZone();
    if (await waitSrcChange(oldSrc, 2000)) return true;
    return false;
  }

  /* ---------------- canvas 型课件（PDF 渲染成画布） ---------------- */
  function findSlideCanvas() {
    var docs = allDocs();
    var best = null, bestArea = 0;
    for (var d = 0; d < docs.length; d++) {
      var list = docs[d].querySelectorAll('canvas');
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        var r = c.getBoundingClientRect();
        if (r.width < 200 || r.height < 150) continue;
        if (r.right < 0 || r.bottom < 0 || r.top > (window.innerHeight || 900)) continue;
        var a = r.width * r.height;
        if (a > bestArea) { bestArea = a; best = c; }
      }
    }
    return best;
  }

  var sigCanvas = null;
  function canvasSig(cv) {
    try {
      if (!sigCanvas) { sigCanvas = document.createElement('canvas'); sigCanvas.width = 32; sigCanvas.height = 32; }
      var g = sigCanvas.getContext('2d');
      g.clearRect(0, 0, 32, 32);
      g.drawImage(cv, 0, 0, 32, 32);
      return sigCanvas.toDataURL('image/jpeg', 0.5);
    } catch (e) { return ''; }
  }

  function canvasShot(cv) {
    try {
      var t = cv.toDataURL('image/jpeg', 0.92);
      return t && t.length > 800 ? t : '';
    } catch (e) { return ''; }
  }

  function waitSigChange(oldSig, timeout) {
    return new Promise(function (res) {
      var t0 = Date.now();
      var iv = setInterval(function () {
        var cv = findSlideCanvas();
        var s = cv ? canvasSig(cv) : '';
        if (s && s !== oldSig) { clearInterval(iv); res(true); }
        else if (Date.now() - t0 > timeout) { clearInterval(iv); res(false); }
      }, 150);
    });
  }

  async function turnPageCanvas(oldSig) {
    pressRight();
    if (await waitSigChange(oldSig, 1400)) return true;
    var btn = findNextBtn();
    if (btn) {
      try { btn.click(); } catch (e) {}
      if (await waitSigChange(oldSig, 2200)) return true;
    }
    var cv = findSlideCanvas();
    if (cv) {
      var r = cv.getBoundingClientRect();
      var el = document.elementFromPoint(
        Math.min(window.innerWidth - 8, r.right - 30),
        Math.max(1, Math.min(window.innerHeight - 8, r.top + r.height / 2))
      );
      if (el) { try { el.click(); } catch (e) {} }
      if (await waitSigChange(oldSig, 2200)) return true;
    }
    return false;
  }

  async function autoCollectCanvas(onProgress) {
    // 先等画面画完（连续两次一致）
    var prev = '', stable = 0;
    for (var w = 0; w < 24; w++) {
      var c0 = findSlideCanvas();
      if (!c0) break;
      var s0 = canvasSig(c0);
      if (s0 && s0 === prev) { if (++stable >= 2) break; } else { stable = 0; }
      prev = s0;
      await sleep(300);
    }

    var maxPages = 300, lastSig = '', stagnant = 0;
    for (var p = 0; p < maxPages; p++) {
      var cv = findSlideCanvas();
      if (!cv) return { ok: false, reason: 'nocanvas' };
      var sig = canvasSig(cv);
      if (!sig) return { ok: false, reason: 'tainted' };
      if (sig !== lastSig) {
        var data = canvasShot(cv);
        if (data) collectCanvas(data);
        lastSig = sig;
        stagnant = 0;
        if (onProgress) onProgress(order.length, pageInfo());
        await sleep(150);
      } else {
        stagnant++;
        if (stagnant > 2) return { ok: true, reason: 'stuck' };
      }
      if (!(await turnPageCanvas(lastSig))) return { ok: true, reason: 'end' };
      await sleep(200);
    }
    return { ok: true, reason: 'max' };
  }


  /* ---------------- 背景图型课件（CSS background-image） ---------------- */
  function findBgSlide() {
    var docs = allDocs();
    var best = null, bestArea = 0, bestUrl = '';
    for (var d = 0; d < docs.length; d++) {
      var doc = docs[d], win = doc.defaultView || window;
      var els = doc.querySelectorAll('div,section,span,li,a,td');
      var cap = Math.min(els.length, 2500);
      for (var j = 0; j < cap; j++) {
        var el = els[j];
        var r = el.getBoundingClientRect();
        if (r.width < 200 || r.height < 150) continue;
        var bg = '';
        try { bg = win.getComputedStyle(el).backgroundImage || ''; } catch (e) { continue; }
        if (!bg || bg === 'none') continue;
        var m = bg.match(/url\(["']?(.*?)["']?\)/);
        if (!m || !m[1]) continue;
        var a = r.width * r.height;
        if (a > bestArea) { bestArea = a; best = el; bestUrl = m[1]; }
      }
    }
    return best ? { el: best, url: bestUrl } : null;
  }

  function collectAny(src) {
    if (!src) return false;
    if (/^data:/i.test(src)) return collectCanvas(src);
    var k = keyOf(src);
    if (!k || store.has(k)) return false;
    store.set(k, { url: src });
    order.push(k);
    return true;
  }

  async function autoCollectBg(onProgress) {
    var last = '', stagnant = 0, maxPages = 300;
    for (var p = 0; p < maxPages; p++) {
      var cur = findBgSlide();
      if (!cur) return { ok: false, reason: 'nobg' };
      if (cur.url && cur.url !== last) {
        collectAny(cur.url);
        last = cur.url;
        stagnant = 0;
        if (onProgress) onProgress(order.length, pageInfo());
        await sleep(150);
      } else {
        stagnant++;
        if (stagnant > 2) return { ok: true, reason: 'stuck' };
      }
      pressRight();
      var moved = false;
      for (var t = 0; t < 12; t++) {
        await sleep(200);
        var nex = findBgSlide();
        if (nex && nex.url && nex.url !== last) { moved = true; break; }
      }
      if (!moved) {
        var btn = findNextBtn();
        if (btn) {
          try { btn.click(); } catch (e) {}
          for (var t2 = 0; t2 < 12; t2++) {
            await sleep(200);
            var nex2 = findBgSlide();
            if (nex2 && nex2.url && nex2.url !== last) { moved = true; break; }
          }
        }
      }
      if (!moved) return { ok: true, reason: 'end' };
      await sleep(160);
    }
    return { ok: true, reason: 'max' };
  }



  function findScrollBox() {
    var docs = allDocs();
    var best = null, bestOver = 0;
    for (var d = 0; d < docs.length; d++) {
      var doc = docs[d];
      var win = doc.defaultView || window;
      var els = doc.querySelectorAll('div,section,main');
      var cap = Math.min(els.length, 2000);
      for (var i = 0; i < cap; i++) {
        var el = els[i];
        var st = '';
        try { st = win.getComputedStyle(el).overflowY; } catch (e) { continue; }
        if (st !== 'auto' && st !== 'scroll') continue;
        var over = el.scrollHeight - el.clientHeight;
        if (over > bestOver && el.clientHeight > 150) { bestOver = over; best = el; }
      }
    }
    return best;
  }

  function svgSize(svg) {
    try {
      var vb = svg.viewBox && svg.viewBox.baseVal;
      if (vb && vb.width && vb.height) return { w: Math.round(vb.width), h: Math.round(vb.height) };
    } catch (e) {}
    var w = parseFloat(svg.getAttribute('width') || 0);
    var h = parseFloat(svg.getAttribute('height') || 0);
    if (w > 10 && h > 10) return { w: Math.round(w), h: Math.round(h) };
    var r = svg.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height) };
  }

  /* ---------------- SVG 型课件（矢量渲染，学习通常见） ---------------- */
  function findSlideSvg() {
    var docs = allDocs();
    var best = null, bestArea = 0;
    for (var d = 0; d < docs.length; d++) {
      var list = docs[d].querySelectorAll('svg');
      for (var i = 0; i < list.length; i++) {
        var r = list[i].getBoundingClientRect();
        if (r.width < 200 || r.height < 150) continue;
        var a = r.width * r.height;
        if (a > bestArea) { bestArea = a; best = list[i]; }
      }
    }
    return best;
  }

  function svgSig(svg) {
    try {
      var t = svg.innerHTML || '';
      return t.length + '|' + t.slice(0, 160) + '|' + t.slice(-160);
    } catch (e) { return ''; }
  }

  function svgShot(svg) {
    return new Promise(function (res) {
      var r = svg.getBoundingClientRect();
      if (r.width < 50 || r.height < 50) return res('');
      var clone;
      try {
        clone = svg.cloneNode(true);
      } catch (e) { return res(''); }
      try {
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
        if (!clone.getAttribute('viewBox')) {
          var vb = svg.getAttribute('viewBox');
          if (vb) clone.setAttribute('viewBox', vb);
        }
        clone.setAttribute('width', Math.round(r.width));
        clone.setAttribute('height', Math.round(r.height));
        var str = new XMLSerializer().serializeToString(clone);
        var url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(str);
        var scale = 2;
        var W = Math.round(r.width * scale), H = Math.round(r.height * scale);
        var im = new Image();
        im.onload = function () {
          try {
            var cv = document.createElement('canvas');
            cv.width = W; cv.height = H;
            var g = cv.getContext('2d');
            g.fillStyle = '#fff';
            g.fillRect(0, 0, W, H);
            g.drawImage(im, 0, 0, W, H);
            res(cv.toDataURL('image/png'));
          } catch (e) { res(''); }
        };
        im.onerror = function () { res(''); };
        im.src = url;
      } catch (e) { res(''); }
    });
  }

  async function autoCollectSvg(onProgress) {
    var maxPages = 300, lastSig = '', stagnant = 0;
    for (var p = 0; p < maxPages; p++) {
      var svg = findSlideSvg();
      if (!svg) return { ok: false, reason: 'nosvg' };
      var sig = svgSig(svg);
      if (!sig) return { ok: false, reason: 'nosvg' };
      if (sig !== lastSig) {
        var data = await svgShot(svg);
        if (data) collectCanvas(data);
        lastSig = sig;
        stagnant = 0;
        if (onProgress) onProgress(order.length, pageInfo());
        await sleep(200);
      } else {
        stagnant++;
        if (stagnant > 2) return { ok: true, reason: 'stuck' };
      }
      pressRight();
      var moved = false;
      for (var t = 0; t < 14; t++) {
        await sleep(200);
        var cur = findSlideSvg();
        if (cur && svgSig(cur) !== lastSig) { moved = true; break; }
      }
      if (!moved) {
        var btn = findNextBtn();
        if (btn) {
          try { btn.click(); } catch (e) {}
          for (var t2 = 0; t2 < 14; t2++) {
            await sleep(200);
            var cur2 = findSlideSvg();
            if (cur2 && svgSig(cur2) !== lastSig) { moved = true; break; }
          }
        }
      }
      if (!moved) return { ok: true, reason: 'end' };
      await sleep(180);
    }
    return { ok: true, reason: 'max' };
  }


  /* 把超高 SVG 按屏切块导出 */
  function svgChunkShot(svg, yOff, hh, vw) {
    return new Promise(function (res) {
      try {
        var clone = svg.cloneNode(true);
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
        clone.setAttribute('viewBox', '0 ' + yOff + ' ' + vw + ' ' + hh);
        var outW = Math.min(Math.round(vw), 1400);
        var outH = Math.max(1, Math.round(hh * (outW / vw)));
        clone.setAttribute('width', outW);
        clone.setAttribute('height', outH);
        clone.setAttribute('preserveAspectRatio', 'none');
        var str = new XMLSerializer().serializeToString(clone);
        var url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(str);
        var im = new Image();
        im.onload = function () {
          try {
            var cvs = document.createElement('canvas');
            cvs.width = outW; cvs.height = outH;
            var g = cvs.getContext('2d');
            g.fillStyle = '#fff';
            g.fillRect(0, 0, outW, outH);
            g.drawImage(im, 0, 0, outW, outH);
            res(cvs.toDataURL('image/jpeg', 0.92));
          } catch (e) { res(''); }
        };
        im.onerror = function () { res(''); };
        im.src = url;
      } catch (e) { res(''); }
    });
  }

  async function autoCollectSvgLong(onProgress) {
    var svg = findSlideSvg();
    if (!svg) return { ok: false, reason: 'nosvg' };
    var sz = svgSize(svg);
    var rect = svg.getBoundingClientRect();
    if (!sz.h || !sz.w) return { ok: false, reason: 'nosize' };

    var sb = findScrollBox();
    var viewH = sb ? sb.clientHeight : Math.min(rect.height || 400, window.innerHeight * 0.8);
    if (!viewH || viewH < 100) viewH = Math.min(rect.height || 400, 600);
    var scale = sz.h / (rect.height || sz.h);
    var visUnits = Math.min(viewH, rect.height || viewH) * scale;
    var chunks = Math.ceil(sz.h / visUnits);
    if (chunks > 120) chunks = 120;
    if (chunks < 1) chunks = 1;

    for (var i = 0; i < chunks; i++) {
      var yOff = i * visUnits;
      var hh = Math.min(visUnits, sz.h - yOff);
      if (hh < 4) break;
      var data = await svgChunkShot(svg, yOff, hh, sz.w);
      if (data) collectCanvas(data);
      if (onProgress) onProgress(order.length, i + 1 + '/' + chunks);
      await sleep(120);
    }
    return { ok: true, reason: 'end' };
  }

  async function autoCollect(onProgress) {
    var maxPages = 400;
    var lastSrc = '';
    var stagnant = 0;
    for (var p = 0; p < maxPages; p++) {
      var img = findSlideImg();
      if (!img) return { ok: false, reason: 'noimg' };
      var src = img.currentSrc || img.src;
      if (src && src !== lastSrc) {
        collect(src, img.naturalWidth, img.naturalHeight);
        lastSrc = src;
        stagnant = 0;
        if (onProgress) onProgress(order.length, pageInfo());
        await sleep(100);
      } else {
        stagnant++;
        if (stagnant > 2) return { ok: true, reason: 'stuck' };
      }
      var moved = await turnPage(lastSrc);
      if (!moved) return { ok: true, reason: 'end' };
      await sleep(140);
    }
    return { ok: true, reason: 'max' };
  }

  /* ---------------- 收集循环（顶层和子框架共用） ---------------- */
  var observer = null;

  function startCollecting() {
    scanDom();
    if (observer) return;
    observer = new MutationObserver(function () {
      if (moTimer) return;
      moTimer = setTimeout(function () {
        moTimer = null;
        if (scanDom() && IS_TOP) render();
      }, 300);
    });
    observer.observe(document.documentElement, {
      childList: true, subtree: true,
      attributes: true, attributeFilter: ['src', 'data-src', 'data-original']
    });
    setInterval(function () { if (scanDom() && IS_TOP) render(); }, 4000);
  }

  /* ---------------- 子框架：只收集，回传给顶层 ---------------- */
  if (!IS_TOP) {
    var pushUp = function () {
      if (!order.length) return;
      try {
        parent.postMessage({
          __cxgrab: 1,
          urls: order.map(function (k) { return store.get(k).url; }),
          net: Array.from(netPdf)
        }, '*');
      } catch (e) {}
    };

    var runAutoSub = function () {
      var prog = function (n, info) {
        try { parent.postMessage({ __cxgrab_cmd: 'progress', n: n, info: info }, '*'); } catch (e) {}
      };
      var job;
      if (findSlideImg()) job = autoCollect(prog);
      else if (findSlideCanvas() && canvasSig(findSlideCanvas())) job = autoCollectCanvas(prog);
      else if (findSlideSvg()) job = autoCollectSvg(prog);
      else if (findBgSlide()) job = autoCollectBg(prog);
      else job = Promise.resolve({ ok: false, reason: 'nothing' });

      job.then(function (res) {
        pushUp();
        try {
          parent.postMessage({ __cxgrab_cmd: 'done', ok: res.ok, n: order.length, reason: res.reason }, '*');
        } catch (e) {}
      }).catch(function (e) {
        try { parent.postMessage({ __cxgrab_cmd: 'error', msg: String(e) }, '*'); } catch (e2) {}
      });
    };

    var bootSub = function () {
      startCollecting();
      setInterval(pushUp, 1500);
      pushUp();
      window.addEventListener('message', function (ev) {
        var d = ev.data;
        if (!d) return;
        if (d.__cxgrab_cmd === 'auto') {
          runAutoSub();
        } else if (d.__cxgrab_cmd === 'diag') {
          var cvs = document.querySelectorAll('canvas');
          var okN = 0, maxW = 0;
          for (var ci = 0; ci < cvs.length; ci++) {
            var cr = cvs[ci].getBoundingClientRect();
            if (cr.width < 60) continue;
            if (canvasSig(cvs[ci])) { okN++; if (cr.width > maxW) maxW = cr.width; }
          }
          var bigI = findSlideImg();
          try {
            parent.postMessage({
              __cxgrab_cmd: 'diagres',
              info: {
                url: location.href.slice(0, 100),
                canvas: cvs.length,
                canvasOk: okN,
                canvasW: Math.round(maxW),
                img: document.querySelectorAll('img').length,
                bigImg: bigI ? Math.round(bigI.getBoundingClientRect().width) : 0,
                page: pageInfo(),
                next: !!findNextBtn()
              }
            }, '*');
          } catch (e) {}
        }
      });
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootSub);
    } else {
      bootSub();
    }
    return;
  }

  var UI = null, cntEl, infoEl, msgEl, btnDeep, btnBatch, btnTrial, btnAuto, btnZip, btnHtml, btnTxt, btnClear, btnPdf, btnDiag;

  function el(tag, css, text) {
    var d = document.createElement(tag);
    if (css) d.style.cssText = css;
    if (text != null) d.textContent = text;
    return d;
  }

  /* ================= v3.0 深度抓图：递归 iframe + 直取原图 ================= */

  /* 递归收集所有可读 document（学习通是 顶层 > cards > pdf/video 三层嵌套） */
  function deepDocs() {
    var out = [document];
    function walk(doc, depth) {
      if (depth > 5) return;
      var fs;
      try { fs = doc.querySelectorAll('iframe,frame'); } catch (e) { return; }
      for (var i = 0; i < fs.length; i++) {
        var d = null;
        try { d = fs[i].contentDocument; } catch (e) { d = null; }
        if (d && d.documentElement) { out.push(d); walk(d, depth + 1); }
      }
    }
    try { walk(document, 0); } catch (e) {}
    return out;
  }

  function urlNum(u) {
    var m = String(u).match(/(?:^|\/)(\d+)\.(png|jpe?g|webp|gif)(?:\?|$)/i);
    if (m) return parseInt(m[1], 10);
    var all = String(u).match(/\d+/g);
    return all ? parseInt(all[all.length - 1], 10) : 0;
  }

  /* 从所有层级里捞出真正的大图，按页序排好 */
  function deepImages(minW) {
    minW = minW || 400;
    var docs = deepDocs();
    var seen = {}, list = [];
    for (var k = 0; k < docs.length; k++) {
      var imgs;
      try { imgs = docs[k].querySelectorAll('img'); } catch (e) { continue; }
      for (var i = 0; i < imgs.length; i++) {
        var im = imgs[i];
        var src = im.currentSrc || im.src || '';
        if (!src) continue;
        if (src.indexOf('data:') === 0 && src.length < 4000) continue;
        var w = im.naturalWidth || 0, h = im.naturalHeight || 0;
        if (w < minW || h < minW * 0.4) continue;
        if (seen[src]) continue;
        seen[src] = 1;
        list.push({ url: src, w: w, h: h });
      }
    }
    list.sort(function (a, b) { return urlNum(a.url) - urlNum(b.url); });
    return list;
  }

  /* 课件主图：只在 knowledge/cards 这个 iframe 子树里找第一张 /thumb/ 大图。
     推荐位、章节封面都在这个子树外面，天然排除。 */
  function findSlideImg() {
    function pick(doc, depth) {
      if (depth > 5) return null;
      var imgs;
      try { imgs = doc.querySelectorAll('img'); } catch (e) { return null; }
      for (var i = 0; i < imgs.length; i++) {
        var u = imgs[i].currentSrc || imgs[i].src || '';
        if (!u || u.indexOf('/thumb/') < 0) continue;
        if ((imgs[i].naturalWidth || 0) < 400) continue;
        return u;
      }
      var fs;
      try { fs = doc.querySelectorAll('iframe,frame'); } catch (e) { return null; }
      for (var j = 0; j < fs.length; j++) {
        var cd = null;
        try { cd = fs[j].contentDocument; } catch (e) {}
        if (cd && cd.documentElement) {
          var r = pick(cd, depth + 1);
          if (r) return r;
        }
      }
      return null;
    }
    var frames = document.querySelectorAll('iframe');
    for (var k = 0; k < frames.length; k++) {
      var src = frames[k].getAttribute('src') || '';
      if (src.indexOf('knowledge') < 0) continue;
      var d = null;
      try { d = frames[k].contentDocument; } catch (e) {}
      if (d && d.documentElement) { var hit = pick(d, 0); if (hit) return hit; }
    }
    return null;
  }

  /* 目录末尾的哈希段，报告里用来标识是哪一组 */
  function hashOf(dir) {
    var parts = String(dir).split('?')[0].split('/').filter(Boolean);
    var seg = parts.length >= 2 ? parts[parts.length - 2] : (parts[0] || '');
    return seg.slice(0, 8);
  }

  function dirOf(u) { return String(u).split('?')[0].replace(/[^/]+$/, ''); }

  function extOfUrl(u) {
    var m = String(u).split('?')[0].match(/\.(png|jpe?g|webp|gif)$/i);
    return m ? '.' + m[1].toLowerCase().replace('jpeg', 'jpg') : '.png';
  }

  /* 不带 12 秒超时的裸下载，批量用；带 Referer 过 CDN 防盗链 */
  function gmGetRaw(url) {
    return new Promise(function (resolve, reject) {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({
          method: 'GET', url: url, responseType: 'blob', timeout: 45000,
          headers: { Referer: location.origin + '/' },
          onload: function (r) {
            if ((r.status >= 200 && r.status < 300) || r.status === 0) resolve(r.response);
            else reject(new Error('HTTP ' + r.status));
          },
          onerror: function () { reject(new Error('网络错误')); },
          ontimeout: function () { reject(new Error('超时')); }
        });
      } else {
        fetch(url).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.blob();
        }).then(resolve, reject);
      }
    });
  }

  /* 缩略图目录换原图目录，拿不到就退回缩略图 */
  async function upgradeUrl(u) {
    /* 返回 { url, blob }：blob 是探测时已经下到手的原图，调用方直接复用，省掉一次重复下载 */
    if (u.indexOf('/thumb/') < 0) return { url: u, blob: null };
    var cand = u.replace(/\/thumb\//, '/');
    try {
      var b = await gmGetRaw(cand);
      if (b && b.size > 3000) return { url: cand, blob: b };
    } catch (e) {}
    return { url: u, blob: null };
  }

  /* 把所有可滚动容器滚一遍，逼懒加载的图出来 */
  async function primeScroll() {
    var docs = deepDocs();
    var boxes = [];
    for (var k = 0; k < docs.length; k++) {
      try {
        var els = docs[k].querySelectorAll('div,section,main,article');
        for (var i = 0; i < els.length; i++) {
          if (els[i].scrollHeight > els[i].clientHeight + 100) boxes.push(els[i]);
        }
      } catch (e) {}
    }
    if (!boxes.length) return;
    for (var s = 1; s <= 5; s++) {
      for (var b = 0; b < boxes.length; b++) {
        try { boxes[b].scrollTop = boxes[b].scrollHeight * s / 5; } catch (e) {}
      }
      await sleep(260);
    }
    for (var b2 = 0; b2 < boxes.length; b2++) {
      try { boxes[b2].scrollTop = 0; } catch (e) {}
    }
    await sleep(500);
  }

  /* 把一张图转成 JPEG dataURL（顺便缩到合适宽度） */
  async function imgToJpeg(blob, maxW) {
    var bmp = await createImageBitmap(blob);
    var w = bmp.width, h = bmp.height;
    if (maxW && w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(bmp, 0, 0, w, h);
    var url = c.toDataURL('image/jpeg', 0.86);
    try { if (bmp.close) bmp.close(); } catch (e) {}
    c.width = 0; c.height = 0;
    return { url: url, w: w, h: h };
  }

  /* 等图片数量稳定下来，避免切换页面后抓早了漏页 */
  async function waitImagesStable(maxMs) {
    var t0 = Date.now(), lastN = -1, stable = 0;
    while (Date.now() - t0 < maxMs) {
      var n = 0;
      try {
        var docs = deepDocs();
        for (var k = 0; k < docs.length; k++) {
          var imgs = docs[k].querySelectorAll('img');
          for (var i = 0; i < imgs.length; i++) {
            if ((imgs[i].naturalWidth || 0) >= 400) n++;
          }
        }
      } catch (e) {}
      if (n === lastN && n > 0) { stable++; if (stable >= 3) return n; }
      else stable = 0;
      lastN = n;
      await sleep(450);
    }
    return lastN;
  }

  /* 扫描 + 下载全部页图，返回 [{path, blob}] */
  async function collectFiles() {
    /* 先滚动把懒加载逼出来，再等数量稳定，最后才采集 */
    var pre = deepImages(400);
    if (pre.length < 8) {
      say('只看到 ' + pre.length + ' 张，先滚动触发加载…');
      await primeScroll();
    }
    await waitImagesStable(9000);
    var list = deepImages(400);
    if (!list.length) throw new Error('没找到可用大图，等几秒再点一次');

    var g = {}, dirs = [];
    for (var i = 0; i < list.length; i++) {
      var k2 = dirOf(list[i].url);
      if (!k2) continue;          /* 无路径的 URL 会全挤进空串桶，污染分组，直接丢 */
      if (!g[k2]) { g[k2] = []; dirs.push(k2); }
      g[k2].push(list[i]);
    }
    if (!dirs.length) throw new Error('图片地址没有目录结构，无法分组');
    dirs.sort(function (a, b) { return g[b].length - g[a].length; });

    /* 只取一组：先按张数初筛，再用课件主图归属校验。
       最大组不一定是课件——短课件配上推荐位时，推荐图反而更多。 */
    var pickedHash = dirs[0], why = '最大组';
    var mainUrl = null;
    try { mainUrl = findSlideImg(); } catch (e1) {}
    if (mainUrl) {
      var mdir = dirOf(mainUrl);
      if (g[mdir] && mdir !== pickedHash) { pickedHash = mdir; why = '含课件主图'; }
    } else if (dirs.length > 1) {
      say('⚠️ 没找到课件主图（knowledge iframe 里没有 /thumb/ 大图），退回最大组');
    }
    if (dirs.length > 1) {
      var others = [];
      for (var dk = 0; dk < dirs.length; dk++) {
        if (dirs[dk] === pickedHash) continue;
        others.push(hashOf(dirs[dk]) + '(' + g[dirs[dk]].length + '张)');
      }
      say('检测到 ' + dirs.length + ' 组图，按' + why + '取 ' + g[pickedHash].length + ' 张 → ' + hashOf(pickedHash) +
          ' | 已忽略：' + others.join('、'));
    }

    /* 漏页检测：目录里挂着 src 但图没加载出来（404/超时）时，
       naturalWidth=0 会被 deepImages 静默排除，连 failN 都不计。 */
    try {
      var seenU = {}, domN = 0;
      var dcs = deepDocs();
      for (var mi = 0; mi < dcs.length; mi++) {
        var mimgs;
        try { mimgs = dcs[mi].querySelectorAll('img'); } catch (e) { continue; }
        for (var mj = 0; mj < mimgs.length; mj++) {
          var mu = mimgs[mj].currentSrc || mimgs[mj].src || '';
          if (!mu || mu.indexOf('/thumb/') < 0) continue;
          if (dirOf(mu) !== pickedHash) continue;
          if (seenU[mu]) continue;
          seenU[mu] = 1; domN++;
        }
      }
      if (domN > g[pickedHash].length) {
        say('⚠️ 该节页面挂了 ' + domN + ' 张，实际取到 ' + g[pickedHash].length + ' 张，' +
            (domN - g[pickedHash].length) + ' 张没加载出来（会缺页）');
      }
    } catch (e3) {}

    var files = [], okN = 0, failN = 0;

    {
      var arr = g[pickedHash].slice();
      arr.sort(function (a, b) { return urlNum(a.url) - urlNum(b.url); });
      var fname = null;
      var total = arr.length;

      var elevated = false;
      if (arr.length) {
        for (var q0 = 0; q0 < arr.length; q0++) arr[q0].orig = arr[q0].url;
        var probe = await upgradeUrl(arr[0].url);
        if (probe.url !== arr[0].url) {
          var unchanged = 0;
          for (var q = 0; q < arr.length; q++) {
            var nu = arr[q].url.replace(/\/thumb\//, '/');
            if (nu === arr[q].url) unchanged++;
            arr[q].url = nu;
          }
          elevated = true;
          if (probe.blob) arr[0].blob = probe.blob;  /* 探测时已下到手，省掉这次重复下载 */
          say('已切到原图清晰度（' + arr.length + ' 张）' + (unchanged ? '，其中 ' + unchanged + ' 张原始 URL 本就不含 /thumb/，跳过升级' : ''));
          /* 抽样核对替换规则：看首、中、尾三张的路径是否都合理 */
          var sch = [0, Math.floor(arr.length / 2), arr.length - 1];
          var seenZ = {};
          for (var zz = 0; zz < sch.length; zz++) {
            var zi = sch[zz];
            if (seenZ[zi]) continue;
            seenZ[zi] = 1;
            var u0 = String(arr[zi].orig || ''), u1 = String(arr[zi].url);
            var q0 = u0.indexOf('?') >= 0 ? u0.slice(u0.indexOf('?')) : '(无query)';
            var q1 = u1.indexOf('?') >= 0 ? u1.slice(u1.indexOf('?')) : '(无query)';
            say('  抽查 ' + (zi + 1) + '/' + arr.length + '  thumb' + q0 + '\n          → origin' + q1);
          }
        }
      }

      for (var j = 0; j < arr.length; j++) {
        var it = arr[j];
        var nm = pad3(j + 1) + extOfUrl(it.url);
        try {
          var blob = await gmGetRaw(it.url);
          if (!blob || blob.size < 1500) throw new Error('空文件');
          files.push({ path: fname ? (fname + '/' + nm) : nm, blob: blob });
          okN++;
          say('下载中 ' + okN + '/' + total + '…');
        } catch (e) {
          var fixed = false;
          if (elevated && it.orig) {
            try {
              var b2 = await gmGetRaw(it.orig);
              if (b2 && b2.size > 1500) { files.push({ path: fname ? (fname + '/' + nm) : nm, blob: b2 }); okN++; fixed = true; }
            } catch (e2) {}
          }
          if (!fixed) {
            failN++;
            say('第 ' + (j + 1) + ' 张失败：' + ((e && e.message) || '未知') + '\n继续下一张…');
          }
        }
      }
    }
    if (!files.length) throw new Error('全部下载失败');
    cntEl.textContent = String(okN);
    return { files: files, okN: okN, failN: failN };
  }

  /* 主功能：把整节图片合成一个 PDF */
  /* 把一批图合成 PDF 并保存 */
  var lastSkipN = 0;   /* 上一次合成里解码失败被跳过的张数，供上层汇总 */
  async function buildPdfFromFiles(files, outName) {
    lastSkipN = 0;
    if (!window.jspdf || !window.jspdf.jsPDF) throw new Error('PDF 库没加载上');
    var jsPDF = window.jspdf.jsPDF;
    var doc = null, pages = 0, skipped = 0;
    for (var i = 0; i < files.length; i++) {
      var pg;
      try {
        pg = await imgToJpeg(files[i].blob, 1400);
      } catch (e) {
        /* 单张坏掉不该连累整节：跳过它，继续拼后面的 */
        skipped++;
        say('第 ' + (i + 1) + ' 张解码失败，跳过（' + ((e && e.message) || '坏图') + '）');
        continue;
      }
      if (!doc) {
        doc = new jsPDF({ unit: 'px', format: [pg.w, pg.h], orientation: (pg.w >= pg.h ? 'landscape' : 'portrait'), compress: true });
        doc.addImage(pg.url, 'JPEG', 0, 0, pg.w, pg.h);
      } else {
        say('合成 PDF ' + (i + 1) + '/' + files.length + '…');
        doc.addPage([pg.w, pg.h], (pg.w >= pg.h ? 'landscape' : 'portrait'));
        doc.addImage(pg.url, 'JPEG', 0, 0, pg.w, pg.h);
        await sleep(8);   /* 让出主线程，防止 toDataURL 连续调用累积成长任务，别删 */
      }
      pages++;
    }
    if (!doc) throw new Error('所有图片都解码失败');
    doc.save(outName + '.pdf');
    lastSkipN = skipped;
    if (skipped) say('⚠️ 本节 ' + skipped + ' 张解码失败已跳过');
    return pages;
  }

  async function grabDeepPdf() {
    if (busyLocked()) { say('上一件事还没结束，稍等～'); return; }
    markBusy(true);
    try {
      say('开始扫描全部层级…');
      await sleep(60);
      var r = await collectFiles();
      var n = await buildPdfFromFiles(r.files, pageName());
      say('完成：' + n + ' 页已合成 PDF' + (r.failN ? '（' + r.failN + ' 张失败）' : '') +
          (lastSkipN ? '（⚠️ ' + lastSkipN + ' 张解码失败已跳过，PDF 缺页）' : '') + '\n去下载文件夹取。');
    } catch (e) {
      say('出错：' + ((e && e.message) || e));
    }
    markBusy(false);
  }

  /* ================= v4.0 整章批量 ================= */

  var BATCH_KEY = 'cxgrab_batch_v1';

  function catSections() {
    var out = [];
    var nodes = document.querySelectorAll('div.posCatalog_select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var sp = el.querySelector('span.posCatalog_name');
      if (!sp) continue;                                    /* 章标题跳过 */
      var m = (el.getAttribute('id') || '').match(/^cur(\d+)$/);
      var nm = (sp.getAttribute('title') || sp.textContent || '').replace(/\s+/g, ' ').trim();
      if (!m || !nm) continue;
      out.push({ el: el, kid: m[1], name: nm });
    }
    return out;
  }

  /* 从地址栏取 courseId / clazzid */
  function urlParam(k) {
    var m = location.href.match(new RegExp('[?&]' + k + '=([^&]+)'));
    return m ? decodeURIComponent(m[1]) : '';
  }

  /* 当前所有课件框架的 knowledgeid */
  function currentKids() {
    var out = [];
    var fs = document.querySelectorAll('iframe');
    for (var i = 0; i < fs.length; i++) {
      var src = fs[i].getAttribute('src') || '';
      var m = src.match(/[?&]knowledgeid=(\d+)/);
      if (m) out.push(m[1]);
    }
    return out;
  }

  function findCardsFrame() {
    var fs = document.querySelectorAll('iframe');
    for (var i = 0; i < fs.length; i++) {
      var src = fs[i].getAttribute('src') || '';
      if (/knowledge\/cards/i.test(src)) return fs[i];
    }
    return null;
  }

  /* 用学习通自己的函数切节，失败则直接改 iframe 地址 */
  function switchTo(kid) {
    var cid = urlParam('courseId'), clz = urlParam('clazzid');
    if (typeof window.getTeacherAjax === 'function' && cid && clz) {
      try { window.getTeacherAjax(cid, clz, String(kid)); return 'fn'; } catch (e) {}
    }
    var f = findCardsFrame();
    if (f && f.src) {
      try {
        var u = new URL(f.src, location.href);
        u.searchParams.set('knowledgeid', String(kid));
        f.src = u.href;
        return 'src';
      } catch (e2) {}
    }
    return '';
  }

  /* 图片指纹：knowledgeid 换了不代表内容换了。切节瞬间 DOM 里还挂着上一节的图，
     只看 kid 会在图还没替换时就开始采集，把上一节的图当成这一节存下来（不报错、算成功）。
     真实内容的唯一可靠判据是图片 URL 变了。 */
  /* 签名只取「图最多的那个文档」，也就是课件本身。
     deepImages 会跨所有可读 document 扫，目录封面、头像、上一节残留图
     都可能挤进前几张——任意一张变了就判成"图换了"，属假通过。 */
  function imgSig() {
    try {
      var docs = deepDocs();
      var best = null, bestN = 0;
      for (var k = 0; k < docs.length; k++) {
        var ims;
        try { ims = docs[k].querySelectorAll('img'); } catch (e) { continue; }
        var cnt = 0;
        for (var i = 0; i < ims.length; i++) if ((ims[i].naturalWidth || 0) >= 400) cnt++;
        if (cnt > bestN) { bestN = cnt; best = ims; }
      }
      if (!best || bestN < 2) return '';   /* 图太少说明是图标/正在重载，视为未就绪 */
      var list = [];
      for (var j = 0; j < best.length; j++) {
        var im = best[j];
        if ((im.naturalWidth || 0) < 400) continue;
        var src = im.currentSrc || im.src || '';
        if (!src) continue;
        list.push(src);
      }
      list.sort(function (a, bb) { return urlNum(a) - urlNum(bb); });
      /* 课件页图一律走 /thumb/，平台挂件（aihelper 等）不走这条规则 —— 比数数靠谱 */
      if (!list.length || list[0].indexOf('/thumb/') < 0) return '';
      var s = '';
      for (var m = 0; m < list.length && m < 6; m++) s += list[m] + '|';
      return s;
    } catch (e) { return ''; }
  }

  /* 失败时把现场记下来：「图太少没渲染」和「图够了但签名没变」是两种病，改法完全不同。
     没有这份现场，报告只能说"失败了"，说不清为什么。 */
  function sigDiag() {
    try {
      var docs = deepDocs();
      var best = null, bestN = 0;
      for (var k = 0; k < docs.length; k++) {
        var ims;
        try { ims = docs[k].querySelectorAll('img'); } catch (e) { continue; }
        var cnt = 0;
        for (var i = 0; i < ims.length; i++) if ((ims[i].naturalWidth || 0) >= 400) cnt++;
        if (cnt > bestN) { bestN = cnt; best = ims; }
      }
      if (!bestN) return '页面无大图（多半还没加载出来）';
      var im0 = null;
      for (var j = 0; j < best.length; j++) {
        if ((best[j].naturalWidth || 0) >= 400) { im0 = best[j]; break; }
      }
      var u = im0 ? String(im0.currentSrc || im0.src || '').split('?')[0].slice(-36) : '';
      return '大图 ' + bestN + ' 张' + (im0 ? '，首图 ' + im0.naturalWidth + '×' + im0.naturalHeight + ' …' + u : '');
    } catch (e) { return '诊断失败：' + ((e && e.message) || e); }
  }

  /* 基线也要稳：连读两次一致才认，不能只靠固定延时 */
  async function stableSig(maxMs) {
    var t0 = Date.now(), prev = null;
    while (Date.now() - t0 < (maxMs || 3000)) {
      await sleep(400);
      var s = imgSig();
      if (!s) { prev = null; continue; }
      if (prev !== null && s === prev) return s;
      prev = s;
    }
    return prev || '';
  }

  /* 两段式：先等图换掉，再等换完稳定，避免半截就被判成功 */
  async function waitImgChange(oldSig, ms) {
    var t0 = Date.now(), changed = false, lastS = '', stable = 0, emptyRun = 0;
    while (Date.now() - t0 < ms) {
      await sleep(500);
      var s = imgSig();
      if (!s) { if (++emptyRun >= 24) return false; continue; }   /* 12 秒都没有课件图 = 没渲染出来 */
      emptyRun = 0;
      if (!changed) {
        if (s !== oldSig) { changed = true; lastS = s; stable = 0; }
        continue;
      }
      if (s === lastS) { stable++; if (stable >= 2) { await sleep(400); return true; } }
      else { stable = 0; lastS = s; }
    }
    return false;
  }

  async function waitKid(kid, ms) {
    var t0 = Date.now();
    while (Date.now() - t0 < ms) {
      await sleep(400);
      var ks = currentKids();
      if (ks.length && ks.indexOf(String(kid)) >= 0) { await sleep(1200); return true; }
    }
    return false;
  }

  function catSig() {
    var s = location.href + '|';
    try {
      var im = deepImages(400)[0];
      if (im) s += String(im.url).slice(0, 140);
    } catch (e) {}
    return s;
  }

  function batchState() {
    try { return JSON.parse(localStorage.getItem(BATCH_KEY) || 'null'); } catch (e) { return null; }
  }
  function tabId() {
    var k = 'cxgrab_tab_id';
    var v = null;
    try { v = sessionStorage.getItem(k); } catch (e) {}
    if (!v) {
      v = 't' + Math.random().toString(36).slice(2, 10);
      try { sessionStorage.setItem(k, v); } catch (e) {}
    }
    return v;
  }

  function setBatchState(v) {
    try {
      if (v) { v.owner = tabId(); v.ts = Date.now(); localStorage.setItem(BATCH_KEY, JSON.stringify(v)); }
      else localStorage.removeItem(BATCH_KEY);
    } catch (e) {}
  }

  function safeName(t) {
    return String(t).replace(/[\\/:*?"<>|\r\n]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40) || '未命名';
  }

  async function waitPageChange(oldSig, ms) {
    var t0 = Date.now();
    while (Date.now() - t0 < ms) {
      await sleep(500);
      if (catSig() !== oldSig) { await sleep(1600); return true; }
    }
    return false;
  }

  async function runBatch(limit) {
    var st = batchState();
    if (st && st.running) {
      if (st.owner && st.owner !== tabId() && Date.now() - (st.ts || 0) < 180000) {
        say('另一个标签页正在跑批量（' + Math.round((Date.now() - st.ts) / 1000) + ' 秒前还在动），先关掉那个页面再点。');
        return;
      }
      setBatchState(null); say('已停止批量。'); return;
    }
    var secs = catSections();
    if (!secs.length) { say('页面上没找到目录里的「节」，先打开左侧目录试试。'); return; }
    var lim = limit || 0;
    if (lim && secs.length > lim) { secs = secs.slice(0, lim); say('试跑模式：只跑前 ' + lim + ' 节。'); }
    var snap = [];
    for (var si = 0; si < secs.length; si++) snap.push({ kid: secs[si].kid, name: secs[si].name });
    setBatchState({ running: true, idx: 0, total: snap.length, ok: 0, fail: 0, list: snap, failed: [], limit: lim });
    say('开始批量：共 ' + secs.length + ' 节，中途别关页面。');
    /* 二次扫描：目录若正被重渲染，此时节点数会掉，先报警再跑 */
    await sleep(900);
    var recheck = catSections().length;
    if (recheck !== snap.length) {
      say('⚠️ 目录二次扫描数=' + recheck + '，与快照 ' + snap.length + ' 不一致，可能中途重渲染，建议手动展开所有章后重跑');
    }
    await sleep(300);
    batchStep();
  }

  async function batchStep() {
    var st = batchState();
    if (!st || !st.running) return;
    if (st.owner && st.owner !== tabId()) {
      var age = Date.now() - (st.ts || 0);
      if (age < 180000) { say('另一个标签页正在跑，这里先停。'); return; }
      /* CAS：落盘前再读一次，确认没人抢先改过，否则两个页面会同时以为接管成功 */
      var fresh = batchState();
      if (!fresh || fresh.owner !== st.owner || fresh.ts !== st.ts) {
        say('接管时发现状态已被其他页面改过，本页让出。');
        return;
      }
      say('检测到残留锁（' + Math.round(age / 1000) + ' 秒无更新），由本页接管。');
      st.owner = tabId(); st.ts = Date.now();
      setBatchState(st);          /* 接管必须立刻落盘，否则只是内存里宣布了一下 */
    }
    if (busyLocked()) { setTimeout(batchStep, 3000); return; }
    if (st.idx >= st.total) {
      setBatchState(null);
      var pt0 = st.partial || [];
      var bk0 = st.broken || [];

      /* 「成功」必须等于「可以交」。以前标题只写成功 N 节，下面又说这 N 节全缺页，
         等于用好消息的语气报坏消息 —— 和静默少页是同一类问题，只是从"不说"变成了"说反"。 */
      var missSet = {};
      for (var mi = 0; mi < pt0.length; mi++) missSet['n' + (pt0[mi].name || mi)] = 1;
      for (var mj = 0; mj < bk0.length; mj++) missSet['n' + (bk0[mj].name || mj)] = 1;
      var missN = 0;
      for (var mk in missSet) missN++;
      var fullN = Math.max(0, (st.ok || 0) - missN);
      var clean = (missN === 0 && !st.fail);

      var msg = '整章跑完了' + (clean ? ' 🎉' : '') + ' 共 ' + st.total + ' 节，成功 ' + st.ok + ' 节' +
                (missN ? '（完整 ' + fullN + ' 节，缺页 ' + missN + ' 节）' : '') +
                (st.fail ? '，失败 ' + st.fail + ' 节' : '');
      var fd = st.failed || [];
      if (fd.length) {
        var group = { switch_timeout: [], img_stale: [], collect_error: [], missing_snapshot: [] };
        for (var fi = 0; fi < fd.length; fi++) {
          var it = fd[fi] || {};
          var tk = it.type || 'collect_error';
          if (!group[tk]) group[tk] = [];
          group[tk].push(it);
        }
        var label = { switch_timeout: '切页超时（kid 迟迟没切过去）', img_stale: '切换成功但图片没换（疑似重复内容，已拒绝保存）', collect_error: '采集异常（页面结构变了 / 图片加载失败）', missing_snapshot: '快照缺节' };
        for (var gk in group) {
          if (!group[gk].length) continue;
          var names = [];
          for (var ni = 0; ni < group[gk].length && ni < 6; ni++) {
            var one = group[gk][ni];
            var nm1 = one.name || ('#' + one.kid);
            /* 图未更新要带现场，否则改的人不知道是"没渲染"还是"签名逻辑错" */
            if (one.type === 'img_stale' && one.err) nm1 += '〔' + one.err + '〕';
            names.push(nm1);
          }
          msg += '\n· ' + label[gk] + ' ' + group[gk].length + ' 节：' + names.join('、') + (group[gk].length > 6 ? ' 等' : '');
        }
      }
      var pt = st.partial || [];
      if (pt.length) {
        var pn = [];
        for (var pi = 0; pi < pt.length && pi < 6; pi++) {
          var pp = pt[pi];
          var pReal = Math.max(0, pp.total - pp.miss);
          pn.push((pp.name || '') + '(应' + pp.total + '页，实' + pReal + '页' + ((pp.miss * 2 > pp.total) ? '，过半缺失' : (pp.miss * 2 === pp.total ? '，缺一半' : '')) + ')');
        }
        msg += '\n· 图片下载失败 ' + pt.length + ' 节：' + pn.join('、') + (pt.length > 6 ? ' 等' : '') + '，这些 PDF 页数不足';
      }
      var bk = st.broken || [];
      if (bk.length) {
        var bn = [];
        for (var bi = 0; bi < bk.length && bi < 6; bi++) {
          var bb = bk[bi];
          var bReal = Math.max(0, bb.total - bb.miss);
          bn.push((bb.name || '') + '(应' + bb.total + '页，实' + bReal + '页' + ((bb.miss * 2 > bb.total) ? '，过半缺失' : (bb.miss * 2 === bb.total ? '，缺一半' : '')) + ')');
        }
        msg += '\n· 图片解码失败 ' + bk.length + ' 节：' + bn.join('、') + (bk.length > 6 ? ' 等' : '') + '，需重跑该节';
      }

      /* 收尾对账：快照可能本身就少扫，多出来才是危险信号 */
      var finalCount = catSections().length;
      msg += '\n收尾对账：快照 ' + st.total + ' 节，当前目录 ' + finalCount + ' 节';
      if (finalCount > st.total && !st.limit) {
        msg += '\n⚠️ 当前目录比快照多 ' + (finalCount - st.total) + ' 节，可能有中途才渲染出来的内容，建议重跑';
      } else if (st.limit && finalCount > st.total) {
        msg += '\n试跑模式：还有 ' + (finalCount - st.total) + ' 节没跑，验收没问题再点「整章自动跑」。';
      }
      say(msg + '\n去下载文件夹看。');
      return;
    }
    /* 列表定死：只用开跑时的快照，不再重扫 DOM */
    var list = st.list || [];
    var cur = list[st.idx];

    if (!cur) {
      /* 快照里没有就算失败，绝不静默吞掉 */
      st.fail = (st.fail || 0) + 1;
      st.failed = st.failed || [];
      st.failed.push({ kid: '', name: '第 ' + (st.idx + 1) + ' 项', type: 'missing_snapshot', err: '' });
      st.tries = 0;
      st.idx++;
      setBatchState(st);
      say('[' + st.idx + '/' + st.total + '] 这一节在快照里缺失，记为失败');
      return batchStep();
    }

    st.tries = (st.tries || 0) + 1;
    setBatchState(st);

    say('[' + (st.idx + 1) + '/' + st.total + '] ' + cur.name.slice(0, 26) + '\n正在切换（第 ' + st.tries + ' 次）…');
    /* 已经停在这一节就别切了：切同一节图不会变，会被误判成失败 */
    var kidsNow = [];
    try { kidsNow = currentKids(); } catch (e0) {}
    /* 只在本节第一次尝试时允许「已在这节」豁免；重试时必须走图校验，
       否则上一轮切过去但图没变的情况会被重试路径放过 */
    var alreadyHere = st.tries === 1 && kidsNow.length && kidsNow.indexOf(String(cur.kid)) >= 0;
    var moved = true, how = alreadyHere ? '已在当前节' : '无';
    if (!alreadyHere) {
      var sigBefore = await stableSig(3000);   /* 基线稳住再切，别取到半张 */
      how = switchTo(cur.kid);
      moved = await waitKid(cur.kid, 25000);
      /* 再验一道：图必须真的换掉，否则就是拿到了上一节的图 */
      if (moved && sigBefore) {
        moved = await waitImgChange(sigBefore, 30000);
        if (!moved) how = (how || '无') + '/图未更新[' + sigDiag() + ']';
      }
    }

    /* 切不过去就重试，绝不拿上一节的内容冒充这一节 */
    if (!moved) {
      if (st.tries < 2) {
        say('[' + (st.idx + 1) + '/' + st.total + '] 切换没成功（' + (how || '无') + '），重试一次…');
        setBatchState(st);
        await sleep(2500);
        return batchStep();
      }
      st.fail = (st.fail || 0) + 1;
      st.failed = st.failed || [];
      var ftype = String(how || '').indexOf('图未更新') >= 0 ? 'img_stale' : 'switch_timeout';
      st.failed.push({ kid: cur.kid, name: cur.name, type: ftype, err: String(how || '') });
      st.tries = 0;
      st.idx++;
      setBatchState(st);
      say('[' + st.idx + '/' + st.total + '] 连续两次切不过去，记为失败并跳过');
      await sleep(1200);
      return batchStep();
    }

    markBusy(true);
    try {
      var r = await collectFiles();
      var nm = String(st.idx + 1) + '_' + safeName(cur.name);
      var n = await buildPdfFromFiles(r.files, nm);
      if (r.failN) {
        st.partial = st.partial || [];
        st.partial.push({ name: cur.name, miss: r.failN, total: (r.okN || 0) + r.failN });
      }
      if (lastSkipN) {
        /* 解码失败被跳过的张数：PDF 能出但会缺页，必须记账，否则用户拿到短页 PDF 毫不知情 */
        st.skipN = (st.skipN || 0) + lastSkipN;
        st.broken = st.broken || [];
        st.broken.push({ name: cur.name, miss: lastSkipN, total: n + lastSkipN });
      }
      st.ok = (st.ok || 0) + 1;
      st.tries = 0;
      st.idx++;
      setBatchState(st);
      markBusy(false);
      var pnote = r.failN ? ('  ⚠️ ' + r.failN + ' 张没下到（该节共 ' + ((r.okN || 0) + r.failN) + ' 张）') : '';
      if (lastSkipN) pnote += '  ⚠️ ' + lastSkipN + ' 张解码失败已跳过（该节应 ' + (n + lastSkipN) + ' 页）';
      say('[' + st.idx + '/' + st.total + '] 完成 ' + n + ' 页 → ' + nm + '.pdf' + pnote);
      await sleep(1200);
      return batchStep();
    } catch (e) {
      markBusy(false);
      if (st.tries < 2) {
        say('[' + (st.idx + 1) + '/' + st.total + '] 抓取失败：' + ((e && e.message) || e) + '\n重试一次…');
        setBatchState(st);
        await sleep(2500);
        return batchStep();
      }
      st.fail = (st.fail || 0) + 1;
      st.failed = st.failed || [];
      st.failed.push({ kid: cur.kid, name: cur.name, type: 'collect_error', err: String((e && e.message) || e) });
      st.tries = 0;
      st.idx++;
      setBatchState(st);
      say('[' + st.idx + '/' + st.total + '] 两次都失败，记失败并跳过');
      await sleep(1200);
      return batchStep();
    }
  }

  /* 页面重载后续跑 */
  function resumeBatchIfNeeded() {
    var st = batchState();
    if (!st || !st.running) return;
    setTimeout(function () {
      say('继续上次的批量：第 ' + (st.idx + 1) + '/' + st.total + ' 节…');
      batchStep();
    }, 4000);
  }

  async function grabDeep() {
    if (busyLocked()) { say('上一个任务还没结束，稍等一下～'); return; }
    markBusy(true);
    try {
      say('正在穿透扫描全部层级…');
      await sleep(60);
      var pre = deepImages(400);
      if (pre.length < 3) {
        say('只看到 ' + pre.length + ' 张，先滚动触发加载…');
        await primeScroll();
      }
      var list = deepImages(400);
      if (!list.length) {
        say('没找到可用大图。可能这页还没加载完，等几秒再点一次。');
        markBusy(false); return;
      }

      var g = {}, dirs = [];
      for (var i = 0; i < list.length; i++) {
        var k2 = dirOf(list[i].url);
        if (!g[k2]) { g[k2] = []; dirs.push(k2); }
        g[k2].push(list[i]);
      }
      dirs.sort(function (a, b) { return g[b].length - g[a].length; });

      var okN = 0, failN = 0, total = list.length, totalBytes = 0;
      var files = [];
      say('找到 ' + total + ' 张图（' + dirs.length + ' 组），开始下载…');


      for (var di = 0; di < dirs.length; di++) {
        var arr = g[dirs[di]].slice();
        arr.sort(function (a, b) { return urlNum(a.url) - urlNum(b.url); });
        var fname = dirs.length > 1 ? ('组' + (di + 1) + '_' + arr.length + '张') : null;
        if (arr.length) {
          var probe = await upgradeUrl(arr[0].url);
          if (probe.url !== arr[0].url) {
            for (var q = 0; q < arr.length; q++) {
              arr[q].url = arr[q].url.replace(/\/thumb\//, '/');
            }
            if (probe.blob) arr[0].blob = probe.blob;
            say('已切到原图清晰度（' + arr.length + ' 张）');
          }
        }
        for (var j = 0; j < arr.length; j++) {
          var it = arr[j];
          var nm = pad3(j + 1) + extOfUrl(it.url);
          try {
            var blob = it.blob || await gmGetRaw(it.url);
            if (!blob || blob.size < 1500) throw new Error('空文件');
            totalBytes += blob.size;
            files.push({ path: fname ? (fname + '/' + nm) : nm, blob: blob });
            okN++;
            say('下载中 ' + okN + '/' + total + '…');
          } catch (e) {
            failN++;
            say('第 ' + (j + 1) + ' 张失败：' + ((e && e.message) || '未知') + '\n继续下一张…');
          }
        }
      }

      if (!okN) { say('全部下载失败，可能是图片需要登录态或地址已失效。'); markBusy(false); return; }

      await sleep(60);

      /* 按体积分包，每包不超过 25MB：单包小，内存不会爆，打包瞬间完成 */
      var LIMIT = 25 * 1024 * 1024;
      var packs = [], cur = [], curB = 0;
      for (var f2 = 0; f2 < files.length; f2++) {
        var fb = files[f2];
        if (cur.length && curB + fb.blob.size > LIMIT) { packs.push(cur); cur = []; curB = 0; }
        cur.push(fb); curB += fb.blob.size;
      }
      if (cur.length) packs.push(cur);

      var base = pageName();
      for (var pi = 0; pi < packs.length; pi++) {
        var pk = packs[pi];
        say('打包 ' + (pi + 1) + '/' + packs.length + '（' + pk.length + ' 张）…');
        await sleep(50);
        var zip = new JSZip();
        for (var fj = 0; fj < pk.length; fj++) zip.file(pk[fj].path, pk[fj].blob);
        var blobOut = null;
        try {
          blobOut = await Promise.race([
            zip.generateAsync({ type: 'blob', compression: 'STORE' }, function (m) {
              say('打包 ' + (pi + 1) + '/' + packs.length + ' · ' + Math.round(m.percent) + '%');
            }),
            new Promise(function (_, rej) { setTimeout(function () { rej(new Error('打包超时')); }, 25000); })
          ]);
        } catch (e) {
          say('第 ' + (pi + 1) + ' 包超时，这包改成逐张下载…');
          for (var fk = 0; fk < pk.length; fk++) {
            saveBlob(pk[fk].blob, base + '_' + pk[fk].path.replace(/[\\/]/g, '_'));
            await sleep(320);
          }
          continue;
        }
        saveBlob(blobOut, base + (packs.length > 1 ? ('_part' + (pi + 1)) : '') + '.zip');
        await sleep(600);
      }

      cntEl.textContent = String(okN);
      say('完成：' + okN + ' 张，分 ' + packs.length + ' 个包已开始下载' + (failN ? '（失败 ' + failN + ' 张）' : '') + '\n去浏览器的下载文件夹取。');
    } catch (e) {
      say('出错：' + ((e && e.message) || e));
    }
    markBusy(false);
  }

  function buildUI() {
    if (UI) return;
    UI = el('div',
      'position:fixed;right:14px;bottom:14px;z-index:2147483000;width:252px;' +
      'background:#FCFCFA;border:1px solid #E4E4DF;border-radius:14px;' +
      'box-shadow:0 6px 26px rgba(0,0,0,.13);font:13px/1.55 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif;' +
      'color:#37352F;overflow:hidden;');

    var head = el('div',
      'display:flex;align-items:center;gap:6px;padding:10px 12px;background:#F4F6F2;' +
      'border-bottom:1px solid #E9E9E4;cursor:pointer;user-select:none;');
    var dot = el('span', 'width:7px;height:7px;border-radius:50%;background:#2E7D5B;flex:0 0 auto;');
    var title = el('span', 'font-weight:700;font-size:12.5px;letter-spacing:.3px;flex:1;', '课件抓取');
    var verEl = el('span', 'font-size:9.5px;color:#9AA79F;margin-left:5px;font-weight:400;', 'v' + VERSION + ' · sig');
    cntEl = el('span', 'font-size:11.5px;color:#7A8B80;font-variant-numeric:tabular-nums;', '0');
    head.appendChild(dot); head.appendChild(title);
    head.appendChild(verEl); head.appendChild(cntEl);

    var body = el('div', 'padding:10px 12px 12px;');

    infoEl = el('div', 'font-size:11.5px;color:#7A7A72;margin-bottom:9px;line-height:1.6;', '正在扫描…');

    var rowD = el('div', 'margin-bottom:7px;');
    btnDeep = el('button',
      'width:100%;padding:11px 0;border-radius:10px;border:none;background:#2E7D5B;color:#fff;' +
      'font-family:inherit;font-size:13px;font-weight:700;cursor:pointer;letter-spacing:.3px;',
      '下载本节 PDF（推荐）');
    rowD.appendChild(btnDeep);

    var rowB = el('div', 'margin-bottom:7px;');
    btnBatch = el('button',
      'width:100%;padding:9px 0;border-radius:10px;border:1px solid #CFE0D6;background:#EDF5F0;color:#2E7D5B;' +
      'font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;',
      '整章自动跑（会挨个点目录）');
    rowB.appendChild(btnBatch);

    var rowB2 = el('div', 'margin-bottom:7px;');
    btnTrial = el('button',
      'width:100%;padding:6px 0;border-radius:10px;border:1px solid #EADFC8;background:#FFFCF3;color:#8A6D3B;' +
      'font-family:inherit;font-size:11.5px;font-weight:700;cursor:pointer;',
      '试跑前 3 节（先验通不通）');
    rowB2.appendChild(btnTrial);

    var row0 = el('div', 'margin-bottom:7px;');
    btnAuto = el('button', btnCss(false), '翻页采集（旧）');
    row0.appendChild(btnAuto);

    var row1 = el('div', 'display:flex;gap:6px;margin-bottom:6px;');
    btnZip = el('button', btnCss(true), '打包 ZIP');
    btnHtml = el('button', btnCss(false), '生成 HTML');
    row1.appendChild(btnZip); row1.appendChild(btnHtml);

    var row2 = el('div', 'display:flex;gap:6px;');
    btnTxt = el('button', btnCss(false), '导出文字');
    btnClear = el('button', btnCss(false), '清空');
    row2.appendChild(btnTxt); row2.appendChild(btnClear);

    btnPdf = el('button', btnCss(true), '下载 PDF 原件');
    btnPdf.style.width = '100%';
    btnPdf.style.marginTop = '6px';
    btnPdf.style.display = 'none';

    btnDiag = el('button', btnCss(false), '这页是什么？（诊断）');
    btnDiag.style.width = '100%';
    btnDiag.style.marginTop = '6px';
    btnDiag.style.fontSize = '11.5px';

    msgEl = el('div', 'font-size:11px;color:#8A8A82;margin-top:9px;line-height:1.6;white-space:pre-wrap;user-select:text;',
      '点「下载本节 PDF」：穿透所有层取原图，合成一份 PDF 给你。');

    body.appendChild(infoEl);
    body.appendChild(rowD);
    body.appendChild(rowB);
    body.appendChild(rowB2);
    body.appendChild(row0);
    body.appendChild(row1);
    body.appendChild(row2);
    body.appendChild(btnPdf);
    body.appendChild(btnDiag);
    body.appendChild(msgEl);
    UI.appendChild(head);
    UI.appendChild(body);
    document.body.appendChild(UI);

    var collapsed = false;
    head.addEventListener('click', function () {
      collapsed = !collapsed;
      body.style.display = collapsed ? 'none' : 'block';
    });

    btnDeep.addEventListener('click', function () { grabDeepPdf(); });
    btnBatch.addEventListener('click', function () { runBatch(); });
    btnTrial.addEventListener('click', function () { runBatch(3); });
    btnAuto.addEventListener('click', function () { autoRun(); });
    btnZip.addEventListener('click', function () { runExport('zip'); });
    btnHtml.addEventListener('click', function () { runExport('html'); });
    btnTxt.addEventListener('click', function () { exportText(); });
    btnPdf.addEventListener('click', function () { downloadPdf(); });
    btnDiag.addEventListener('click', function () { diagnose(); });
    btnClear.addEventListener('click', function () {
      store.clear(); order.length = 0; blobs.clear(); netPdf.clear(); scanDom(); render();
      say('已清空，重新攒。');
    });

    render();
  }

  function btnCss(primary) {
    return 'flex:1;padding:8px 0;border-radius:9px;font-family:inherit;font-size:12px;cursor:pointer;' +
      (primary
        ? 'border:none;background:#2E7D5B;color:#fff;font-weight:600;'
        : 'border:1px solid #DEDED8;background:#fff;color:#4A4A44;');
  }

  function say(t) { if (msgEl) msgEl.textContent = t; }

  function render() {
    if (!cntEl) return;
    cntEl.textContent = order.length + ' 张';
    var pdfs = netPdf.size;
    var canvasN = document.querySelectorAll('canvas').length;
    var parts = ['图片 ' + order.length + ' 张'];
    if (pdfs) parts.push('PDF 线索 ' + pdfs + ' 条');
    if (canvasN) parts.push('canvas ' + canvasN + ' 块');
    infoEl.textContent = parts.join(' · ');
    if (btnPdf) btnPdf.style.display = pdfs ? 'block' : 'none';
    if (!order.length && canvasN) {
      var cvOk = !!canvasSig(findSlideCanvas() || document.querySelector('canvas'));
      infoEl.textContent = parts.join(' · ') + (cvOk
        ? '\n这页是画布画的，点「一键抓完整节」可以直接截，不用 Ctrl+P。'
        : (pdfs
          ? '\n画布读不了，直接点下面「下载 PDF 原件」。'
          : '\n画布读不了，只能 Ctrl+P 存 PDF。'));
    }
  }

  /* ---------------- 消息合并 ---------------- */
  window.addEventListener('message', function (ev) {
    var d = ev.data;
    if (!d || d.__cxgrab !== 1) return;
    if (!/chaoxing\.(com|cn)$/.test((ev.origin || '').replace(/^https?:\/\//, '')) && ev.origin !== 'null') {
      // 子域也算，放宽处理
    }
    if (Array.isArray(d.urls)) {
      d.urls.forEach(function (u) {
        var k = keyOf(u);
        if (k && !store.has(k)) { store.set(k, { url: u }); order.push(k); }
      });
    }
    if (Array.isArray(d.net)) d.net.forEach(function (u) { netPdf.add(u); });
    render();
  });

  /* ---------------- 下载 ---------------- */
  function gmGet(url) {
    var p = new Promise(function (resolve, reject) {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({
          method: 'GET', url: url, responseType: 'blob', timeout: 30000,
          onload: function (r) {
            if ((r.status >= 200 && r.status < 300) || r.status === 0) resolve(r.response);
            else reject(new Error('HTTP ' + r.status));
          },
          onerror: function () { reject(new Error('网络错误')); },
          ontimeout: function () { reject(new Error('超时')); }
        });
      } else {
        fetch(url).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.blob();
        }).then(resolve, reject);
      }
    });
    return Promise.race([p, new Promise(function (_, rej) {
      setTimeout(function () { rej(new Error('超时')); }, 12000);
    })]);
  }

  function extOf(blob, url) {
    var t = (blob && blob.type) || '';
    if (/png/i.test(t)) return '.png';
    if (/jpe?g/i.test(t)) return '.jpg';
    if (/webp/i.test(t)) return '.webp';
    if (/gif/i.test(t)) return '.gif';
    var m = String(url).match(/\.(png|jpe?g|webp|gif)(\?|$)/i);
    return m ? '.' + m[1].toLowerCase().replace('jpeg', 'jpg') : '.jpg';
  }

  function pad3(n) { return String(n).padStart(3, '0'); }

  function saveBlob(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }

  function pageName() {
    var t = (document.title || '').trim().replace(/[_—|]+/g, '-').replace(/\s+/g, ' ');
    t = t.replace(/[\\/:*?"<>|\r\n]/g, '').slice(0, 48);
    var d = new Date();
    var stamp = d.getFullYear() + pad3(d.getMonth() + 1).slice(1) + pad3(d.getDate()).slice(1);
    return (t || '学习通课件') + '-' + stamp;
  }

  async function ensureBlobs() {
    var list = order.slice();
    var fail = [];
    for (var i = 0; i < list.length; i++) {
      var k = list[i];
      if (blobs.has(k)) continue;
      var url = store.get(k).url;
      if (/^data:/i.test(url)) {
        var b0 = dataURLToBlob(url);
        if (b0 && b0.size > 0) { blobs.set(k, b0); continue; }
      }
      say('下载中 ' + (i + 1) + ' / ' + list.length + ' …');
      try {
        var b = await gmGet(url);
        if (b && b.size > 0) blobs.set(k, b);
        else fail.push(url);
      } catch (e) {
        fail.push(url);
      }
    }
    say('下载完成：成功 ' + blobs.size + ' 张' + (fail.length ? '，失败 ' + fail.length + ' 张' : ''));
    return fail;
  }

  async function autoRun() {
    if (busyLocked()) return;

    // 1) 图片型幻灯片
    var hasImg = !!findSlideImg();
    // 2) canvas 型（学习通很多课件是 PDF 画在画布上）
    var hasCv = !hasImg && !!findSlideCanvas() && !!canvasSig(findSlideCanvas());
    var bgSlide = (!hasImg && !hasCv) ? findBgSlide() : null;
    var hasBg = !!bgSlide;
    var hasSvg = !hasImg && !hasCv && !!findSlideSvg();

    // 3) 这节是 PDF 课件（没有图也没有可读画布，但网络上见过 pdf）→ 整份下下来最省事
    if (!hasImg && !hasCv && !hasBg && !hasSvg && netPdf.size) {
      say('这节是 PDF 课件，直接下整份…');
      await downloadPdf();
      return;
    }

    markBusy(true);
    btnAuto.disabled = true;
    btnAuto.textContent = '正在抓…';
    var setTxt = function (t) { btnAuto.textContent = t; };

    try {
      var img = findSlideImg();
      if (!img && hasCv) {
        // ---- canvas 模式 ----
        say('这是画布型课件，自动翻页中，鼠标先别动…');
        var rcv = await autoCollectCanvas(function (n, info) {
          say('已收 ' + n + ' 页' + (info ? '（' + info + '）' : ''));
          setTxt('抓取中 ' + n + ' 页');
        });
        if (rcv.reason === 'tainted') {
          say('画布被浏览器禁止读取（跨域保护），抓不了。\n改用 Ctrl+P 打印成 PDF，或用「下载 PDF 原件」。');
          return;
        }
        if (!order.length) {
          say('画布读到了但没截到内容，试试先用滚轮翻一页再点。');
          return;
        }
        say(rcv.reason === 'end'
          ? '翻到最后一页了，共 ' + order.length + ' 页。'
          : '收了 ' + order.length + ' 页（可能没翻到底）。');
      } else if (hasSvg) {
        var sv0 = findSlideSvg();
        var sz0 = svgSize(sv0);
        var sb0 = findScrollBox();
        var rect0 = sv0 ? sv0.getBoundingClientRect() : { height: 400 };
        var vis0 = sb0 ? Math.min(sb0.clientHeight, rect0.height) : Math.min(rect0.height, window.innerHeight * 0.8);
        if (sz0.h > vis0 * 1.6) {
          say('这是一整张超长矢量图，正在按屏切块…');
          var rlg = await autoCollectSvgLong(function (n, info) {
            say('已切 ' + n + ' 块' + (info ? '（' + info + '）' : ''));
            setTxt('切块中 ' + n + ' 块');
          });
          if (!order.length) { say('切块失败，SVG 可能超出了渲染上限。'); return; }
          say('切完了，共 ' + order.length + ' 块，正在打包…');
          markBusy(false);
          btnAuto.disabled = false;
          btnAuto.textContent = '一键抓完整节';
          return await runExport('zip');
        }
        say('这是矢量(SVG)课件，自动翻页中，鼠标先别动…');
        var rsv = await autoCollectSvg(function (n, info) {
          say('已收 ' + n + ' 页' + (info ? '（' + info + '）' : ''));
          setTxt('抓取中 ' + n + ' 页');
        });
        if (!order.length) { say('SVG 找到了但转图失败，先手动翻一页再点。'); return; }
        say(rsv.reason === 'end'
          ? '翻到最后一页了，共 ' + order.length + ' 页。'
          : '收了 ' + order.length + ' 页（可能没翻到底）。');
      } else if (hasBg) {
        say('这是背景图课件，自动翻页中，鼠标先别动…');
        var rbg = await autoCollectBg(function (n, info) {
          say('已收 ' + n + ' 页' + (info ? '（' + info + '）' : ''));
          setTxt('抓取中 ' + n + ' 页');
        });
        if (!order.length) { say('背景图读到了但没截到，先手动翻一页再点。'); return; }
        say(rbg.reason === 'end'
          ? '翻到最后一页了，共 ' + order.length + ' 页。'
          : '收了 ' + order.length + ' 页（可能没翻到底）。');
      } else if (img) {
        say('自动翻页中，鼠标先别动…');
        var res = await autoCollect(function (n, info) {
          say('已收 ' + n + ' 张' + (info ? '（' + info + '）' : ''));
          setTxt('抓取中 ' + n + ' 张');
        });
        if (!order.length) {
          say('没抓到图。这页可能是 canvas，用「下载 PDF 原件」或 Ctrl+P。');
          return;
        }
        say(res.reason === 'end'
          ? '翻到最后一页了，共 ' + order.length + ' 张。'
          : '收了 ' + order.length + ' 张（可能没翻到底）。');
      } else {
        var frames = [];
        var fl = document.querySelectorAll('iframe');
        for (var i = 0; i < fl.length; i++) frames.push(fl[i]);
        if (!frames.length) { say('这页没找到课件图和翻页按钮。'); return; }

        var done = false, lastN = 0;
        var onMsg = function (ev) {
          var d = ev.data;
          if (!d) return;
          if (d.__cxgrab_cmd === 'progress') {
            lastN = d.n || lastN;
            say('子页面自动翻页：已收 ' + lastN + ' 张');
            setTxt('抓取中 ' + lastN + ' 张');
          } else if (d.__cxgrab_cmd === 'done') {
            done = true;
          } else if (d.__cxgrab_cmd === 'error') {
            done = true;
            say('子页面出错：' + d.msg);
          }
        };
        window.addEventListener('message', onMsg);
        frames.forEach(function (f) {
          try { f.contentWindow.postMessage({ __cxgrab_cmd: 'auto' }, '*'); } catch (e) {}
        });
        var t0 = Date.now();
        while (!done && Date.now() - t0 < 240000) { await sleep(400); }
        window.removeEventListener('message', onMsg);
        if (!order.length) { say('子页面没交出图片，可能它不是图片型课件。'); return; }
        say('收到 ' + order.length + ' 张。');
      }
    } catch (e) {
      say('自动抓取出错：' + (e && e.message ? e.message : e));
    } finally {
      markBusy(false);
      btnAuto.disabled = false;
      btnAuto.textContent = '一键抓完整节';
      render();
    }

    if (order.length) {
      await runExport('zip');
    }
  }

  async function runExport(kind) {
    if (busyLocked()) return;
    if (!order.length) { say('还没抓到图。先在课件里翻几页，等右上角数字涨起来。'); return; }
    markBusy(true);
    try {
      var fail = await ensureBlobs();
      var name = pageName();
      if (kind === 'zip') {
        if (typeof JSZip === 'undefined') { say('JSZip 没加载上（可能 CDN 被拦）。刷新页面再试，或改用「生成 HTML」。'); return; }
        say('打包中…');
        var zip = new JSZip();
        var folder = zip.folder(name);
        var idx = 0;
        order.forEach(function (k) {
          var b = blobs.get(k);
          if (!b) return;
          idx++;
          folder.file(pad3(idx) + extOf(b, store.get(k).url), b);
        });
        var out = await zip.generateAsync({ type: 'blob' }, function (m) {
          say('打包中 ' + Math.round(m.percent) + '%');
        });
        saveBlob(out, name + '.zip');
        say('ZIP 已导出（' + idx + ' 张）' + (fail.length ? '，失败 ' + fail.length + ' 张' : ''));
      } else {
        say('生成 HTML…');
        var parts = [];
        var idx2 = 0;
        order.forEach(function (k) {
          var b = blobs.get(k);
          if (!b) return;
          idx2++;
          parts.push(b);
        });
        var dataUrls = await Promise.all(parts.map(function (b) {
          return new Promise(function (res) {
            var fr = new FileReader();
            fr.onload = function () { res(fr.result); };
            fr.onerror = function () { res(''); };
            fr.readAsDataURL(b);
          });
        }));
        var html = '<!doctype html><meta charset="utf-8"><title>' + name + '</title>' +
          '<style>body{margin:0;background:#fff;font-family:sans-serif}' +
          'img{display:block;width:100%;max-width:900px;margin:0 auto 10px;}' +
          '@media print{img{page-break-after:always;max-width:100%;margin:0}}</style>' +
          dataUrls.filter(Boolean).map(function (u, i) {
            return '<img src="' + u + '" alt="' + (i + 1) + '">';
          }).join('');
        saveBlob(new Blob([html], { type: 'text/html;charset=utf-8' }), name + '.html');
        say('HTML 已导出（' + idx2 + ' 张）。用浏览器打开后 Ctrl+P 选「另存为 PDF」就能得到整本 PDF。');
      }
    } catch (e) {
      say('出错了：' + (e && e.message ? e.message : e));
    } finally {
      markBusy(false);
      render();
    }
  }

  function exportText() {
    var keep = UI ? UI.style.display : null;
    if (UI) UI.style.display = 'none';
    var box = document.querySelector('.con, #content, .doc-content, .content, article');
    var txt = (box && box.innerText) ? box.innerText : document.body.innerText;
    if (UI) UI.style.display = keep || '';
    txt = String(txt || '').replace(/\n{3,}/g, '\n\n').trim();
    if (txt.length < 20) { say('这页几乎没有可复制的文字（多半是图片课件），用 ZIP 或 HTML。'); return; }
    saveBlob(new Blob([txt], { type: 'text/plain;charset=utf-8' }), pageName() + '.txt');
    say('文字已导出，共 ' + txt.length + ' 字。');
  }

  function pdfCandidate() {
    var arr = Array.from(netPdf);
    for (var i = 0; i < arr.length; i++) {
      if (/\.pdf(\?|$)/i.test(arr[i])) return arr[i];
    }
    return arr[0] || '';
  }

  async function downloadPdf() {
    if (busyLocked()) { say('上一个任务还没结束，等它跑完再点（卡住就刷新页面）。'); return; }
    var u = pdfCandidate();
    if (!u) { say('没找到 PDF 地址。'); return; }
    markBusy(true);
    say('PDF 地址：\n' + String(u).slice(0, 120) + '\n正在取…');
    try {
      var full = new URL(u, location.href).href;
      var b = await gmGet(full);
      if (!b || !b.size) throw new Error('拿到空文件（可能是登录态失效或需要 referer）');
      saveBlob(b, pageName() + '.pdf');
      say('PDF 已保存（' + Math.max(1, Math.round(b.size / 1024)) + ' KB）。');
    } catch (e) {
      say('PDF 没取下来：' + (e && e.message ? e.message : e));
    } finally {
      markBusy(false);
    }
  }

  /* 把页面上所有可能承载课件画面的东西都翻出来（不管域名，blob/data 也算） */
  function scanSources() {
    var out = [];
    var seen = {};
    var docs = allDocs();
    for (var d = 0; d < docs.length; d++) {
      var doc = docs[d];
      var win = doc.defaultView || window;
      var tag = d === 0 ? '' : '[框' + d + '] ';

      var imgs = doc.querySelectorAll('img');
      for (var i = 0; i < imgs.length; i++) {
        var im = imgs[i];
        var s = im.currentSrc || im.src || '';
        if (!s) continue;
        var r = im.getBoundingClientRect();
        if (r.width < 120 && r.height < 120) continue;
        var kk = 'i' + s;
        if (seen[kk]) continue;
        seen[kk] = 1;
        out.push(tag + '图 ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' ' + s.slice(0, 54));
      }

      var els = doc.querySelectorAll('div,section,span,li,a,td');
      var cap = Math.min(els.length, 2500);
      for (var j = 0; j < cap; j++) {
        var bg = '';
        try { bg = win.getComputedStyle(els[j]).backgroundImage || ''; } catch (e) {}
        if (!bg || bg === 'none') continue;
        var m = bg.match(/url\(["']?(.*?)["']?\)/);
        if (!m || !m[1]) continue;
        var u = m[1];
        if (seen['b' + u]) continue;
        seen['b' + u] = 1;
        var rr = els[j].getBoundingClientRect();
        if (rr.width < 120 && rr.height < 120) continue;
        out.push(tag + '背景 ' + Math.round(rr.width) + 'x' + Math.round(rr.height) + ' ' + u.slice(0, 54));
      }

      var sImgs = doc.querySelectorAll('svg image');
      for (var k = 0; k < sImgs.length; k++) {
        var h = sImgs[k].getAttribute('xlink:href') || sImgs[k].getAttribute('href') || '';
        if (!h || seen['s' + h]) continue;
        seen['s' + h] = 1;
        out.push(tag + 'SVG图 ' + h.slice(0, 54));
      }

      var obs = doc.querySelectorAll('object,embed');
      for (var o = 0; o < obs.length; o++) {
        var dv = obs[o].getAttribute('data') || obs[o].getAttribute('src') || '';
        if (!dv || seen['o' + dv]) continue;
        seen['o' + dv] = 1;
        out.push(tag + '嵌入 ' + dv.slice(0, 54));
      }
    }
    return out;
  }

  async function diagnose() {
    var out = [];
    out.push('【这页到底是什么】');
    var dImg = findSlideImg(), dCv = findSlideCanvas(), dSvg = findSlideSvg(), dBg = findBgSlide();
    if (dImg) out.push('· 图片型，' + Math.round(dImg.getBoundingClientRect().width) + 'px 宽');
    if (dCv) out.push('· 画布型，' + Math.round(dCv.getBoundingClientRect().width) + 'px 宽');
    if (dSvg) {
      var sz = svgSize(dSvg);
      var rr = dSvg.getBoundingClientRect();
      out.push('· SVG矢量型，画布 ' + sz.w + ' × ' + sz.h + '，可视 ' + Math.round(rr.width) + ' × ' + Math.round(rr.height));
    }
    if (dBg) out.push('· 背景图型，' + String(dBg.url).slice(0, 40));
    if (!dImg && !dCv && !dSvg && !dBg) out.push('· 四种都没认出来');

    var sb = findScrollBox();
    out.push('· 可滚动区：' + (sb ? '能滚 ' + (sb.scrollHeight - sb.clientHeight) + 'px（内容高 ' + sb.scrollHeight + '）' : '没有'));
    out.push('· 页码：' + (pageInfo() || '没认出来') + ' · 翻页按钮：' + (findNextBtn() ? '有' : '没有'));
    out.push('———— 细节 ————');
    out.push('页面：' + String(document.title || '').slice(0, 28));
    out.push('地址：' + location.host + location.pathname.slice(0, 34));

    var docs = allDocs();
    out.push('可读文档：' + docs.length + ' 个（同源 iframe ' + (docs.length - 1) + ' 个）');
    for (var di = 0; di < docs.length; di++) {
      var d = docs[di];
      var cvs = d.querySelectorAll('canvas');
      var okN = 0;
      for (var i = 0; i < cvs.length; i++) {
        if (cvs[i].getBoundingClientRect().width < 60) continue;
        if (canvasSig(cvs[i])) okN++;
      }
      out.push('  [' + (di === 0 ? '顶层' : '同源框架' + di) + '] 画布 ' + cvs.length +
        '（能读 ' + okN + '）· 图片 ' + d.querySelectorAll('img').length);
    }

    /* 尺寸分布：宽高比阈值必须靠真实数据定，不能靠猜。
       真机跑一节，点这里看分布，再决定要不要加 ratio 过滤、阈值取多少。 */
    var allIm = deepImages(400);
    if (allIm.length) {
      out.push('———— 大图尺寸（共 ' + allIm.length + ' 张）————');
      for (var ai = 0; ai < allIm.length && ai < 30; ai++) {
        var aw = allIm[ai].naturalWidth || 0, ah = allIm[ai].naturalHeight || 0;
        var ar = ah ? (aw / ah).toFixed(2) : '?';
        out.push('  ' + (ai + 1) + '. ' + aw + '×' + ah + '  比 ' + ar + '  ' +
          hashOf(dirOf(allIm[ai].currentSrc || allIm[ai].src || '')));
      }
      if (allIm.length > 30) out.push('  …还有 ' + (allIm.length - 30) + ' 张');
    }

    var bigImg = findSlideImg();
    out.push('本层课件图：' + (bigImg
      ? '有，' + Math.round(bigImg.getBoundingClientRect().width) + 'px 宽'
      : '没有'));
    var bigCv = findSlideCanvas();
    out.push('本层课件画布：' + (bigCv
      ? Math.round(bigCv.getBoundingClientRect().width) + 'px 宽，' + (canvasSig(bigCv) ? '能读' : '读不了')
      : '没有'));

    var bigSvg = findSlideSvg();
    var pdl = Array.from(netPdf);
    out.push('PDF 线索：' + pdl.length + ' 条');
    for (var pi = 0; pi < pdl.length && pi < 3; pi++) out.push('  · ' + String(pdl[pi]).slice(0, 80));

    out.push('本层SVG：' + (bigSvg
      ? Math.round(bigSvg.getBoundingClientRect().width) + 'px 宽，内容 ' + (bigSvg.innerHTML || '').length + ' 字符'
      : '没有'));

    var nb = findNextBtn();
    out.push('翻页按钮：' + (nb ? '有「' + String(nb.textContent || nb.id || '').trim().slice(0, 12) + '」' : '没找到'));
    out.push('页码文字：' + (pageInfo() || '没认出来'));

    var fl = document.querySelectorAll('iframe');
    out.push('子框架：' + fl.length + ' 个');
    for (var f = 0; f < fl.length; f++) {
      var src = fl[f].getAttribute('src') || '(动态生成，无 src)';
      var acc = false;
      try { acc = !!(fl[f].contentDocument && fl[f].contentDocument.body); } catch (e) {}
      out.push('  · ' + (acc ? '同源' : '跨域') + ' ' + src.slice(0, 72));
    }

    var srcs = scanSources();
    out.push('');
    out.push('图像来源（前 10 条）：');
    if (!srcs.length) out.push('  （一个都没扫到）');
    for (var q = 0; q < srcs.length && q < 10; q++) out.push('  · ' + srcs[q]);
    say(out.join('\n') + '\n\n正在问子框架…');

    if (!fl.length) return;

    var got = [];
    var onMsg = function (ev) {
      var dd = ev.data;
      if (dd && dd.__cxgrab_cmd === 'diagres' && dd.info) got.push(dd.info);
    };
    window.addEventListener('message', onMsg);
    for (var g = 0; g < fl.length; g++) {
      try { fl[g].contentWindow.postMessage({ __cxgrab_cmd: 'diag' }, '*'); } catch (e) {}
    }
    await sleep(1500);
    window.removeEventListener('message', onMsg);

    if (!got.length) {
      out.push('');
      out.push('框架没回报（框架里可能没跑到脚本，或被跨域挡住）');
    } else {
      got.forEach(function (g, idx) {
        out.push('');
        out.push('── 框架' + (idx + 1) + ' 内部 ──');
        out.push(g.url);
        out.push('画布 ' + g.canvas + ' 个（能读 ' + g.canvasOk + '，最宽 ' + g.canvasW + 'px）');
        out.push('图片 ' + g.img + ' 个' + (g.bigImg ? '，大图 ' + g.bigImg + 'px' : '，没有大图'));
        out.push('页码 ' + (g.page || '无') + ' · 下一页按钮 ' + (g.next ? '有' : '无'));
      });
    }
    say(out.join('\n'));
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    buildUI();
    startCollecting();
    render();
    resumeBatchIfNeeded();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
