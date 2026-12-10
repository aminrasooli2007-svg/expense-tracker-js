
import SummaryCard from "./SummaryCard";
import { useLanguage } from "../i18n/LanguageContext";

const translations = {
  en: {
    balance: "Total Balance",
    income: "Total Income",
    expenses: "Total Expenses",
    transactions: "Total Transactions",
  },
  fa: {
    balance: "موجودی کل",
    income: "مجموع درآمد",
    expenses: "مجموع مصارف",
    transactions: "تعداد کل تراکنش‌ها",
  },
  ps: {
    balance: "ټولیز بیلانس",
    income: "ټول عاید",
    expenses: "ټول لګښتونه",
    transactions: "د راکړو ورکړو ټول شمېر",
  },
};

function SummaryCards({
  totalIncome,
  totalExpenses,
  balance,
  totalTransactions,
  currency,
}) {
  const { language } = useLanguage();
  const text = translations[language] || translations.en;

  return (
    <section
      className="summary-grid"
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <SummaryCard
        title={text.balance}
        amount={balance}
        type="balance"
        currency={currency}
      />

      <SummaryCard
        title={text.income}
        amount={totalIncome}
        type="income"
        currency={currency}
      />

      <SummaryCard
        title={text.expenses}
        amount={totalExpenses}
        type="expense"
        currency={currency}
      />

      <SummaryCard
        title={text.transactions}
        amount={totalTransactions}
        type="transaction"
      />
    </section>
  );
}

export default SummaryCards;
