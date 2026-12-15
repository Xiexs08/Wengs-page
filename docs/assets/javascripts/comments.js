/* ==========================================================================
   Wengs Page 评论区
   使用 giscus 将评论保存到 GitHub Discussions。

   启用步骤：
   1. 仓库 Settings -> Features -> 勾选 Discussions；
   2. 访问 https://github.com/apps/giscus 安装 giscus，并授权当前仓库；
   3. 打开 https://giscus.app/zh-CN 填写仓库，选择分类（推荐 Announcements）；
   4. 把生成的 data-category-id 填到下面的 categoryId。
   ========================================================================== */

(function () {
  "use strict";

  var GISCUS = {
    repo: "Xiexs08/Wengs-page",
    repoId: "R_kgDOWT_W1w",
    category: "Announcements",
    categoryId: "",
    mapping: "pathname",
    strict: "0",
    reactionsEnabled: "1",
    inputPosition: "top",
    lang: "zh-CN"
  };

  function isHomePage(path) {
    var base = "/Wengs-page";
    return (
      path === "" ||
      path === "/" ||
      path === base ||
      path === base + "/index.html" ||
      path.endsWith("/404.html")
    );
  }

  function initComments() {
    var article = document.querySelector("article.md-content__inner");
    if (!article) return;

    var path = window.location.pathname.replace(/\/+$/, "");
    if (isHomePage(path)) return;

    var section = document.createElement("section");
    section.className = "weng-comments";
    section.setAttribute("aria-label", "评论与讨论");

    var head = document.createElement("div");
    head.className = "weng-comments__head";

    var title = document.createElement("h2");
    title.className = "weng-comments__title";
    title.textContent = "评论与讨论";

    var meta = document.createElement("span");
    meta.className = "weng-comments__meta";
    meta.innerHTML = '本页阅读 <span id="busuanzi_value_page_pv">—</span>';

    head.appendChild(title);
    head.appendChild(meta);

    var hint = document.createElement("p");
    hint.className = "weng-comments__hint";
    hint.textContent = "欢迎在下方留言。评论由 GitHub Discussions 提供支持。";

    var mount = document.createElement("div");
    mount.className = "weng-comments__mount";

    section.appendChild(head);
    section.appendChild(hint);
    section.appendChild(mount);
    article.appendChild(section);

    if (!GISCUS.categoryId) {
      var setup = document.createElement("div");
      setup.className = "weng-comments__setup";
      setup.textContent =
        "评论区正在配置中：启用 GitHub Discussions 并完成 giscus 绑定后，这里会自动显示评论框。";
      mount.appendChild(setup);
      return;
    }

    var script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-repo", GISCUS.repo);
    script.setAttribute("data-repo-id", GISCUS.repoId);
    script.setAttribute("data-category", GISCUS.category);
    script.setAttribute("data-category-id", GISCUS.categoryId);
    script.setAttribute("data-mapping", GISCUS.mapping);
    script.setAttribute("data-strict", GISCUS.strict);
    script.setAttribute("data-reactions-enabled", GISCUS.reactionsEnabled);
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", GISCUS.inputPosition);
    script.setAttribute("data-theme", "preferred_color_scheme");
    script.setAttribute("data-lang", GISCUS.lang);
    script.setAttribute("data-loading", "lazy");

    mount.appendChild(script);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initComments);
  } else {
    initComments();
  }
})();
