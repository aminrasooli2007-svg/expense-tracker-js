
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
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import "./Settings.css";

const defaultNotifications = {
  transactions: true,
  budgets: true,
  debts: true,
  reminders: false,
};

function Settings({ settings, setSettings, onNotify }) {
  const { t, language } = useLanguage();
  const fileInputRef = useRef(null);

  const [draftSettings, setDraftSettings] = useState(settings);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [imageError, setImageError] = useState("");

  const isRTL = language === "fa" || language === "ps";

  const messages = {
    en: {
      confirmTitle: "Save changes?",
      confirmDescription:
        "Are you sure you want to save your settings?",
      confirm: "Yes, save changes",
      cancel: "Cancel",
      saved: "Your settings have been saved successfully.",
      imageInvalid: "Please select a valid JPG, PNG or WebP image.",
      imageLarge: "The selected image could not be processed.",
      imageSuccess: "Profile image updated.",
      imageRemoved: "Profile image removed.",
      profile: "Profile",
      profileDescription: "Manage your personal information.",
      profilePicture: "Profile Picture",
      uploadPhoto: "Upload Photo",
      changePhoto: "Change Photo",
      remove: "Remove",
      displayName: "Display Name",
      languageRegion: "Language & Region",
      languageDescription: "Choose your preferred language and currency.",
      applicationLanguage: "Application Language",
      currency: "Currency",
      appearance: "Appearance",
      appearanceDescription: "Customize the look of your application.",
      darkMode: "Dark Mode",
      lightMode: "Light Mode",
      notifications: "Notifications",
      notificationsDescription: "Choose which notifications you want to receive.",
      transactionUpdates: "Transaction Updates",
      transactionUpdatesDescription: "Receive notifications about your transactions.",
      budgetAlerts: "Budget Alerts",
      budgetAlertsDescription: "Get notified about your budget limits.",
      debtUpdates: "Debt Updates",
      debtUpdatesDescription: "Receive updates about your debts.",
      generalReminders: "General Reminders",
      generalRemindersDescription: "Receive general reminders and updates.",
      security: "Security",
      securityDescription: "Your account and personal information.",
      accountProtection: "Account Protection",
      securityMessage:
        "Your account is protected by secure authentication. Keep your login details private.",
      personalize: "Personalize Your Experience",
      personalizeDescription:
        "Customize ExpenseFlow to match your preferences.",
      preferences: "Your Preferences",
      preferencesDescription:
        "Your selected preferences are applied throughout the application.",
      afghanAfghani: "Afghan Afghani",
      usDollar: "US Dollar",
      euro: "Euro",
      saving: "Saving...",
    },
    fa: {
      confirmTitle: "ذخیره تغییرات؟",
      confirmDescription: "آیا مطمئن هستید که می‌خواهید تنظیمات را ذخیره کنید؟",
      confirm: "بله، ذخیره کن",
      cancel: "لغو",
      saved: "تنظیمات شما با موفقیت ذخیره شد.",
      imageInvalid: "لطفاً یک تصویر معتبر JPG، PNG یا WebP انتخاب کنید.",
      imageLarge: "پردازش تصویر انتخاب‌شده امکان‌پذیر نبود.",
      imageSuccess: "عکس پروفایل به‌روزرسانی شد.",
      imageRemoved: "عکس پروفایل حذف شد.",
      profile: "پروفایل",
      profileDescription: "اطلاعات شخصی خود را مدیریت کنید.",
      profilePicture: "عکس پروفایل",
      uploadPhoto: "آپلود عکس",
      changePhoto: "تغییر عکس",
      remove: "حذف",
      displayName: "نام نمایشی",
      languageRegion: "زبان و منطقه",
      languageDescription: "زبان و واحد پول مورد نظر خود را انتخاب کنید.",
      applicationLanguage: "زبان برنامه",
      currency: "واحد پول",
      appearance: "ظاهر برنامه",
      appearanceDescription: "ظاهر برنامه را مطابق سلیقه خود تنظیم کنید.",
      darkMode: "حالت تاریک",
      lightMode: "حالت روشن",
      notifications: "اعلان‌ها",
      notificationsDescription: "اعلان‌هایی را که می‌خواهید دریافت کنید انتخاب کنید.",
      transactionUpdates: "به‌روزرسانی تراکنش‌ها",
      transactionUpdatesDescription: "درباره تراکنش‌های خود اعلان دریافت کنید.",
      budgetAlerts: "هشدارهای بودجه",
      budgetAlertsDescription: "درباره محدودیت‌های بودجه اعلان دریافت کنید.",
      debtUpdates: "به‌روزرسانی بدهی‌ها",
      debtUpdatesDescription: "درباره بدهی‌های خود اعلان دریافت کنید.",
      generalReminders: "یادآوری‌های عمومی",
      generalRemindersDescription: "یادآوری‌ها و اطلاعیه‌های عمومی دریافت کنید.",
      security: "امنیت",
      securityDescription: "حساب کاربری و اطلاعات شخصی شما.",
      accountProtection: "محافظت از حساب",
      securityMessage:
        "حساب شما با سیستم احراز هویت امن محافظت می‌شود. اطلاعات ورود خود را محرمانه نگه دارید.",
      personalize: "شخصی‌سازی تجربه شما",
      personalizeDescription: "ExpenseFlow را مطابق سلیقه خود تنظیم کنید.",
      preferences: "تنظیمات انتخاب‌شده",
      preferencesDescription: "تنظیمات انتخابی شما در سراسر برنامه اعمال می‌شوند.",
      afghanAfghani: "افغانی",
      usDollar: "دالر آمریکا",
      euro: "یورو",
      saving: "در حال ذخیره...",
    },
    ps: {
      confirmTitle: "بدلونونه خوندي کړئ؟",
      confirmDescription: "ایا ډاډه یاست چې غواړئ خپل تنظیمات خوندي کړئ؟",
      confirm: "هو، خوندي یې کړئ",
      cancel: "لغوه کول",
      saved: "ستاسو تنظیمات په بریالیتوب خوندي شول.",
      imageInvalid: "مهرباني وکړئ یوه معتبره JPG، PNG یا WebP انځور وټاکئ.",
      imageLarge: "ټاکل شوی انځور پروسس نه شو.",
      imageSuccess: "د پروفایل انځور تازه شو.",
      imageRemoved: "د پروفایل انځور لرې شو.",
      profile: "پروفایل",
      profileDescription: "خپل شخصي معلومات تنظیم کړئ.",
      profilePicture: "د پروفایل انځور",
      uploadPhoto: "انځور پورته کړئ",
      changePhoto: "انځور بدل کړئ",
      remove: "لرې کول",
      displayName: "ښودل کېدونکی نوم",
      languageRegion: "ژبه او سیمه",
      languageDescription: "خپله خوښه ژبه او پیسې وټاکئ.",
      applicationLanguage: "د اپلیکیشن ژبه",
      currency: "پیسې",
      appearance: "بڼه",
      appearanceDescription: "د اپلیکیشن بڼه د خپلې خوښې سره برابره کړئ.",
      darkMode: "تیاره بڼه",
      lightMode: "روښانه بڼه",
      notifications: "خبرتیاوې",
      notificationsDescription: "هغه خبرتیاوې وټاکئ چې ترلاسه کول یې غواړئ.",
      transactionUpdates: "د راکړې ورکړې خبرتیاوې",
      transactionUpdatesDescription: "د خپلو راکړو ورکړو په اړه خبرتیاوې ترلاسه کړئ.",
      budgetAlerts: "د بودیجې خبرتیاوې",
      budgetAlertsDescription: "د بودیجې د محدودیتونو په اړه خبرتیا ترلاسه کړئ.",
      debtUpdates: "د پورونو خبرتیاوې",
      debtUpdatesDescription: "د خپلو پورونو په اړه تازه معلومات ترلاسه کړئ.",
      generalReminders: "عمومي یادونې",
      generalRemindersDescription: "عمومي یادونې او خبرتیاوې ترلاسه کړئ.",
      security: "امنیت",
      securityDescription: "ستاسو حساب او شخصي معلومات.",
      accountProtection: "د حساب ساتنه",
      securityMessage:
        "ستاسو حساب د خوندي تصدیق له لارې ساتل کېږي. د ننوتلو معلومات مو پټ وساتئ.",
      personalize: "خپله تجربه شخصي کړئ",
      personalizeDescription: "ExpenseFlow د خپلې خوښې سره برابر کړئ.",
      preferences: "ستاسو خوښې",
      preferencesDescription: "ستاسو ټاکل شوي تنظیمات په ټول اپلیکیشن کې پلي کېږي.",
      afghanAfghani: "افغانۍ",
      usDollar: "امریکایي ډالر",
      euro: "یورو",
      saving: "خوندي کېږي...",
    },
  };

  const text = messages[language] || messages.en;

  useEffect(() => {
    setDraftSettings({
      ...settings,
      notifications: {
        ...defaultNotifications,
        ...(settings.notifications || {}),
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

  const handleNotificationChange = (key) => {
    setDraftSettings((current) => ({
      ...current,
      notifications: {
        ...current.notifications,
        [key]: !current.notifications[key],
      },
    }));
  };

  const compressImage = (file) =>
    new Promise((resolve, reject) => {
      const image = new Image();
      const reader = new FileReader();

      reader.onload = () => {
        image.src = reader.result;
      };

      reader.onerror = () => reject(new Error("read-error"));

      image.onload = () => {
        const maxDimension = 512;
        let width = image.width;
        let height = image.height;

        if (width > height && width > maxDimension) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else if (height > maxDimension) {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");

        if (!context) {
          reject(new Error("canvas-error"));
          return;
        }

        context.drawImage(image, 0, 0, width, height);

        const compressedImage = canvas.toDataURL("image/jpeg", 0.75);

        if (compressedImage.length > 500000) {
          resolve(canvas.toDataURL("image/jpeg", 0.55));
          return;
        }

        resolve(compressedImage);
      };

      image.onerror = () => reject(new Error("image-error"));

      reader.readAsDataURL(file);
    });

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImageError("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setImageError(text.imageInvalid);
      event.target.value = "";
      return;
    }

    try {
      const compressedImage = await compressImage(file);

      setDraftSettings((current) => ({
        ...current,
        profileImage: compressedImage,
      }));

      onNotify?.(text.imageSuccess, "success");
    } catch {
      setImageError(text.imageLarge);
      onNotify?.(text.imageLarge, "error");
    }

    event.target.value = "";
  };

  const removeImage = () => {
    setDraftSettings((current) => ({
      ...current,
      profileImage: "",
    }));

    setImageError("");
    onNotify?.(text.imageRemoved, "success");
  };

  const handleSave = () => {
    setIsConfirmOpen(true);
  };

  const confirmSave = () => {
    if (isSaving) return;

    setIsSaving(true);

    try {
      setSettings({
        ...draftSettings,
        notifications: {
          ...defaultNotifications,
          ...draftSettings.notifications,
        },
      });

      setIsConfirmOpen(false);
      onNotify?.(text.saved, "success");
    } catch {
      onNotify?.("Could not save settings.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const Toggle = ({ active, onClick, label }) => (
    <button
      type="button"
      className={`settings-toggle ${active ? "active" : ""}`}
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
    >
      <span />
    </button>
  );

  const notificationItems = [
    {
      key: "transactions",
      icon: Receipt,
      title: t("transactionUpdates"),
      description: t("transactionUpdatesDescription"),
    },
    {
      key: "budgets",
      icon: Target,
      title: t("budgetAlerts"),
      description: t("budgetAlertsDescription"),
    },
    {
      key: "debts",
      icon: HandCoins,
      title: t("debtUpdates"),
      description: t("debtUpdatesDescription"),
    },
    {
      key: "reminders",
      icon: Bell,
      title: t("generalReminders"),
      description: t("generalRemindersDescription"),
    },
  ];

  return (
    <div className="settings-page" dir={isRTL ? "rtl" : "ltr"}>
      <div className="settings-heading">
        <div>
          <h1>{t("settings")}</h1>
          <p>{text.personalizeDescription}</p>
        </div>

        <button
          type="button"
          className="primary-button settings-save-button"
          onClick={handleSave}
        >
          <Save size={17} />
          {t("saveChanges")}
        </button>
      </div>

      <div className="settings-layout">
        <div className="settings-main">
          <section className="settings-panel content-card">
            <div className="settings-panel-heading">
              <User size={21} />
              <div>
                <h3>{text.profile}</h3>
                <p>{text.profileDescription}</p>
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
                  <User size={35} />
                )}
              </div>

              <div className="settings-avatar-actions">
                <strong>{text.profilePicture}</strong>
                <span>JPG, PNG, WebP</span>

                <div className="settings-image-buttons">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    hidden
                    onChange={handleImageChange}
                  />

                  <button
                    type="button"
                    className="settings-upload-button"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {draftSettings.profileImage ? (
                      <Camera size={15} />
                    ) : (
                      <ImagePlus size={15} />
                    )}
                    {draftSettings.profileImage
                      ? text.changePhoto
                      : text.uploadPhoto}
                  </button>

                  {draftSettings.profileImage && (
                    <button
                      type="button"
                      className="settings-remove-button"
                      onClick={removeImage}
                    >
                      <Trash2 size={14} />
                      {text.remove}
                    </button>
                  )}
                </div>

                {imageError && (
                  <span className="settings-image-error">
                    {imageError}
                  </span>
                )}
              </div>
            </div>

            <div className="settings-divider" />

            <div className="settings-fields-grid">
              <div className="settings-field">
                <label htmlFor="settings-name">
                  {text.displayName}
                </label>
                <input
                  id="settings-name"
                  name="name"
                  type="text"
                  value={draftSettings.name || ""}
                  onChange={handleChange}
                  placeholder={text.displayName}
                />
              </div>
            </div>
          </section>

          <section className="settings-panel content-card">
            <div className="settings-panel-heading">
              <Globe size={21} />
              <div>
                <h3>{text.languageRegion}</h3>
                <p>{text.languageDescription}</p>
              </div>
            </div>

            <div className="settings-fields-grid">
              <div className="settings-field">
                <label htmlFor="settings-language">
                  {text.applicationLanguage}
                </label>
                <select
                  id="settings-language"
                  name="language"
                  value={draftSettings.language || "en"}
                  onChange={handleChange}
                >
                  <option value="en">English</option>
                  <option value="fa">فارسی / دری</option>
                  <option value="ps">پښتو</option>
                </select>
              </div>

              <div className="settings-field">
                <label htmlFor="settings-currency">
                  {text.currency}
                </label>
                <select
                  id="settings-currency"
                  name="currency"
                  value={draftSettings.currency || "AFN"}
                  onChange={handleChange}
                >
                  <option value="AFN">{text.afghanAfghani} (AFN)</option>
                  <option value="USD">{text.usDollar} (USD)</option>
                  <option value="EUR">{text.euro} (EUR)</option>
                </select>
              </div>
            </div>
          </section>

          <section className="settings-panel content-card">
            <div className="settings-panel-heading">
              <Palette size={21} />
              <div>
                <h3>{text.appearance}</h3>
                <p>{text.appearanceDescription}</p>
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
                <span>{text.darkMode}</span>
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
                <span>{text.lightMode}</span>
                {draftSettings.theme === "light" && (
                  <span className="settings-theme-check">✓</span>
                )}
              </button>
            </div>
          </section>

          <section className="settings-panel content-card">
            <div className="settings-panel-heading">
              <Bell size={21} />
              <div>
                <h3>{text.notifications}</h3>
                <p>{text.notificationsDescription}</p>
              </div>
            </div>

            <div className="settings-notification-list">
              {notificationItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    className="settings-notification-item"
                    key={item.key}
                  >
                    <div className="settings-notification-icon">
                      <Icon size={18} />
                    </div>

                    <div className="settings-notification-info">
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                    </div>

                    <Toggle
                      active={Boolean(
                        draftSettings.notifications?.[item.key],
                      )}
                      onClick={() =>
                        handleNotificationChange(item.key)
                      }
                      label={item.title}
                    />
                  </div>
                );
              })}
            </div>
          </section>

          <section className="settings-panel content-card">
            <div className="settings-panel-heading">
              <ShieldCheck size={21} />
              <div>
                <h3>{text.security}</h3>
                <p>{text.securityDescription}</p>
              </div>
            </div>

            <div className="settings-security-info">
              <ShieldCheck size={23} />
              <div>
                <strong>{text.accountProtection}</strong>
                <p>{text.securityMessage}</p>
              </div>
            </div>
          </section>
        </div>

        <div className="settings-side">
          <div className="settings-summary-card content-card">
            <div className="settings-summary-icon">
              <Palette size={21} />
            </div>
            <h3>{text.personalize}</h3>
            <p>{text.personalizeDescription}</p>
          </div>

          <div className="settings-summary-card content-card">
            <div className="settings-summary-icon">
              <Wallet size={21} />
            </div>
            <h3>{text.preferences}</h3>
            <p>{text.preferencesDescription}</p>
          </div>
        </div>
      </div>

      {isConfirmOpen && (
        <div
          className="settings-confirm-overlay"
          onClick={() => setIsConfirmOpen(false)}
        >
          <div
            className="settings-confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-confirm-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="settings-confirm-close"
              onClick={() => setIsConfirmOpen(false)}
              aria-label={text.cancel}
            >
              <X size={19} />
            </button>

            <div className="settings-confirm-icon">
              <AlertCircle size={27} />
            </div>

            <h3 id="settings-confirm-title">
              {text.confirmTitle}
            </h3>

            <p>{text.confirmDescription}</p>

            <div className="settings-confirm-actions">
              <button
                type="button"
                className="settings-confirm-cancel"
                onClick={() => setIsConfirmOpen(false)}
                disabled={isSaving}
              >
                {text.cancel}
              </button>

              <button
                type="button"
                className="settings-confirm-save"
                onClick={confirmSave}
                disabled={isSaving}
              >
                <CheckCircle2 size={16} />
                {isSaving ? text.saving : text.confirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;
