
import { AlertTriangle, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const translations = {
  en: {
    title: "Delete Transaction?",
    message: "Are you sure you want to delete",
    warning: "This action cannot be undone.",
    cancel: "Cancel",
    delete: "Delete",
    close: "Close",
  },
  fa: {
    title: "حذف تراکنش؟",
    message: "آیا مطمئن هستید که می‌خواهید این تراکنش را حذف کنید؟",
    warning: "این عمل قابل بازگشت نیست.",
    cancel: "لغو",
    delete: "حذف",
    close: "بستن",
  },
  ps: {
    title: "راکړه ورکړه ړنګه کړئ؟",
    message: "ایا ډاډه یاست چې دا راکړه ورکړه ړنګه کړئ؟",
    warning: "دا کړنه بېرته نه شي راګرځېدای.",
    cancel: "لغوه کول",
    delete: "ړنګول",
    close: "بندول",
  },
};

function DeleteModal({
  isOpen,
  onClose,
  onConfirm,
  transaction,
}) {
  const { language } = useLanguage();
  const text = translations[language] || translations.en;

  if (!isOpen || !transaction) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div
        className="delete-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          title={text.close}
        >
          <X size={20} />
        </button>

        <div className="delete-icon">
          <AlertTriangle size={24} />
        </div>

        <h2>{text.title}</h2>

        <p>
          {text.message}
          <strong> "{transaction.title}" </strong>
          {text.warning}
        </p>

        <div className="delete-actions">
          <button
            className="cancel-button"
            onClick={onClose}
          >
            {text.cancel}
          </button>

          <button
            className="confirm-delete-button"
            onClick={onConfirm}
          >
            {text.delete}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
