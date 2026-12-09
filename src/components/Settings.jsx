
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
import "./Settings.css";

const defaultNotifications = {
  transactions: true,
  budgets: true,
  debts: true,
  reminders: false,
};

function Settings({ settings, setSettings }) {
  const [draftSettings, setDraftSettings] = useState({
    ...settings,
    language: settings.language || "en",
    profileImage: settings.profileImage || "",
    notifications: {
      ...defaultNotifications,
      ...settings.notifications,
    },
  });

  const fileInputRef = useRef(null);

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
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Image size must be less than 1 MB.");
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
    <div className="settings-page">
      <div className="settings-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and application preferences.</p>
        </div>

        <button
          className="save-button settings-save-button"
          onClick={handleSave}
        >
          <Save size={17} />
          Save Changes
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
                <h3>Profile Information</h3>
                <p>Manage your personal profile.</p>
              </div>
            </div>

            <div className="settings-avatar-area">
              <div className="settings-avatar">
                {draftSettings.profileImage ? (
                  <img
                    src={draftSettings.profileImage}
                    alt="Profile"
                  />
                ) : (
                  <User size={32} />
                )}
              </div>

              <div className="settings-avatar-actions">
                <strong>Profile Picture</strong>
                <span>JPG, PNG or WEBP. Maximum 1 MB.</span>

                <div className="settings-image-buttons">
                  <button
                    type="button"
                    className="settings-upload-button"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Camera size={15} />
                    Upload Photo
                  </button>

                  {draftSettings.profileImage && (
                    <button
                      type="button"
                      className="settings-remove-button"
                      onClick={removeImage}
                    >
                      <Trash2 size={15} />
                      Remove
                    </button>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageChange}
                />
              </div>
            </div>

            <div className="settings-divider" />

            <div className="settings-field">
              <label>Display Name</label>
              <input
                type="text"
                name="name"
                value={draftSettings.name || ""}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </div>
          </section>

          <section className="content-card settings-panel">
            <div className="settings-panel-heading">
              <div className="settings-section-icon">
                <Globe size={19} />
              </div>
              <div>
                <h3>Language & Region</h3>
                <p>Choose your preferred language and currency.</p>
              </div>
            </div>

            <div className="settings-fields-grid">
              <div className="settings-field">
                <label>Application Language</label>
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
                <label>Currency</label>
                <select
                  name="currency"
                  value={draftSettings.currency}
                  onChange={handleChange}
                >
                  <option value="AFN">AFN - Afghan Afghani</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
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
                <h3>Appearance</h3>
                <p>Customize how ExpenseFlow looks.</p>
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
                <span>Dark Mode</span>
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
                <span>Light Mode</span>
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
                <h3>Notifications</h3>
                <p>Choose which notifications you want to receive.</p>
              </div>
            </div>

            <div className="settings-notification-list">
              <div className="settings-notification-item">
                <div className="settings-notification-icon">
                  <Receipt size={17} />
                </div>
                <div className="settings-notification-info">
                  <strong>Transaction Updates</strong>
                  <span>Notifications about transactions.</span>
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
                  <strong>Budget Alerts</strong>
                  <span>Alerts when approaching budget limits.</span>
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
                  <strong>Debt Updates</strong>
                  <span>Reminders about debts and payments.</span>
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
                  <strong>General Reminders</strong>
                  <span>General account reminders.</span>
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
                <h3>Security</h3>
                <p>Keep your account safe and secure.</p>
              </div>
            </div>

            <div className="settings-security-info">
              <ShieldCheck size={20} />
              <div>
                <strong>Account Protection</strong>
                <p>
                  Your account is protected by secure login sessions.
                  Password management will be available here soon.
                </p>
              </div>
            </div>
          </section>
        </div>

        <aside className="settings-side">
          <div className="content-card settings-summary-card">
            <div className="settings-summary-icon">
              <ImagePlus size={22} />
            </div>
            <h3>Personalize ExpenseFlow</h3>
            <p>
              Customize your profile, language, currency and experience
              to make ExpenseFlow work the way you prefer.
            </p>
          </div>

          <div className="content-card settings-summary-card">
            <div className="settings-summary-icon">
              <ShieldCheck size={22} />
            </div>
            <h3>Your Preferences</h3>
            <p>
              Your settings are saved in this browser. Profile image
              cloud storage and account-wide synchronization will be
              added with the backend integration.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Settings;
