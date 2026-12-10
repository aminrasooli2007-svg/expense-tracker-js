
import CategoryItem from "./CategoryItem";
import { useLanguage } from "../i18n/LanguageContext";

const translations = {
  en: {
    title: "Expenses by Category",
    subtitle: "This month's expenses",
    empty: "No expenses recorded yet.",
  },
  fa: {
    title: "مصارف بر اساس دسته‌بندی",
    subtitle: "مصارف این ماه",
    empty: "هنوز هیچ مصرفی ثبت نشده است.",
  },
  ps: {
    title: "د لګښتونو وېش د کټګورۍ له مخې",
    subtitle: "د دې میاشتې لګښتونه",
    empty: "تر اوسه هېڅ لګښت نه دی ثبت شوی.",
  },
};

function ExpenseCategories({
  transactions,
  totalExpenses,
  currency,
}) {
  const { language } = useLanguage();
  const text = translations[language] || translations.en;

  const expenses = transactions.filter((transaction) => {
    return transaction.type === "expense";
  });

  const categoryTotals = expenses.reduce((acc, transaction) => {
    acc[transaction.category] =
      (acc[transaction.category] || 0) + transaction.amount;

    return acc;
  }, {});

  return (
    <div
      className="content-card categories-card"
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div className="card-header">
        <div>
          <h3>{text.title}</h3>
          <p>{text.subtitle}</p>
        </div>
      </div>

      <div className="categories-list">
        {Object.entries(categoryTotals).length > 0 ? (
          Object.entries(categoryTotals).map(([category, amount]) => {
            const percentage =
              totalExpenses > 0
                ? (amount / totalExpenses) * 100
                : 0;

            return (
              <CategoryItem
                key={category}
                category={category}
                amount={amount}
                percentage={percentage}
                currency={currency}
              />
            );
          })
        ) : (
          <p>{text.empty}</p>
        )}
      </div>
    </div>
  );
}

export default ExpenseCategories;
