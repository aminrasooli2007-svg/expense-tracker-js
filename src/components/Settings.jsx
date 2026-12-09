
import { useEffect, useRef, useState } from "react";
import {
  User,
  Wallet,
  Palette,
  Save,
  Globe,
  Bell,
  Camera,
  ImagePlus,
  Trash2,
  Moon,
  Sun,
  ShieldCheck,
  Receipt,
  Target,
  HandCoins,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import "./Settings.css";

const defaultNotifications = {
  transactions: true,
  budgets: true,
  debts: true,
  reminders: false,
};

function Settings({ settings, setSettings }) {
  const { t, language } = useLanguage();
  const fileInputRef = useRef(null);

  const [draftSettings, setDraftSettings] = useState({
    ...settings,
    language: settings.language || "en",
    profileImage: settings.profileImage || "",
    notifications: {
      ...defaultNotifications,
      ...settings.notifications,
    },
  });

  useEffect(() => {
    setDraftSettings({
      ...settings,
      language: settings.language || "en",
      profileImage: settings.profileImage || "",
      notifications: {
        ...defaultNotifications,
        ...settings.notifications,
      },
    });
  }, [settings]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setDraftSettings((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleNotificationChange = (name) => {
    setDraftSettings((current) => ({
      ...current,
      notifications: {
        ...current.notifications,
        [name]: !current.notifications[name],
      },
    }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      event.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setDraftSettings((current) => ({
        ...current,
        profileImage: reader.result,
      }));
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const removeImage = () => {
    setDraftSettings((current) => ({
      ...current,
      profileImage: "",
    }));
  };

  const handleSave = () => {
    setSettings(draftSettings);
  };

  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      className={`settings-toggle ${checked ? "active" : ""}`}
      onClick={onChange}
      aria-pressed={checked}
    >
      <span />
    </button>
  );

  return (
    <div className="settings-page" dir={language === "en" ? "ltr" : "rtl"}>
      <div className="settings-heading">
        <div>
          <h1>{t("settings")}</h1>
          <p>{t("personalizeDescription")}</p>
        </div>

        <button
          className="save-button settings-save-button"
          onClick={handleSave}
        >
          <Save size={17} />
          {t("saveChanges")}
        </button>
      </div>

      <div className="settings-layout">
        <div className="settings-main">
          <section className="content-card settings-panel">
            <div className="settings-panel-heading">
              <div className="settings-section-icon">
                <User size={19} />
              </div>
              <div>
                <h3>{t("profile")}</h3>
                <p>{t("profileDescription")}</p>
              </div>
            </div>

            <div className="settings-avatar-area">
              <div className="settings-avatar">
                {draftSettings.profileImage ? (
                  <img
                    src={draftSettings.profileImage}
                    alt={t("profilePicture")}
                  />
                ) : (
                  <User size={32} />
                )}
              </div>

              <div className="settings-avatar-actions">
                <strong>{t("profilePicture")}</strong>
                <span>JPG, PNG, WEBP · 1 MB</span>

                <div className="settings-image-buttons">
                  <button
                    type="button"
                    className="settings-upload-button"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Camera size={15} />
                    {t("uploadPhoto")}
                  </button>

                  {draftSettings.profileImage && (
                    <button
                      type="button"
                      className="settings-remove-button"
                      onClick={removeImage}
                    >
                      <Trash2 size={15} />
                      {t("remove")}
                    </button>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  hidden
                  onChange={handleImageChange}
                />
              </div>
            </div>

            <div className="settings-divider" />

            <div className="settings-field">
              <label>{t("displayName")}</label>
              <input
                type="text"
                name="name"
                value={draftSettings.name || ""}
                onChange={handleChange}
                placeholder={t("displayName")}
              />
            </div>
          </section>

          <section className="content-card settings-panel">
            <div className="settings-panel-heading">
              <div className="settings-section-icon">
                <Globe size={19} />
              </div>
              <div>
                <h3>{t("languageRegion")}</h3>
                <p>{t("languageDescription")}</p>
              </div>
            </div>

            <div className="settings-fields-grid">
              <div className="settings-field">
                <label>{t("applicationLanguage")}</label>
                <select
                  name="language"
                  value={draftSettings.language}
                  onChange={handleChange}
                >
                  <option value="en">English</option>
                  <option value="fa">فارسی (دری)</option>
                  <option value="ps">پښتو</option>
                </select>
              </div>

              <div className="settings-field">
                <label>{t("currency")}</label>
                <select
                  name="currency"
                  value={draftSettings.currency}
                  onChange={handleChange}
                >
                  <option value="AFN">
                    AFN - {t("afghanAfghani")}
                  </option>
                  <option value="USD">
                    USD - {t("usDollar")}
                  </option>
                  <option value="EUR">
                    EUR - {t("euro")}
                  </option>
                </select>
              </div>
            </div>
          </section>

          <section className="content-card settings-panel">
            <div className="settings-panel-heading">
              <div className="settings-section-icon">
                <Palette size={19} />
              </div>
              <div>
                <h3>{t("appearance")}</h3>
                <p>{t("appearanceDescription")}</p>
              </div>
            </div>

            <div className="settings-theme-options">
              <button
                type="button"
                className={`settings-theme-option ${
                  draftSettings.theme === "dark" ? "selected" : ""
                }`}
                onClick={() =>
                  setDraftSettings((current) => ({
                    ...current,
                    theme: "dark",
                  }))
                }
              >
                <Moon size={22} />
                <span>{t("darkMode")}</span>
                {draftSettings.theme === "dark" && (
                  <span className="settings-theme-check">✓</span>
                )}
              </button>

              <button
                type="button"
                className={`settings-theme-option ${
                  draftSettings.theme === "light" ? "selected" : ""
                }`}
                onClick={() =>
                  setDraftSettings((current) => ({
                    ...current,
                    theme: "light",
                  }))
                }
              >
                <Sun size={22} />
                <span>{t("lightMode")}</span>
                {draftSettings.theme === "light" && (
                  <span className="settings-theme-check">✓</span>
                )}
              </button>
            </div>
          </section>

          <section className="content-card settings-panel">
            <div className="settings-panel-heading">
              <div className="settings-section-icon">
                <Bell size={19} />
              </div>
              <div>
                <h3>{t("notifications")}</h3>
                <p>{t("notificationsDescription")}</p>
              </div>
            </div>

            <div className="settings-notification-list">
              <div className="settings-notification-item">
                <div className="settings-notification-icon">
                  <Receipt size={17} />
                </div>
                <div className="settings-notification-info">
                  <strong>{t("transactionUpdates")}</strong>
                  <span>{t("transactionUpdatesDescription")}</span>
                </div>
                <Toggle
                  checked={draftSettings.notifications.transactions}
                  onChange={() => handleNotificationChange("transactions")}
                />
              </div>

              <div className="settings-notification-item">
                <div className="settings-notification-icon">
                  <Target size={17} />
                </div>
                <div className="settings-notification-info">
                  <strong>{t("budgetAlerts")}</strong>
                  <span>{t("budgetAlertsDescription")}</span>
                </div>
                <Toggle
                  checked={draftSettings.notifications.budgets}
                  onChange={() => handleNotificationChange("budgets")}
                />
              </div>

              <div className="settings-notification-item">
                <div className="settings-notification-icon">
                  <HandCoins size={17} />
                </div>
                <div className="settings-notification-info">
                  <strong>{t("debtUpdates")}</strong>
                  <span>{t("debtUpdatesDescription")}</span>
                </div>
                <Toggle
                  checked={draftSettings.notifications.debts}
                  onChange={() => handleNotificationChange("debts")}
                />
              </div>

              <div className="settings-notification-item">
                <div className="settings-notification-icon">
                  <Bell size={17} />
                </div>
                <div className="settings-notification-info">
                  <strong>{t("generalReminders")}</strong>
                  <span>{t("generalRemindersDescription")}</span>
                </div>
                <Toggle
                  checked={draftSettings.notifications.reminders}
                  onChange={() => handleNotificationChange("reminders")}
                />
              </div>
            </div>
          </section>

          <section className="content-card settings-panel">
            <div className="settings-panel-heading">
              <div className="settings-section-icon">
                <ShieldCheck size={19} />
              </div>
              <div>
                <h3>{t("security")}</h3>
                <p>{t("securityDescription")}</p>
              </div>
            </div>

            <div className="settings-security-info">
              <ShieldCheck size={20} />
              <div>
                <strong>{t("accountProtection")}</strong>
                <p>{t("securityMessage")}</p>
              </div>
            </div>
          </section>
        </div>

        <aside className="settings-side">
          <div className="content-card settings-summary-card">
            <div className="settings-summary-icon">
              <ImagePlus size={22} />
            </div>
            <h3>{t("personalize")}</h3>
            <p>{t("personalizeDescription")}</p>
          </div>

          <div className="content-card settings-summary-card">
            <div className="settings-summary-icon">
              <Wallet size={22} />
            </div>
            <h3>{t("preferences")}</h3>
            <p>{t("preferencesDescription")}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Settings;
