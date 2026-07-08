const ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 11.5L12 4l8 7.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10v9a1 1 0 0 0 1 1h3v-6h4v6h3a1 1 0 0 0 1-1v-9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  reception: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="10" rx="1" stroke-linejoin="round"/><path d="M4 14h4.5a1 1 0 0 1 .9.55l.5 1a1 1 0 0 0 .9.55h2.4a1 1 0 0 0 .9-.55l.5-1a1 1 0 0 1 .9-.55H20" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 3v7m0 0l-3-3m3 3l3-3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  daily: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="1.5" stroke-linejoin="round"/><path d="M8 2.5v3M16 2.5v3" stroke-linecap="round"/><path d="M14.5 10.5l-4 4-.5 2 2-.5 4-4z" stroke-linejoin="round"/></svg>',
  monthly: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="1.5" stroke-linejoin="round"/><path d="M4 9h16M8 2.5v3M16 2.5v3" stroke-linecap="round"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01M16 16.5h.01" stroke-linecap="round" stroke-width="2.4"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M3.5 19c.5-3 2.7-5 5.5-5s5 2 5.5 5" stroke-linecap="round"/><circle cx="17" cy="8.5" r="2.3"/><path d="M15 13.3c2.2.2 3.9 2 4.3 4.2" stroke-linecap="round"/></svg>',
  reports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 3h7l4 4v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" stroke-linejoin="round"/><path d="M14 3v4h4" stroke-linejoin="round"/><path d="M8.5 12h7M8.5 15h7M8.5 18h4" stroke-linecap="round"/></svg>',
  transport: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3.5 15V9a1 1 0 0 1 1-1h11l3.5 4v3" stroke-linejoin="round" stroke-linecap="round"/><path d="M3.5 15h16.5v-1" stroke-linecap="round"/><path d="M3.5 9h11" stroke-linecap="round"/><circle cx="7.5" cy="16.5" r="1.6"/><circle cx="16.5" cy="16.5" r="1.6"/></svg>',
  attendance: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5" stroke-linejoin="round"/><circle cx="9" cy="11" r="1.8"/><path d="M6 16c.5-1.8 1.8-2.7 3-2.7s2.5.9 3 2.7" stroke-linecap="round"/><path d="M14 10h4M14 13h4" stroke-linecap="round"/></svg>',
  manage: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20V10M10 20V4M16 20v-7M4 20h16" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3"/><path d="M12 3.5v2M12 18.5v2M20.5 12h-2M5.5 12h-2M18 6l-1.4 1.4M7.4 16.6L6 18M18 18l-1.4-1.4M7.4 7.4L6 6" stroke-linecap="round"/></svg>',
  guide: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.7 2.7 0 1 1 3.9 2.4c-.9.5-1.2 1-1.2 1.9" stroke-linecap="round"/><path d="M12 17h.01" stroke-linecap="round" stroke-width="2.4"/></svg>',
};

const NAV_ITEMS = [
  { key: "home", icon: ICONS.home, label: "ホーム", href: "index.html" },
  { key: "reception", icon: ICONS.reception, label: "受付", href: "reception.html" },
  { key: "daily", icon: ICONS.daily, label: "日別状況", href: "daily.html" },
  { key: "monthly", icon: ICONS.monthly, label: "月間状況", href: "monthly.html" },
  { key: "users", icon: ICONS.users, label: "利用者", href: "users.html" },
  { key: "reports", icon: ICONS.reports, label: "帳票/出力", href: "#" },
  { key: "transport", icon: ICONS.transport, label: "送迎", href: "#" },
  { key: "attendance", icon: ICONS.attendance, label: "勤怠", href: "#" },
  { key: "manage", icon: ICONS.manage, label: "管理", href: "#" },
  { key: "settings", icon: ICONS.settings, label: "設定", href: "#" },
  { key: "guide", icon: ICONS.guide, label: "手引き", href: "#" },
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
