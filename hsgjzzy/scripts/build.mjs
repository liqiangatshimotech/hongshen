import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const distDir = path.join(root, "dist");

const remoteImage = (id, w = 1400, h = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;

const assets = {
  hero: remoteImage("photo-1446776811953-b23d57bd21aa", 2400, 1200),
  building: remoteImage("photo-1497366754035-f200968a6e72", 1400, 900),
  campusA: remoteImage("photo-1562774053-701939374585", 1000, 760),
  campusB: remoteImage("photo-1607237138185-eedd9c632b0b", 1000, 760),
  campusC: remoteImage("photo-1541339907198-e08756dedf3f", 1000, 760),
  campusD: remoteImage("photo-1498243691581-b145c3f54a5a", 1000, 760),
  campusE: remoteImage("photo-1524995997946-a1c2e315a42f", 1000, 760),
  meeting: remoteImage("photo-1556761175-b413da4baf72", 1000, 680),
  lecture: remoteImage("photo-1523580494863-6f3031224c94", 1000, 680),
  students: remoteImage("photo-1523240795612-9a054b0db644", 1000, 680),
  news: remoteImage("photo-1509062522246-3755977927d7", 1000, 680),
  library: remoteImage("photo-1519452575417-564c1401ecc0", 1200, 800)
};

const site = {
  title: "弘晟国际教育咨询有限公司",
  shortTitle: "弘晟国际",
  subtitle: "让世界名校触手可及",
  description:
    "弘晟国际教育咨询有限公司，专注于为全球怀揣梦想的人士铺设通往卓越学术殿堂的坚实桥梁。",
  phone: "135-2080-5602",
  rawPhone: "13520805602",
  email: "hongsheng@hsgj-edu.com",
  address: "北京市朝阳区东三环中路5号楼C座508",
  icp: "京ICP备2021001457号-1",
  police: "京公网安备 11010502051722号"
};

const statCards = [
  ["合作院校", "50+", "ti-building-bank"],
  ["服务学员", "1500+", "ti-user-check"],
  ["成功案例", "1100+", "ti-school"],
  ["学员满意度", "97%", "ti-thumb-up"]
];

const countries = [
  {
    name: "法国院校",
    desc: "优质公立与高商科",
    path: "/nr/4.html",
    icon: "ti-tower",
    body:
      "法国院校体系兼具商科、管理与艺术优势，适合关注国际商业实践、品牌管理和跨文化学习体验的学员。"
  },
  {
    name: "英国院校",
    desc: "G5精英名校资源",
    path: "/nr/1.html",
    icon: "ti-building-castle",
    body:
      "英国教育体系历史悠久，硕博培养强调研究方法、学术写作与全球视野，适合希望提升学术履历与国际背景的学员。"
  },
  {
    name: "美国院校",
    desc: "世界TOP名校直通",
    path: "/nr/3.html",
    icon: "ti-statue-liberty",
    body:
      "美国院校项目注重管理实践、创新能力和职业网络，适合企业管理者、创业者及希望拓展海外学习路径的学员。"
  },
  {
    name: "西班牙院校",
    desc: "公立大学免学费",
    path: "/nr/2.html",
    icon: "ti-building-monument",
    body:
      "西班牙院校兼具欧洲公立大学资源与灵活培养方式，在商科、教育、心理与医疗管理等方向具有良好选择空间。"
  },
  {
    name: "德国院校",
    desc: "工科强国优质资源",
    path: "/nr/5.html",
    icon: "ti-building-arch",
    body:
      "德国教育资源以严谨学术、工程技术和应用研究见长，适合关注理工、管理与产业实践结合的学员。"
  }
];

const projectImages = [
  assets.campusA,
  assets.campusB,
  assets.campusC,
  assets.campusD,
  assets.campusE,
  assets.building
];

// 项目数据：统一从 content.json 读取（官网/学生端/后台共用唯一数据源）
const content = JSON.parse(
  fs.readFileSync(path.join(root, "content.json"), "utf8")
);
const projects = content.projects.map((p) => ({
  ...p,
  path: `/product_detail/${p.id}.html`,
  image: p.image || projectImages[(p.id - 1) % projectImages.length],
  highlights: Array.isArray(p.highlights) ? p.highlights : String(p.highlights || "").split(/[、,，]/).filter(Boolean)
}));


const categories = [
  { path: "/products/1.html", title: "全部院校", type: "all", filter: () => true },
  { path: "/products.html", title: "博士项目", type: "博士", filter: p => p.degree === "博士" },
  { path: "/products/2.html", title: "博士", type: "博士", filter: p => p.degree === "博士" },
  { path: "/products/4.html", title: "DBA", type: "博士", filter: p => p.degree === "博士" && p.category === "DBA" },
  { path: "/products/5.html", title: "金融", type: "博士", filter: p => p.degree === "博士" && p.category === "金融" },
  { path: "/products/6.html", title: "人工智能&大数据类", type: "博士", filter: p => p.degree === "博士" && p.category === "人工智能&大数据类" },
  { path: "/products/7.html", title: "心理学", type: "博士", filter: p => p.degree === "博士" && p.category === "心理学" },
  { path: "/products/8.html", title: "医疗管理", type: "博士", filter: p => p.degree === "博士" && p.category === "医疗管理" },
  { path: "/products/9.html", title: "教育与艺术", type: "博士", filter: p => p.degree === "博士" && p.category === "教育与艺术" },
  { path: "/products1.html", title: "硕士项目", type: "硕士", filter: p => p.degree === "硕士" },
  { path: "/products/3.html", title: "硕士", type: "硕士", filter: p => p.degree === "硕士" },
  { path: "/products/10.html", title: "MBA", type: "硕士", filter: p => p.degree === "硕士" && p.category === "MBA" },
  { path: "/products/11.html", title: "金融", type: "硕士", filter: p => p.degree === "硕士" && p.category === "金融" },
  { path: "/products/12.html", title: "人工智能&大数据类", type: "硕士", filter: p => p.degree === "硕士" && p.category === "人工智能&大数据类" },
  { path: "/products/13.html", title: "心理学", type: "硕士", filter: p => p.degree === "硕士" && p.category === "心理学" },
  { path: "/products/14.html", title: "医疗管理", type: "硕士", filter: p => p.degree === "硕士" && p.category === "医疗管理" },
  { path: "/products/15.html", title: "教育与艺术", type: "硕士", filter: p => p.degree === "硕士" && p.category === "教育与艺术" }
];

// 资讯/活动：新闻资讯仍为硬编码，线下活动统一从 content.json 的 events 读取
const news = [
  {
    title: "emba硕士含金量怎么样？",
    path: "/new_detail/1.html",
    type: "news",
    date: "2024-05-01",
    image: assets.meeting,
    summary:
      "EMBA硕士的含金量相对较高，主要面向企业高管和决策者，课程覆盖战略决策、组织管理、市场营销等高级管理知识和技能。",
    body:
      "EMBA强调管理经验与课堂讨论结合，适合已经具备管理职责、希望系统更新商业认知和提升决策视角的人群。选择项目时，应重点关注院校资质、课程模块、师资背景、校友网络和学习服务。"
  },
  {
    title: "硕士报考条件有哪些？",
    path: "/new_detail/2.html",
    type: "news",
    date: "2024-05-08",
    image: assets.students,
    summary:
      "硕士报考通常要求本科阶段学历与学位基础，部分专业会关注申请者的学科背景、工作经历或语言能力。",
    body:
      "申请前建议提前整理学历材料、成绩证明、推荐信、个人陈述和职业履历。不同国家和院校对语言成绩、专业背景、面试材料要求不同，需按照项目逐一核对。"
  },
  {
    title: "法国IDRAC高等商学院哪个专业比较好？",
    path: "/new_detail/3.html",
    type: "news",
    date: "2024-05-15",
    image: assets.campusA,
    summary:
      "法国IDRAC高等商学院以多元化专业著称，其中商务管理、市场营销和国际贸易等方向较具代表性。",
    body:
      "选择专业时，应结合个人职业规划和已有工作经验。商科管理类方向适合希望提升企业管理能力的学员，市场与贸易方向则更适合关注品牌、跨境业务和国际市场的申请者。"
  },
  {
    title: "博士报考条件有哪些？",
    path: "/new_detail/7.html",
    type: "news",
    date: "2024-05-22",
    image: assets.library,
    summary:
      "博士报考通常需要硕士学历基础、明确研究方向和一定学术成果，部分项目也会考察管理实践与研究计划。",
    body:
      "博士申请材料通常包括研究计划、硕士学历证明、推荐信、论文或项目成果、个人履历等。申请人应提前明确研究主题，并让材料能够体现持续研究能力。"
  },
  // 线下活动（type:event）从 content.json 统一数据源读取，路径按 id 规范派生
  ...content.events.map((e) => ({
    title: e.title,
    path: `/new_detail2/${e.id}.html`,
    type: "event",
    date: e.date,
    image: e.image || assets.lecture,
    summary: e.summary,
    body: e.body
  }))
];

const nav = [
  { label: "首页", href: "/" },
  { label: "博士项目", href: "/products.html" },
  { label: "硕士项目", href: "/products1.html" },
  { label: "院校推荐", href: "/products/1.html" },
  { label: "成功案例", href: "/successfully.html" },
  { label: "线下活动", href: "/new1.html" },
  { label: "新闻资讯", href: "/new.html" },
  { label: "关于我们", href: "/about.html" },
  { label: "联系我们", href: "/contact.html" }
];

const partners = [
  "IDRAC BUSINESS SCHOOL",
  "UNIVERSITY OF OXFORD",
  "GOLDEN GATE UNIVERSITY",
  "UNIVERSITAT DE BARCELONA",
  "China Mobile",
  "海底捞",
  "字节跳动",
  "xiaomi"
];

const escapeHtml = value =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const urlPath = pagePath => (pagePath === "/" ? "/index.html" : pagePath);

const outputPath = pagePath => {
  const target = pagePath === "/" ? "index.html" : pagePath.replace(/^\//, "");
  return path.join(distDir, target);
};

const relAsset = pagePath => {
  const clean = pagePath === "/" ? "" : pagePath.replace(/^\//, "");
  const depth = clean.split("/").length - 1;
  return `${"../".repeat(depth)}assets`;
};

function writeFile(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content);
}

function sectionTitle(title, eyebrow = "", action = "") {
  return `
    <div class="section-head">
      <div>
        ${eyebrow ? `<p class="eyebrow">${escapeHtml(eyebrow)}</p>` : ""}
        <h2>${escapeHtml(title)}</h2>
      </div>
      ${action}
    </div>`;
}

function logo() {
  return `
    <a class="brand" href="/" aria-label="弘晟国际首页">
      <span class="brand-mark"><i class="ti ti-world-latitude"></i></span>
      <span>
        <strong>${site.shortTitle}</strong>
        <small>HONGSHENG INTERNATIONAL</small>
      </span>
    </a>`;
}

function header(pagePath) {
  const current = urlPath(pagePath);
  const navHtml = nav
    .map(item => {
      const active =
        current === urlPath(item.href) ||
        (item.href !== "/" && current.startsWith(item.href.replace(".html", "")));
      return `<a class="${active ? "active" : ""}" href="${item.href}">${item.label}</a>`;
    })
    .join("");
  return `
    <header class="site-header">
      <div class="header-inner">
        ${logo()}
        <nav class="desktop-nav" aria-label="主导航">${navHtml}</nav>
        <a class="hotline" href="tel:${site.rawPhone}">
          <i class="ti ti-phone-call"></i>
          <span><small>咨询热线</small>${site.phone}</span>
        </a>
        <button class="menu-toggle" type="button" aria-label="打开导航" aria-expanded="false">
          <i class="ti ti-menu-2"></i>
        </button>
      </div>
      <div class="mobile-panel" hidden>
        <nav>${navHtml}</nav>
        <a class="mobile-call" href="tel:${site.rawPhone}"><i class="ti ti-phone"></i>${site.phone}</a>
      </div>
    </header>`;
}

function footer() {
  const navLinks = nav.map(item => `<a href="${item.href}">${item.label}</a>`).join("");
  return `
    <footer class="site-footer">
      <div class="footer-main">
        <div class="footer-about">
          ${logo()}
          <p>专注国际教育与名校联合培养，让世界名校触手可及，助力学子成就全球视野。</p>
        </div>
        <div class="footer-contact">
          <span><i class="ti ti-phone"></i><b>咨询热线</b>${site.phone}</span>
          <span><i class="ti ti-mail"></i><b>联系邮箱</b>${site.email}</span>
          <span><i class="ti ti-map-pin"></i><b>公司地址</b>${site.address}</span>
        </div>
      </div>
      <div class="footer-bottom">
        <nav>${navLinks}</nav>
        <p>© 2024 ${site.title}　${site.icp}　${site.police}</p>
      </div>
    </footer>
    <button class="back-top" type="button" aria-label="返回顶部"><i class="ti ti-chevron-up"></i></button>`;
}

function layout(pagePath, title, content, options = {}) {
  const asset = relAsset(pagePath);
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}-${site.title}</title>
  <meta name="description" content="${escapeHtml(site.description)}">
  <link rel="preconnect" href="https://images.unsplash.com">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.34.1/dist/tabler-icons.min.css">
  <link rel="stylesheet" href="${asset}/styles.css">
</head>
<body class="${options.home ? "home-page" : "inner-page"}">
  ${header(pagePath)}
  <main>${content}</main>
  ${footer()}
  <script src="${asset}/site.js" defer></script>
</body>
</html>`;
}

function heroStats() {
  return `
    <div class="hero-stats">
      ${statCards
        .map(
          ([label, value, icon]) => `
            <div>
              <i class="ti ${icon}"></i>
              <strong>${value}</strong>
              <span>${label}</span>
            </div>`
        )
        .join("")}
    </div>`;
}

function countryStrip() {
  return `
    <section class="country-strip" aria-label="国家院校入口">
      ${countries
        .map(
          item => `
            <a href="${item.path}">
              <i class="ti ${item.icon}"></i>
              <strong>${item.name}</strong>
              <span>${item.desc}</span>
            </a>`
        )
        .join("")}
    </section>`;
}

function projectCard(project) {
  return `
    <article class="project-card">
      <a href="${project.path}" class="card-image">
        <img src="${project.image}" alt="${escapeHtml(project.title)}">
        <span>${project.country}</span>
      </a>
      <div class="card-body">
        <p class="tagline">${project.degree} · ${project.category}</p>
        <h3><a href="${project.path}">${project.title}</a></h3>
        <p>${project.summary}</p>
      </div>
    </article>`;
}

function newsItem(item, compact = false) {
  return `
    <article class="${compact ? "news-row" : "news-card"}">
      <a href="${item.path}" class="news-thumb"><img src="${item.image}" alt="${escapeHtml(item.title)}"></a>
      <div>
        <h3><a href="${item.path}">${escapeHtml(item.title)}</a></h3>
        <p>${escapeHtml(item.summary)}</p>
        <time datetime="${item.date}">${item.date}</time>
      </div>
    </article>`;
}

function homePage() {
  const recommend = projects.slice(0, 4).map(projectCard).join("");
  const newsRows = news.slice(0, 4).map(item => newsItem(item, true)).join("");
  return `
    <section class="hero" style="--hero-image: url('${assets.hero}')">
      <div class="hero-content">
        <div class="hero-copy">
          <p class="hero-kicker">专注国际教育与名校联合培养解决方案</p>
          <h1>弘晟国际<br>让世界名校触手可及</h1>
          <p>整合全球优质院校资源，为学员提供硕博项目规划、申请辅导、学术支持与成长服务。</p>
          <div class="hero-actions">
            <a class="btn primary" href="/messages.html">立即咨询 <i class="ti ti-arrow-right"></i></a>
            <a class="btn ghost" href="/products/1.html">浏览院校</a>
          </div>
        </div>
        ${heroStats()}
      </div>
    </section>
    ${countryStrip()}
    <section class="section split-home">
      <div>
        ${sectionTitle(
          "推荐院校",
          "Global Schools",
          '<a class="text-link" href="/products/1.html">查看全部 <i class="ti ti-arrow-right"></i></a>'
        )}
        <div class="project-grid home-grid">${recommend}</div>
      </div>
      <aside class="news-panel">
        ${sectionTitle(
          "新闻资讯",
          "News",
          '<a class="text-link" href="/new.html">查看全部 <i class="ti ti-arrow-right"></i></a>'
        )}
        <div class="news-list compact">${newsRows}</div>
      </aside>
    </section>
    <section class="section about-band">
      <div class="about-copy">
        <p class="eyebrow">About Hongsheng</p>
        <h2>关于弘晟国际</h2>
        <p>${site.description} 我们整合全球院校、专业团队、定制服务和成熟案例，帮助学员以更清晰的路径完成学术与职业跃迁。</p>
        <div class="feature-row">
          <span><i class="ti ti-world"></i><b>全球资源</b><small>50+海外院校深度合作</small></span>
          <span><i class="ti ti-users"></i><b>专业团队</b><small>10年+国际项目经验</small></span>
          <span><i class="ti ti-heart-handshake"></i><b>定制服务</b><small>个性化升学规划</small></span>
          <span><i class="ti ti-award"></i><b>成果卓越</b><small>1500+学员服务经验</small></span>
        </div>
        <a class="btn dark" href="/about.html">了解更多关于我们 <i class="ti ti-arrow-right"></i></a>
      </div>
      <div class="media-stat">
        <img src="${assets.building}" alt="弘晟国际办公与学习服务场景">
        <div class="play-card">
          <span><i class="ti ti-player-play-filled"></i></span>
          <div><b>了解弘晟国际</b><small>十年深耕国际教育 成就学子全球梦想</small></div>
        </div>
        <div class="media-metrics">
          <strong>10+<span>年行业深耕</span></strong>
          <strong>50+<span>所合作院校</span></strong>
          <strong>1500+<span>名服务学员</span></strong>
          <strong>97%<span>满意度</span></strong>
        </div>
      </div>
    </section>
    ${partnersSection()}`;
}

function partnersSection() {
  return `
    <section class="section partners">
      <div class="center-title">
        <span></span>
        <h2>合作伙伴</h2>
        <span></span>
      </div>
      <div class="partner-grid">
        ${partners.map(name => `<div>${escapeHtml(name)}</div>`).join("")}
      </div>
    </section>`;
}

function innerHero(title, subtitle = site.description, icon = "ti-world") {
  return `
    <section class="inner-hero" style="--hero-image: url('${assets.hero}')">
      <div>
        <p class="eyebrow">Hongsheng International</p>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(subtitle)}</p>
      </div>
      <i class="ti ${icon}"></i>
    </section>`;
}

function categoryTabs(activePath) {
  return `
    <div class="category-tabs">
      ${categories
        .map(
          cat => `<a class="${cat.path === activePath ? "active" : ""}" href="${cat.path}">${cat.title}</a>`
        )
        .join("")}
    </div>`;
}

function projectListPage(cat) {
  let list = projects.filter(cat.filter);
  if (!list.length && cat.type !== "all") {
    list = projects.filter(p => p.degree === cat.type).slice(0, 4);
  }
  return `
    ${innerHero(cat.title, "整合海外院校资源，提供从规划、申请到入学后的全流程支持。", "ti-school")}
    <section class="section">
      ${categoryTabs(cat.path)}
      ${sectionTitle(`${cat.title}推荐`, cat.type === "all" ? "All Schools" : `${cat.type} Program`)}
      <div class="project-grid">${list.map(projectCard).join("")}</div>
    </section>
    ${ctaBand()}`;
}

function projectDetailPage(project) {
  const related = projects
    .filter(item => item.id !== project.id && (item.country === project.country || item.degree === project.degree))
    .slice(0, 3)
    .map(projectCard)
    .join("");
  return `
    <section class="detail-hero" style="--detail-image: url('${project.image}')">
      <div class="detail-hero-copy">
        <p class="eyebrow">${project.country} · ${project.degree}项目</p>
        <h1>${escapeHtml(project.title)}</h1>
        <p>${escapeHtml(project.summary)}</p>
        <div class="hero-actions">
          <a class="btn primary" href="/messages.html">预约项目顾问 <i class="ti ti-arrow-right"></i></a>
          <a class="btn ghost" href="/products/1.html">返回院校列表</a>
        </div>
      </div>
    </section>
    <section class="section detail-layout">
      <aside class="detail-side">
        <h2>项目概览</h2>
        <dl>
          <div><dt>国家地区</dt><dd>${project.country}</dd></div>
          <div><dt>项目层次</dt><dd>${project.degree}</dd></div>
          <div><dt>专业方向</dt><dd>${project.category}</dd></div>
          <div><dt>服务方式</dt><dd>规划咨询 / 申请辅导 / 学术支持</dd></div>
        </dl>
      </aside>
      <article class="detail-content">
        <p class="eyebrow">Program Value</p>
        <h2>项目亮点</h2>
        <div class="highlight-grid">
          ${project.highlights
            .map(
              (item, index) => `<div><i class="ti ti-circle-number-${index + 1}"></i><strong>${item}</strong><p>围绕申请者背景与目标匹配院校资源，帮助学员建立清晰可执行的学习路径。</p></div>`
            )
            .join("")}
        </div>
        <h2>适合人群</h2>
        <p>适合希望提升国际教育背景、拓展全球视野、完善管理或专业知识体系的在职人士、企业管理者及有进一步学术规划的学员。</p>
        <h2>服务流程</h2>
        <ol class="process-list">
          <li><b>背景评估</b><span>梳理学历、工作经历、研究方向和职业目标。</span></li>
          <li><b>方案匹配</b><span>根据院校资源与专业方向制定申请路径。</span></li>
          <li><b>材料辅导</b><span>协助准备个人陈述、研究计划、推荐信与证明材料。</span></li>
          <li><b>入学支持</b><span>跟进面试、录取、注册和后续学习服务。</span></li>
        </ol>
      </article>
    </section>
    <section class="section">
      ${sectionTitle("相关项目", "Related Programs")}
      <div class="project-grid">${related}</div>
    </section>
    ${ctaBand()}`;
}

function newsListPage(type) {
  const isEvent = type === "event";
  const list = news.filter(item => (isEvent ? item.type === "event" : item.type === "news"));
  return `
    ${innerHero(isEvent ? "线下活动" : "新闻资讯", isEvent ? "连接课堂、院校与学员社群，沉浸体验国际教育资源。" : "关注国际硕博申请、院校项目与教育规划资讯。", isEvent ? "ti-calendar-event" : "ti-news")}
    <section class="section">
      ${sectionTitle(isEvent ? "近期活动" : "资讯动态", isEvent ? "Events" : "News")}
      <div class="news-grid">${list.map(item => newsItem(item)).join("")}</div>
    </section>`;
}

function newsDetailPage(item) {
  return `
    ${innerHero(item.title, item.summary, item.type === "event" ? "ti-calendar-event" : "ti-news")}
    <section class="section article-layout">
      <article class="article">
        <img src="${item.image}" alt="${escapeHtml(item.title)}">
        <time datetime="${item.date}">${item.date}</time>
        <h2>${escapeHtml(item.title)}</h2>
        <p>${escapeHtml(item.summary)}</p>
        <p>${escapeHtml(item.body)}</p>
        <p>弘晟国际将结合学员背景与目标，提供项目匹配、材料准备、申请节奏与入学支持，帮助学员更稳妥地完成国际硕博学习规划。</p>
      </article>
      <aside class="article-side">
        <h3>推荐阅读</h3>
        ${news
          .filter(n => n.path !== item.path)
          .slice(0, 4)
          .map(newsItem)
          .join("")}
      </aside>
    </section>`;
}

function countryPage(country) {
  const list = projects.filter(project => project.country === country.name.replace("院校", ""));
  return `
    ${innerHero(country.name, country.body, country.icon)}
    <section class="section two-column">
      <article class="copy-card">
        <p class="eyebrow">${country.desc}</p>
        <h2>${country.name}资源介绍</h2>
        <p>${country.body}</p>
        <p>弘晟国际根据申请者学历背景、职业阶段与目标专业，提供院校筛选、材料规划、申请辅导和后续学习支持。</p>
      </article>
      <div class="metric-card">
        ${statCards.map(([label, value, icon]) => `<span><i class="ti ${icon}"></i><b>${value}</b>${label}</span>`).join("")}
      </div>
    </section>
    <section class="section">
      ${sectionTitle(`${country.name}推荐项目`, "Recommended")}
      <div class="project-grid">${(list.length ? list : projects.slice(0, 4)).map(projectCard).join("")}</div>
    </section>`;
}

function aboutPage() {
  return `
    ${innerHero("关于我们", "专注国际硕博教育与名校联合培养解决方案。", "ti-building-skyscraper")}
    <section class="section about-band inner-about">
      <div class="about-copy">
        <p class="eyebrow">Company Profile</p>
        <h2>弘晟国际教育咨询有限公司</h2>
        <p>${site.description} 公司围绕国际硕博教育、院校项目、线下研修与学术服务，帮助学员构建更清晰的升学路径。</p>
        <p>我们坚持以真实需求为起点，以院校资源、申请节奏、材料质量和学习服务为关键支点，为学员提供稳健、专业、可执行的解决方案。</p>
      </div>
      <div class="media-stat"><img src="${assets.building}" alt="弘晟国际服务场景">${heroStats()}</div>
    </section>
    <section class="section value-grid">
      ${[
        ["全球资源", "整合英国、法国、美国、西班牙等方向的院校与研修资源。", "ti-world"],
        ["专业团队", "顾问团队长期服务国际教育项目，熟悉申请节奏和材料要求。", "ti-users"],
        ["定制服务", "根据学员背景制定项目匹配、材料准备和入学支持方案。", "ti-heart-handshake"],
        ["成果沉淀", "积累大量硕博申请、访学研修和企业管理者学习服务案例。", "ti-award"]
      ]
        .map(([title, text, icon]) => `<div><i class="ti ${icon}"></i><h3>${title}</h3><p>${text}</p></div>`)
        .join("")}
    </section>`;
}

function contactPage() {
  return `
    ${innerHero("联系我们", "欢迎咨询国际硕博项目、院校推荐、访学研修与学习规划。", "ti-map-pin")}
    <section class="section contact-layout">
      <div class="contact-card">
        <h2>联系信息</h2>
        <p><i class="ti ti-phone"></i><span>咨询热线</span><b>${site.phone}</b></p>
        <p><i class="ti ti-mail"></i><span>联系邮箱</span><b>${site.email}</b></p>
        <p><i class="ti ti-map-pin"></i><span>公司地址</span><b>${site.address}</b></p>
      </div>
      ${messageForm("提交咨询")}
    </section>`;
}

function messageForm(title = "在线留言") {
  return `
    <form class="message-form" data-message-form>
      <h2>${title}</h2>
      <label>姓名<input name="name" placeholder="请输入您的姓名" required></label>
      <label>电话<input name="phone" placeholder="请输入联系电话" required></label>
      <label>意向项目<select name="program"><option>博士项目</option><option>硕士项目</option><option>线下活动</option><option>院校推荐</option></select></label>
      <label>留言<textarea name="message" rows="4" placeholder="请简单描述您的学历背景或咨询需求"></textarea></label>
      <button class="btn primary" type="submit">提交信息 <i class="ti ti-send"></i></button>
      <p class="form-note" role="status"></p>
    </form>`;
}

function messagesPage() {
  return `
    ${innerHero("在线留言", "留下联系方式，项目顾问将根据您的目标给出初步规划建议。", "ti-message")}
    <section class="section form-section">${messageForm()}</section>`;
}

function linkPage() {
  return `
    ${innerHero("合作伙伴", "与全球院校、企业和平台共同打造国际教育服务网络。", "ti-heart-handshake")}
    ${partnersSection()}`;
}

function searchPage() {
  const items = [
    ...projects.map(p => ({ title: p.title, path: p.path, text: `${p.country} ${p.degree} ${p.category} ${p.summary}` })),
    ...news.map(n => ({ title: n.title, path: n.path, text: `${n.summary} ${n.body}` })),
    ...countries.map(c => ({ title: c.name, path: c.path, text: `${c.desc} ${c.body}` }))
  ];
  return `
    ${innerHero("全局搜索", "快速查找院校、项目方向、新闻资讯和国家介绍。", "ti-search")}
    <section class="section search-section">
      <label class="search-box">
        <i class="ti ti-search"></i>
        <input data-search-input placeholder="输入院校、国家、专业或关键词">
      </label>
      <div class="search-results">
        ${items
          .map(
            item => `<a class="search-result" href="${item.path}" data-search-text="${escapeHtml(`${item.title} ${item.text}`)}"><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.text)}</span></a>`
          )
          .join("")}
      </div>
    </section>`;
}

function successPage(title = "已成功提交") {
  return `
    ${innerHero(title, "我们已收到您的信息，项目顾问将尽快与您联系。", "ti-circle-check")}
    <section class="section success-card">
      <i class="ti ti-circle-check"></i>
      <h2>${title}</h2>
      <p>感谢关注弘晟国际。您可以继续浏览院校项目，或直接拨打咨询热线 ${site.phone}。</p>
      <div class="hero-actions">
        <a class="btn primary" href="/products/1.html">查看院校项目</a>
        <a class="btn ghost light" href="/">返回首页</a>
      </div>
    </section>`;
}

function ctaBand() {
  return `
    <section class="cta-band">
      <div>
        <p class="eyebrow">Start Planning</p>
        <h2>不确定适合哪个院校或专业方向？</h2>
        <p>提交背景信息，弘晟国际项目顾问将协助您进行项目匹配与申请节奏规划。</p>
      </div>
      <a class="btn primary" href="/messages.html">立即咨询 <i class="ti ti-arrow-right"></i></a>
    </section>`;
}

function casePage() {
  return `
    ${innerHero("成功案例", "沉淀真实申请经验，为下一位学员提供更清晰的参考路径。", "ti-trophy")}
    <section class="section value-grid case-grid">
      ${projects.slice(0, 6)
        .map(
          (p, index) => `
            <div>
              <i class="ti ti-award"></i>
              <h3>案例 ${index + 1} · ${p.degree}${p.category}</h3>
              <p>学员通过背景评估、材料梳理、研究方向优化和面试辅导，完成 ${p.title} 相关项目申请规划。</p>
            </div>`
        )
        .join("")}
    </section>
    ${ctaBand()}`;
}

const pages = new Map();

function addPage(pagePath, title, html, options = {}) {
  pages.set(pagePath, layout(pagePath, title, html, options));
}

function build() {
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(distDir, "assets"), { recursive: true });
  fs.copyFileSync(path.join(root, "src", "styles.css"), path.join(distDir, "assets", "styles.css"));
  fs.copyFileSync(path.join(root, "src", "site.js"), path.join(distDir, "assets", "site.js"));
  // 输出统一数据源 content.json 到 dist（官网自带一份，供运行时 fetch 兜底）
  fs.mkdirSync(path.join(distDir, "data"), { recursive: true });
  fs.copyFileSync(path.join(root, "content.json"), path.join(distDir, "content.json"));
  fs.copyFileSync(path.join(root, "content.json"), path.join(distDir, "data", "content.json"));

  addPage("/", "首页", homePage(), { home: true });
  addPage("/about.html", "关于我们", aboutPage());
  addPage("/contact.html", "联系我们", contactPage());
  addPage("/messages.html", "在线留言", messagesPage());
  addPage("/link.html", "合作伙伴", linkPage());
  addPage("/globalSearch.html", "全局搜索", searchPage());
  addPage("/success.html", "表单提交成功", successPage("表单提交成功"));
  addPage("/successfully.html", "成功案例", casePage());
  addPage("/new.html", "新闻资讯", newsListPage("news"));
  addPage("/new/1.html", "新闻资讯", newsListPage("news"));
  addPage("/new1.html", "线下活动", newsListPage("event"));
  addPage("/new1/2.html", "线下活动", newsListPage("event"));

  for (const cat of categories) {
    addPage(cat.path, cat.title, projectListPage(cat));
  }
  for (const project of projects) {
    addPage(project.path, project.title, projectDetailPage(project));
  }
  for (const item of news) {
    addPage(item.path, item.title, newsDetailPage(item));
  }
  for (const country of countries) {
    addPage(country.path, country.name, countryPage(country));
  }

  for (const [pagePath, html] of pages) {
    writeFile(outputPath(pagePath), html);
  }

  const sitemap = [...pages.keys()]
    .sort()
    .map(page => `http://www.hsgjzzy.com.cn${page === "/" ? "/" : page}`)
    .join("\n");
  writeFile(path.join(distDir, "sitemap.txt"), sitemap);
  console.log(`Generated ${pages.size} pages in dist/`);
}

build();
