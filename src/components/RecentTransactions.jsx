
import TransactionRow from "./TransactionRow";
import TransactionToolbar from "./TransactionToolbar";
import { useLanguage } from "../i18n/LanguageContext";

const translations = {
  en: {
    title: "Recent Transactions",
    description: "Your latest financial activity",
    transaction: "Transaction",
    category: "Category",
    date: "Date",
    amount: "Amount",
    actions: "Actions",
    empty: "No transactions found.",
  },
  fa: {
    title: "تراکنش‌های اخیر",
    description: "آخرین فعالیت‌های مالی شما",
    transaction: "تراکنش",
    category: "دسته‌بندی",
    date: "تاریخ",
    amount: "مبلغ",
    actions: "عملیات",
    empty: "هیچ تراکنشی پیدا نشد.",
  },
  ps: {
    title: "وروستۍ راکړې ورکړې",
    description: "ستاسو وروستي مالي فعالیتونه",
    transaction: "راکړه ورکړه",
    category: "کټګوري",
    date: "نېټه",
    amount: "مقدار",
    actions: "کړنې",
    empty: "کومه راکړه ورکړه ونه موندل شوه.",
  },
};

function RecentTransactions({
  transactions,
  deleteTransaction,
  editTransaction,
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
  currency,
}) {
  const { language } = useLanguage();
  const text = translations[language] || translations.en;

  return (
    <div
      className="content-card transactions-card"
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div className="card-header">
        <div>
          <h3>{text.title}</h3>
          <p>{text.description}</p>
        </div>
      </div>

      <TransactionToolbar
        search={search}
        setSearch={setSearch}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
      />

      <div className="transaction-table">
        <div className="table-head">
          <span>{text.transaction}</span>
          <span>{text.category}</span>
          <span>{text.date}</span>
          <span>{text.amount}</span>
          <span>{text.actions}</span>
        </div>

        {transactions.length > 0 ? (
          transactions.map((item) => (
            <TransactionRow
              key={item.id}
              id={item.id}
              title={item.title}
              category={item.category}
              date={item.date}
              amount={item.amount}
              type={item.type}
              currency={currency}
              onDelete={() => deleteTransaction(item.id)}
              onEdit={() => editTransaction(item.id)}
            />
          ))
        ) : (
          <div className="empty-transactions">
            {text.empty}
          </div>
        )}
      </div>
    </div>
  );
}

export default RecentTransactions;
