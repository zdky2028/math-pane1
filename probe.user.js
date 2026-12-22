// ==UserScript==
// @name         探针测试（用完就删）
// @namespace    https://zdky2028.github.io/
// @version      1.0
// @description  只做一件事：在页面左上角打一个红块，用来判断篡改猴到底有没有在跑
// @match        https://*.chaoxing.com/*
// @match        https://*.chaoxing.cn/*
// @match        https://*.edu.cn/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function () {
  var d = document.createElement('div');
  d.id = '__probe_ok__';
  d.textContent = '探针 OK · ' + location.host;
  d.style.cssText = 'position:fixed;left:8px;top:8px;z-index:2147483647;background:#E23D3D;color:#fff;' +
    'padding:10px 14px;font:15px/1.4 sans-serif;border-radius:8px;box-shadow:0 3px 12px rgba(0,0,0,.3)';
  (document.body || document.documentElement).appendChild(d);
})();
