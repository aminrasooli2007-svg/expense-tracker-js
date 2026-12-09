
import {
  LayoutDashboard,
  ArrowLeftRight,
  ChartPie,
  Settings,
  Wallet,
  LogOut,
  Target,
  ChartNoAxesCombined,
  HandCoins,
} from "lucide-react";

function Sidebar({
  activePage,
  setActivePage,
  name,
  onLogout,
  language = "en",
}) {
  const translations = {
    en: {
      mainMenu: "MAIN MENU",
      dashboard: "Dashboard",
      transactions: "Transactions",
      categories: "Categories",
      budgets: "Budgets",
      debts: "Debts",
      reports: "Reports & Analytics",
      settings: "SETTINGS",
      personalAccount: "Personal Account",
      logout: "Logout",
    },
    fa: {
      mainMenu: "منوی اصلی",
      dashboard: "داشبورد",
      transactions: "تراکنش‌ها",
      categories: "دسته‌بندی‌ها",
      budgets: "بودجه‌بندی",
      debts: "قرض‌ها",
      reports: "گزارش‌ها و تحلیل‌ها",
      settings: "تنظیمات",
      personalAccount: "حساب شخصی",
      logout: "خروج",
    },
    ps: {
      mainMenu: "اصلي مېنو",
      dashboard: "ډشبورډ",
      transactions: "راکړې ورکړې",
      categories: "کټګورۍ",
      budgets: "بودیجه",
      debts: "پورونه",
      reports: "راپورونه او شننې",
      settings: "تنظیمات",
      personalAccount: "شخصي حساب",
      logout: "وتل",
    },
  };

  const t = translations[language] || translations.en;
  const isRTL = language === "fa" || language === "ps";

  const navigationItems = [
    { id: "dashboard", label: t.dashboard, icon: LayoutDashboard },
    { id: "transactions", label: t.transactions, icon: ArrowLeftRight },
    { id: "categories", label: t.categories, icon: ChartPie },
    { id: "budgets", label: t.budgets, icon: Target },
    { id: "debts", label: t.debts, icon: HandCoins },
    { id: "reports", label: t.reports, icon: ChartNoAxesCombined },
  ];

  const initials = name
    ? name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase()
    : "AR";

  return (
    <aside className={`sidebar ${isRTL ? "sidebar-rtl" : "sidebar-ltr"}`} dir={isRTL ? "rtl" : "ltr"}>
      <div className="logo">
        <div className="logo-icon">
          <Wallet size={21} />
        </div>
        <span>ExpenseFlow</span>
      </div>

      <nav className="nav">
        <p className="nav-title">{t.mainMenu}</p>

        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? "active" : ""}`}
              onClick={() => setActivePage(item.id)}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}

        <p className="nav-title settings-title">{t.settings}</p>

        <button
          className={`nav-item ${activePage === "settings" ? "active" : ""}`}
          onClick={() => setActivePage("settings")}
        >
          <Settings size={18} />
          <span>{t.settings}</span>
        </button>
      </nav>

      <div className="profile">
        <div className="profile-avatar">{initials}</div>

        <div className="profile-info">
          <strong>{name || "User"}</strong>
          <span>{t.personalAccount}</span>
        </div>

        <button
          className="logout-button"
          onClick={onLogout}
          title={t.logout}
          aria-label={t.logout}
        >
          <LogOut size={17} />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
