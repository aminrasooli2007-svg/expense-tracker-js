
import { Bell, Plus, Languages } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import NotificationPanel from "./NotificationPanel";

function Topbar({
  onAdd,
  name,
  notifications,
  isNotificationOpen,
  setIsNotificationOpen,
  onClearNotifications,
  onLanguageChange,
}) {
  const { t, language } = useLanguage();

  const unreadCount = notifications.filter(
    (notification) => !notification.read,
  ).length;

  const handleLanguageChange = (event) => {
    onLanguageChange(event.target.value);
  };

  return (
    <header
      className="topbar"
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div className="topbar-heading">
        <p className="welcome">
          {t("welcome")}, {name || "User"}
        </p>
        <h1>{t("dashboard")}</h1>
      </div>

      <div className="topbar-actions">
        <div
          className="language-switcher"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "0 10px",
            height: "40px",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            background: "var(--card)",
          }}
        >
          <Languages size={18} />

          <select
            value={language}
            onChange={handleLanguageChange}
            aria-label="Select application language"
            title="Change language"
            style={{
              border: "none",
              outline: "none",
              background: "transparent",
              color: "inherit",
              fontSize: "13px",
              fontWeight: "600",
              cursor: "pointer",
              minWidth: "85px",
            }}
          >
            <option value="en">English</option>
            <option value="fa">فارسی</option>
            <option value="ps">پښتو</option>
          </select>
        </div>

        <div className="notification-wrapper">
          <button
            type="button"
            className="icon-button"
            onClick={() =>
              setIsNotificationOpen((current) => !current)
            }
            aria-label={t("notifications")}
            title={t("notifications")}
          >
            <Bell size={20} />

            {unreadCount > 0 && (
              <span className="notification-badge">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          {isNotificationOpen && (
            <NotificationPanel
              notifications={notifications}
              onClose={() => setIsNotificationOpen(false)}
              onClear={onClearNotifications}
            />
          )}
        </div>

        <button
          type="button"
          className="add-button"
          onClick={onAdd}
        >
          <Plus size={18} />
          <span>{t("addTransaction")}</span>
        </button>
      </div>
    </header>
  );
}

export default Topbar;
