/* ==========================================================================
   Wengs Page 访问统计
   使用 Busuanzi（不蒜子）免费计数服务，无需额外账号。
   页面中的这些元素会被脚本自动填入数据：
     #busuanzi_value_site_pv  本站总访问
     #busuanzi_value_site_uv  本站访客
     #busuanzi_value_page_pv  本页阅读
   ========================================================================== */

(function () {
  "use strict";

  function isLocalPreview() {
    var host = window.location.hostname;
    return host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "[::1]";
  }

  function initStats() {
    var nodes = document.querySelectorAll('[id^="busuanzi_value_"]');

    // 本地预览时 Busuanzi 会把 localhost 当作共享域名，显示的不是本站数据。
    if (isLocalPreview()) {
      nodes.forEach(function (node) {
        node.textContent = "—";
        node.title = "部署到线上后显示访问统计";
      });
      return;
    }

    if (window.__wengBusuanziLoaded) return;
    window.__wengBusuanziLoaded = true;

    var script = document.createElement("script");
    script.src = "https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js";
    script.async = true;
    script.referrerPolicy = "no-referrer-when-downgrade";
    document.body.appendChild(script);
  }

  if (document.readyState === "complete") {
    initStats();
  } else {
    document.addEventListener("DOMContentLoaded", initStats);
  }
})();
