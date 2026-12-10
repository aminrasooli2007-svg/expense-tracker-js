
import { Bell, Plus } from "lucide-react";
import NotificationPanel from "./NotificationPanel";
import { useLanguage } from "../i18n/LanguageContext";

function Topbar({
  onAdd,
  name,
  notifications,
  isNotificationOpen,
  setIsNotificationOpen,
  onClearNotifications,
}) {
  const { t, language } = useLanguage();

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const handleNotificationClick = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  return (
    <header
      className="topbar"
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div>
        <p className="welcome">
          {t("welcome")}, {name} 👋
        </p>

        <h1>{t("dashboard")}</h1>
      </div>

      <div className="topbar-actions">
        <div className="notification-wrapper">
          <button
            className="icon-button"
            onClick={handleNotificationClick}
            title={t("notifications")}
            aria-label={t("notifications")}
          >
            <Bell size={19} />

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

        <button className="add-button" onClick={onAdd}>
          <Plus size={18} />
          <span>{t("addTransaction")}</span>
        </button>
      </div>
    </header>
  );
}

export default Topbar;
