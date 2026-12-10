
import { X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const translations = {
  en: {
    editTransaction: "Edit Transaction",
    addDescription: "Add a new financial transaction",
    editDescription: "Update your transaction details",
    title: "Title",
    titlePlaceholder: "e.g. Restaurant",
    amount: "Amount",
    amountPlaceholder: "e.g. 500",
    type: "Type",
    expense: "Expense",
    income: "Income",
    category: "Category",
    food: "Food",
    shopping: "Shopping",
    transport: "Transport",
    work: "Work",
    technology: "Technology",
    date: "Date",
    cancel: "Cancel",
    update: "Update Transaction",
    add: "Add Transaction",
    close: "Close",
  },
  fa: {
    editTransaction: "ویرایش تراکنش",
    addDescription: "افزودن تراکنش مالی جدید",
    editDescription: "جزئیات تراکنش خود را ویرایش کنید",
    title: "عنوان",
    titlePlaceholder: "مثلاً رستورانت",
    amount: "مبلغ",
    amountPlaceholder: "مثلاً ۵۰۰",
    type: "نوع",
    expense: "مصرف",
    income: "درآمد",
    category: "دسته‌بندی",
    food: "غذا",
    shopping: "خرید",
    transport: "حمل‌ونقل",
    work: "کار",
    technology: "تکنولوژی",
    date: "تاریخ",
    cancel: "لغو",
    update: "به‌روزرسانی تراکنش",
    add: "افزودن تراکنش",
    close: "بستن",
  },
  ps: {
    editTransaction: "د راکړې ورکړې سمون",
    addDescription: "نوې مالي راکړه ورکړه اضافه کړئ",
    editDescription: "د خپلې راکړې ورکړې معلومات تازه کړئ",
    title: "سرلیک",
    titlePlaceholder: "لکه رستورانت",
    amount: "مقدار",
    amountPlaceholder: "لکه ۵۰۰",
    type: "ډول",
    expense: "لګښت",
    income: "عاید",
    category: "کټګوري",
    food: "خواړه",
    shopping: "پېرودنه",
    transport: "ترانسپورت",
    work: "کار",
    technology: "ټکنالوژي",
    date: "نېټه",
    cancel: "لغوه کول",
    update: "راکړه ورکړه تازه کړئ",
    add: "راکړه ورکړه اضافه کړئ",
    close: "بندول",
  },
};

function TransactionModal({
  isOpen,
  onClose,
  formData,
  setFormData,
  onSubmit,
  isEditing,
}) {
  const { language } = useLanguage();
  const text = translations[language] || translations.en;

  if (!isOpen) {
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div
        className="transaction-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2>
              {isEditing
                ? text.editTransaction
                : text.add}
            </h2>

            <p>
              {isEditing
                ? text.editDescription
                : text.addDescription}
            </p>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
            title={text.close}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label>{text.title}</label>

            <input
              type="text"
              name="title"
              placeholder={text.titlePlaceholder}
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>{text.amount}</label>

            <input
              type="number"
              name="amount"
              placeholder={text.amountPlaceholder}
              value={formData.amount}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{text.type}</label>

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="expense">{text.expense}</option>
                <option value="income">{text.income}</option>
              </select>
            </div>

            <div className="form-group">
              <label>{text.category}</label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Food">{text.food}</option>
                <option value="Shopping">{text.shopping}</option>
                <option value="Transport">{text.transport}</option>
                <option value="Work">{text.work}</option>
                <option value="Technology">{text.technology}</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>{text.date}</label>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              {text.cancel}
            </button>

            <button
              type="submit"
              className="save-button"
            >
              {isEditing ? text.update : text.add}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionModal;
