
import {
  CheckCircle2,
  LogIn,
  LogOut,
  Trash2,
  Pencil,
  Bell,
  X,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const panelTranslations = {
  en: {
    noNotifications: "No notifications",
    notification: "notification",
    notifications: "notifications",
    clearAll: "Clear all",
    close: "Close",
    description: "Your notifications will appear here.",
  },
  fa: {
    noNotifications: "اعلانی وجود ندارد",
    notification: "اعلان",
    notifications: "اعلان",
    clearAll: "پاک کردن همه",
    close: "بستن",
    description: "اعلان‌های شما در اینجا نمایش داده می‌شوند.",
  },
  ps: {
    noNotifications: "هیڅ خبرتیا نشته",
    notification: "خبرتیا",
    notifications: "خبرتیاوې",
    clearAll: "ټولې پاکې کړه",
    close: "بندول",
    description: "ستاسو خبرتیاوې به دلته ښکاره شي.",
  },
};

function NotificationPanel({
  notifications,
  onClose,
  onClear,
}) {
  const { t, language } = useLanguage();
  const text = panelTranslations[language] || panelTranslations.en;

  const icons = {
    success: CheckCircle2,
    login: LogIn,
    logout: LogOut,
    delete: Trash2,
    edit: Pencil,
  };

  const countLabel =
    notifications.length === 1
      ? text.notification
      : text.notifications;

  return (
    <div
      className="notification-panel"
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div className="notification-panel-header">
        <div>
          <h3>{t("notifications")}</h3>
          <p>
            {notifications.length === 0
              ? text.noNotifications
              : `${notifications.length} ${countLabel}`}
          </p>
        </div>

        <div className="notification-panel-actions">
          {notifications.length > 0 && (
            <button onClick={onClear} title={text.clearAll}>
              {text.clearAll}
            </button>
          )}

          <button
            className="notification-close"
            onClick={onClose}
            title={text.close}
          >
            <X size={17} />
          </button>
        </div>
      </div>

      <div className="notification-list">
        {notifications.length === 0 ? (
          <div className="notification-empty">
            <div className="notification-empty-icon">
              <Bell size={22} />
            </div>

            <strong>{text.noNotifications}</strong>

            <span>{text.description}</span>
          </div>
        ) : (
          notifications.map((notification) => {
            const Icon =
              icons[notification.type] || CheckCircle2;

            return (
              <div
                className={`notification-item ${
                  notification.read ? "read" : "unread"
                }`}
                key={notification.id}
              >
                <div className="notification-item-icon">
                  <Icon size={17} />
                </div>

                <div className="notification-item-content">
                  <p>{notification.message}</p>
                  <span>{notification.time}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default NotificationPanel;
