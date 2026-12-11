
import {
  LayoutDashboard,
  ArrowLeftRight,
  Tags,
  Target,
  HandCoins,
  BarChart3,
  Settings as SettingsIcon,
  LogOut,
  Wallet,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

function Sidebar({
  activePage,
  setActivePage,
  name,
  onLogout,
  language = "en",
  profileImage = "",
}) {
  const { t } = useLanguage();

  const initials = name
    ? name
        .trim()
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase()
    : "AR";

  const navigationItems = [
    {
      id: "dashboard",
      label: t("dashboard"),
      icon: LayoutDashboard,
    },
    {
      id: "transactions",
      label: t("transactions"),
      icon: ArrowLeftRight,
    },
    {
      id: "categories",
      label: t("categories"),
      icon: Tags,
    },
    {
      id: "budgets",
      label: t("budgets"),
      icon: Target,
    },
    {
      id: "debts",
      label: t("debts"),
      icon: HandCoins,
    },
    {
      id: "reports",
      label: t("reports"),
      icon: BarChart3,
    },
  ];

  return (
    <aside
      className={`sidebar ${
        language === "en" ? "sidebar-ltr" : "sidebar-rtl"
      }`}
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div className="logo">
        <div className="logo-icon">
          <Wallet size={22} />
        </div>
        <span>ExpenseFlow</span>
      </div>

      <nav className="nav">
        <p className="nav-title">{t("dashboard")}</p>

        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              type="button"
              key={item.id}
              className={`nav-item ${
                activePage === item.id ? "active" : ""
              }`}
              onClick={() => setActivePage(item.id)}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          );
        })}

        <p className="nav-title settings-title">{t("preferences") || t("settings")}</p>

        <button
          type="button"
          className={`nav-item ${
            activePage === "settings" ? "active" : ""
          }`}
          onClick={() => setActivePage("settings")}
        >
          <SettingsIcon size={19} />
          <span>{t("settings")}</span>
        </button>
      </nav>

      <div className="profile">
        <div className="profile-avatar">
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="sidebar-profile-image"
            />
          ) : (
            initials
          )}
        </div>

        <div className="profile-info">
          <strong>{name || "User"}</strong>
          <span>Personal Account</span>
        </div>

        <button
          type="button"
          className="logout-button"
          onClick={onLogout}
          title={t("logout")}
          aria-label={t("logout")}
        >
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
