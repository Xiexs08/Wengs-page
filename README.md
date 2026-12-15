# Wengs Page（温格斯页面）

> 生动地展现我的世界

个人文档站，使用 **MkDocs + Material for MkDocs** 构建，通过 GitHub Actions 自动发布到 GitHub Pages。

线上地址：<https://xiexs08.github.io/Wengs-page/>

## 当前版本

第一版已包含：

- 一级栏目：首页、ZJU相关、思想认知汇编、常用文案汇总、游戏、生活经验
- 站内搜索与文章目录
- 浅色 / 深色模式切换
- 评论区接入（giscus，待完成最后一步配置）
- 访问统计（Busuanzi，不蒜子）
- 自定义首页、栏目卡片、文章排版与移动端样式
- 示例文章与后续写作模板

## 本地预览

需要 Python 3.10 或更高版本。

```powershell
pip install -r requirements.txt
mkdocs serve
```

打开 <http://127.0.0.1:8000> 查看。

当前这台电脑也可以直接使用已安装的本地依赖：

```powershell
$env:PYTHONPATH = "$PWD\.python-packages"
E:\python\python.exe -m mkdocs serve
```

## 发布到 GitHub Pages

仓库已配置 `.github/workflows/deploy.yml`。把修改提交并推送到 `main` 分支后，GitHub Actions 会自动构建站点并发布。

第一次部署需要在仓库页面确认：

1. 打开仓库 **Settings → Pages**；
2. 在 **Build and deployment** 中选择 **Source: GitHub Actions**；
3. 回到 **Actions** 查看最近一次 `Deploy site to GitHub Pages` 是否成功。

## 评论区配置

评论区使用 giscus，评论存储在 GitHub Discussions 中。当前代码已经写好，还差最后的仓库配置：

1. 仓库 **Settings → Features** 勾选 **Discussions**；
2. 打开 <https://github.com/apps/giscus> 安装 giscus，并授权本仓库；
3. 打开 <https://giscus.app/zh-CN>，填写仓库 `Xiexs08/Wengs-page`，选择分类（推荐 `Announcements`）；
4. 把生成的 `data-category-id` 填入 `docs/assets/javascripts/comments.js` 中的 `categoryId`；
5. 重新构建并推送。

## 访问统计

统计脚本在 `docs/assets/javascripts/stats.js`，使用 Busuanzi 的公开服务，无需注册账号。首页显示本站总访问、本站访客和本页阅读，文章页评论区显示本页阅读。

在 `localhost` / `127.0.0.1` 本地预览时，Busuanzi 会把所有本地站点当作同一个域名统计，数字不是本站的真实数据，因此脚本在本地会显示 `—`；部署到 GitHub Pages 后会自动显示正式统计。第三方统计服务在部分网络环境下可能加载较慢或不可用；如果需要更稳定的统计，可以在 `mkdocs.yml` 中改用 Google Analytics 等方案。

## 目录结构

```text
.
├─ docs/
│  ├─ index.md                 # 首页
│  ├─ zju/                     # ZJU相关
│  ├─ thought/                 # 思想认知汇编
│  ├─ copywriting/             # 常用文案汇总
│  ├─ games/                   # 游戏
│  ├─ life/                    # 生活经验
│  └─ assets/
│     ├─ stylesheets/extra.css
│     └─ javascripts/
├─ .github/workflows/deploy.yml
├─ mkdocs.yml                  # 站点配置与导航
└─ requirements.txt
```

## 新增文章

1. 在对应栏目的目录下新建 `.md` 文件；
2. 在文件开头写标题和简介：

   ```markdown
   ---
   title: 文章标题
   description: 一句话简介
   ---

   # 文章标题

   正文……
   ```

3. 把新文章加到 `mkdocs.yml` 的 `nav` 中对应栏目下；
4. 本地运行 `mkdocs serve` 检查，再提交推送。

## 说明

课程信息、校园安排和考试方式会随学期变化，相关页面已标注“仅供参考”。发布前请确认内容中的个人信息、截图和链接是否需要打码或删除。
