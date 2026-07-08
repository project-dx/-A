const NAV_ITEMS = [
  { key: "home", icon: "🏠", label: "ホーム", href: "index.html" },
  { key: "reception", icon: "📥", label: "受付", href: "reception.html" },
  { key: "daily", icon: "🗓️", label: "日別状況", href: "daily.html" },
  { key: "monthly", icon: "📅", label: "月間状況", href: "monthly.html" },
  { key: "users", icon: "👥", label: "利用者", href: "users.html" },
  { key: "reports", icon: "📄", label: "帳票/出力", href: "#" },
  { key: "transport", icon: "🚐", label: "送迎", href: "#" },
  { key: "attendance", icon: "🪪", label: "勤怠", href: "#" },
  { key: "manage", icon: "📊", label: "管理", href: "#" },
  { key: "settings", icon: "⚙️", label: "設定", href: "#" },
  { key: "guide", icon: "❓", label: "手引き", href: "#" },
];

function renderLayout(activeKey, pageTitleHtml) {
  document.title = "かべなしクラウド - " + document.title;

  const header = document.createElement("div");
  header.className = "topbar";
  header.innerHTML = `
    <div class="brand">
      <div class="logo-icon">S</div>
      <div class="logo-text">かべなし</div>
      <div class="badge">クラウド</div>
      <div class="maintenance-info">
        本日のメンテナンス時間は 🕐 24:00 - 24:30<br>
        <a href="#">♪メンテナンスについて</a>
      </div>
    </div>
    <div class="topbar-right">
      <div class="org-info">組織ID:109　S1064 (<span class="user-link">DXコースさん ➦</span>)</div>
      <button class="switch-btn">☐切替</button>
      <select class="facility-select">
        <option>ジョブキャンパスカラフル・金沢（就労選択）</option>
      </select>
    </div>
  `;

  const layout = document.createElement("div");
  layout.className = "layout";

  const sidebar = document.createElement("div");
  sidebar.className = "sidebar";
  sidebar.innerHTML = NAV_ITEMS.map(
    (item) => `
    <a href="${item.href}" class="${item.key === activeKey ? "active" : ""}">
      <span class="icon">${item.icon}</span>
      <span>${item.label}</span>
    </a>`
  ).join("");

  const template = document.getElementById("page-content");
  const pageHtml = template ? template.innerHTML : "";

  const content = document.createElement("div");
  content.className = "content";
  content.id = "content";
  content.innerHTML = `<h1 class="page-title">${pageTitleHtml}</h1>` + pageHtml;

  layout.appendChild(sidebar);
  layout.appendChild(content);

  document.body.innerHTML = "";
  document.body.appendChild(header);
  document.body.appendChild(layout);
}
