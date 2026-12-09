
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
}) {
  const handleNavigation = (page) => {
    setActivePage(page);
  };

  const initials = name
    ? name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")
        .toUpperCase()
    : "AR";

  const navigationItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "transactions",
      label: "Transactions",
      icon: ArrowLeftRight,
    },
    {
      id: "categories",
      label: "Categories",
      icon: ChartPie,
    },
    {
      id: "budgets",
      label: "Budgets",
      icon: Target,
    },
    {
      id: "debts",
      label: "Debts",
      icon: HandCoins,
    },
    {
      id: "reports",
      label: "Reports & Analytics",
      icon: ChartNoAxesCombined,
    },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">
          <Wallet size={21} />
        </div>

        <span>ExpenseFlow</span>
      </div>

      <nav className="nav">
        <p className="nav-title">MAIN MENU</p>

        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              className={`nav-item ${
                activePage === item.id ? "active" : ""
              }`}
              onClick={() => handleNavigation(item.id)}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}

        <p className="nav-title settings-title">
          SETTINGS
        </p>

        <button
          className={`nav-item ${
            activePage === "settings" ? "active" : ""
          }`}
          onClick={() => handleNavigation("settings")}
        >
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </nav>

      <div className="profile">
        <div className="profile-avatar">{initials}</div>

        <div className="profile-info">
          <strong>{name}</strong>
          <span>Personal Account</span>
        </div>

        <button
          className="logout-button"
          onClick={onLogout}
          title="Logout"
        >
          <LogOut size={17} />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
