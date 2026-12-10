
import { Search, SlidersHorizontal } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const translations = {
  en: {
    search: "Search transactions...",
    allTypes: "All Types",
    income: "Income",
    expense: "Expense",
    allCategories: "All Categories",
    food: "Food",
    shopping: "Shopping",
    transport: "Transport",
    work: "Work",
    technology: "Technology",
  },
  fa: {
    search: "جستجوی تراکنش‌ها...",
    allTypes: "همه انواع",
    income: "درآمد",
    expense: "مصرف",
    allCategories: "همه دسته‌بندی‌ها",
    food: "غذا",
    shopping: "خرید",
    transport: "حمل‌ونقل",
    work: "کار",
    technology: "تکنولوژی",
  },
  ps: {
    search: "د راکړو ورکړو لټون...",
    allTypes: "ټول ډولونه",
    income: "عاید",
    expense: "لګښت",
    allCategories: "ټولې کټګورۍ",
    food: "خواړه",
    shopping: "پېرودنه",
    transport: "ترانسپورت",
    work: "کار",
    technology: "ټکنالوژي",
  },
};

function TransactionToolbar({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
}) {
  const { language } = useLanguage();
  const text = translations[language] || translations.en;

  return (
    <div
      className="transaction-toolbar"
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div className="search-box">
        <Search size={18} />

        <input
          type="text"
          placeholder={text.search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <div className="filter-select">
          <SlidersHorizontal size={17} />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="all">{text.allTypes}</option>
            <option value="income">{text.income}</option>
            <option value="expense">{text.expense}</option>
          </select>
        </div>

        <select
          className="category-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">{text.allCategories}</option>
          <option value="Food">{text.food}</option>
          <option value="Shopping">{text.shopping}</option>
          <option value="Transport">{text.transport}</option>
          <option value="Work">{text.work}</option>
          <option value="Technology">{text.technology}</option>
        </select>
      </div>
    </div>
  );
}

export default TransactionToolbar;
