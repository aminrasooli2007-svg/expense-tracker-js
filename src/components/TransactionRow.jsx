
import {
  Utensils,
  BriefcaseBusiness,
  Car,
  ShoppingCart,
  Laptop,
  Trash2,
  Pencil,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const translations = {
  en: {
    Food: "Food",
    Shopping: "Shopping",
    Transport: "Transport",
    Work: "Work",
    Technology: "Technology",
    edit: "Edit transaction",
    delete: "Delete transaction",
  },
  fa: {
    Food: "غذا",
    Shopping: "خرید",
    Transport: "حمل‌ونقل",
    Work: "کار",
    Technology: "تکنولوژی",
    edit: "ویرایش تراکنش",
    delete: "حذف تراکنش",
  },
  ps: {
    Food: "خواړه",
    Shopping: "پېرودنه",
    Transport: "ترانسپورت",
    Work: "کار",
    Technology: "ټکنالوژي",
    edit: "د راکړې ورکړې سمون",
    delete: "راکړه ورکړه ړنګول",
  },
};

function TransactionRow({
  id,
  title,
  category,
  date,
  amount,
  type,
  currency,
  onDelete,
  onEdit,
}) {
  const { language } = useLanguage();
  const text = translations[language] || translations.en;

  const categoryIcons = {
    Food: Utensils,
    Shopping: ShoppingCart,
    Transport: Car,
    Work: BriefcaseBusiness,
    Technology: Laptop,
  };

  const Icon = categoryIcons[category] || Utensils;

  return (
    <div
      className="transaction-row"
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div className="transaction-name">
        <div className="transaction-icon expense">
          <Icon size={18} />
        </div>

        <strong>{title}</strong>
      </div>

      <span className="category-name">
        {text[category] || category}
      </span>

      <span className="transaction-date">
        {date}
      </span>

      <span className={`transaction-amount ${type}`}>
        {type === "income" ? "+" : "-"}{" "}
        {Number(amount).toLocaleString()} {currency}
      </span>

      <div className="transaction-actions">
        <button
          className="edit-button"
          onClick={() => onEdit(id)}
          title={text.edit}
          aria-label={text.edit}
        >
          <Pencil size={16} />
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(id)}
          title={text.delete}
          aria-label={text.delete}
        >
          <Trash2 size={17} />
        </button>
      </div>
    </div>
  );
}

export default TransactionRow;
