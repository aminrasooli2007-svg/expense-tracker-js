
import { useEffect, useMemo, useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Receipt,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  CalendarDays,
  Lightbulb,
  CheckCircle2,
  Target,
  HandCoins,
  AlertCircle,
  CreditCard,
} from "lucide-react";

import { api } from "../lib/api";
import { useLanguage } from "../i18n/LanguageContext";
import "./Reports.css";

const categoryColors = [
  "#635bdb",
  "#25bfa1",
  "#f4b740",
  "#ec79a8",
  "#45b8e8",
  "#a78bfa",
  "#f07845",
  "#64748b",
];

const categoryTranslations = {
  fa: {
    Food: "غذا",
    Fooding: "غذا",
    Shopping: "خرید",
    Transport: "حمل‌ونقل",
    Transportation: "حمل‌ونقل",
    Health: "صحت",
    Healthcare: "خدمات صحی",
    Education: "آموزش",
    Entertainment: "سرگرمی",
    Bills: "قبض‌ها",
    Housing: "مسکن",
    Rent: "کرایه",
    Travel: "سفر",
    Groceries: "مواد غذایی",
    Salary: "معاش",
    Freelance: "کار آزاد",
    Business: "تجارت",
    Other: "سایر",
    Others: "سایر",
    Utilities: "خدمات شهری",
    Restaurant: "رستورانت",
    Restaurants: "رستورانت‌ها",
    Clothes: "لباس",
    Clothing: "پوشاک",
    Personal: "شخصی",
    Family: "خانواده",
    Gifts: "هدایا",
    Sports: "ورزش",
    Technology: "تکنولوژی",
    Internet: "اینترنت",
    Phone: "تلفن",
    Medical: "درمانی",
    Savings: "پس‌انداز",
    Investment: "سرمایه‌گذاری",
  },
  ps: {
    Food: "خواړه",
    Fooding: "خواړه",
    Shopping: "پېرودنه",
    Transport: "ترانسپورت",
    Transportation: "ترانسپورت",
    Health: "روغتیا",
    Healthcare: "روغتیايي خدمتونه",
    Education: "زده کړه",
    Entertainment: "ساعتېري",
    Bills: "بیلونه",
    Housing: "کور",
    Rent: "کرایه",
    Travel: "سفر",
    Groceries: "خوراکي توکي",
    Salary: "معاش",
    Freelance: "خپلواک کار",
    Business: "سوداګري",
    Other: "نور",
    Others: "نور",
    Utilities: "ښاري خدمات",
    Restaurant: "رستورانت",
    Restaurants: "رستورانتونه",
    Clothes: "جامې",
    Clothing: "کالي",
    Personal: "شخصي",
    Family: "کورنۍ",
    Gifts: "ډالۍ",
    Sports: "ورزش",
    Technology: "ټکنالوژي",
    Internet: "انټرنېټ",
    Phone: "ټیلیفون",
    Medical: "درملنه",
    Savings: "سپما",
    Investment: "پانګونه",
  },
};

const formatMoney = (amount) =>
  `${Number(amount || 0).toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })} AFN`;

function StatCard({ title, amount, icon: Icon, note }) {
  return (
    <article className="report-stat-card">
      <div className="report-stat-top">
        <span>{title}</span>
        <div className="report-stat-icon">
          <Icon size={19} />
        </div>
      </div>

      <h3 className="report-stat-value">{amount}</h3>

      <div className="report-stat-bottom">
        <span>{note}</span>
      </div>
    </article>
  );
}

function Reports() {
  const { language } = useLanguage();

  const currentLanguage = translations[language] ? language : "en";
  const t = (key) =>
    translations[currentLanguage][key] || translations.en[key] || key;

  const isRTL = currentLanguage !== "en";

  const translateCategory = (name) => {
    if (!name || currentLanguage === "en") return name;

    const normalizedName = String(name).trim();

    return (
      categoryTranslations[currentLanguage]?.[normalizedName] ||
      normalizedName
    );
  };

  const [period, setPeriod] = useState("year");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchReport = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.reports.get(period);

        if (active) {
          setReport(response.data.report);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load report.");
          setReport(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchReport();

    return () => {
      active = false;
    };
  }, [period, retryKey]);

  const summary = report?.summary || {
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
    savingsRate: 0,
    totalTransactions: 0,
  };

  const debtSummary = report?.debtSummary || {
    totalOwedToMe: 0,
    totalIOwe: 0,
    netDebt: 0,
    overdueDebts: 0,
    overdueAmount: 0,
    totalDebtPayments: 0,
    paymentCount: 0,
    totalDebtRecords: 0,
  };

  const chartData = report?.chartData || [];
  const categoryData = report?.categoryData || [];

  const totalIncome = Number(summary.totalIncome || 0);
  const totalExpenses = Number(summary.totalExpenses || 0);
  const balance = Number(summary.balance || 0);
  const savingsRate = Number(summary.savingsRate || 0);

  const totalCategoryExpenses = categoryData.reduce(
    (total, category) => total + Number(category.amount || 0),
    0
  );

  const maxValue = Math.max(
    1,
    ...chartData.map((item) =>
      Math.max(
        Number(item.income || 0),
        Number(item.expenses || 0)
      )
    )
  );

  const categoryGradient = useMemo(() => {
    if (!categoryData.length || totalCategoryExpenses <= 0) {
      return "#e9edf4 0% 100%";
    }

    let current = 0;

    return categoryData
      .map((category, index) => {
        const start = current;

        current +=
          (Number(category.amount || 0) / totalCategoryExpenses) *
          100;

        return `${categoryColors[index % categoryColors.length]} ${start}% ${current}%`;
      })
      .join(", ");
  }, [categoryData, totalCategoryExpenses]);

  const periodLabel =
    period === "month"
      ? t("thisMonth").toLowerCase()
      : period === "six"
        ? t("sixMonths").toLowerCase()
        : t("thisYear").toLowerCase();

  const handleExport = () => {
    if (!report) return;

    const rows = [
      ["ExpenseFlow Report"],
      [t("period"), periodLabel],
      [],
      [t("financialSummary")],
      [t("totalIncome") + " (AFN)", totalIncome],
      [t("totalExpenses") + " (AFN)", totalExpenses],
      [t("netBalance") + " (AFN)", balance],
      [t("savingsRate") + " (%)", savingsRate],
      [t("totalTransactions"), summary.totalTransactions],
      [],
      [t("debtSummary")],
      [t("owedToMeExport"), debtSummary.totalOwedToMe],
      [t("iOweExport"), debtSummary.totalIOwe],
      [t("netDebtExport"), debtSummary.netDebt],
      [t("overdueExport"), debtSummary.overdueDebts],
      [t("overdueAmount"), debtSummary.overdueAmount],
      [t("debtPaymentsExport"), debtSummary.totalDebtPayments],
      [t("paymentCount"), debtSummary.paymentCount],
      [t("debtRecords"), debtSummary.totalDebtRecords],
      [],
      [t("period"), t("incomeExport"), t("expensesExport")],
      ...chartData.map((item) => [
        item.label,
        item.income,
        item.expenses,
      ]),
      [],
      [t("category"), t("amount"), t("percentage")],
      ...categoryData.map((category) => [
        translateCategory(category.name),
        category.amount,
        category.percentage,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `expenseflow-report-${period}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const topCategory = categoryData[0];

  return (
    <section className="reports-page" dir={isRTL ? "rtl" : "ltr"}>
      <div className="reports-heading">
        <div>
          <div className="reports-title-row">
            <div className="reports-title-icon">
              <TrendingUp size={22} />
            </div>

            <h1 className="reports-title">{t("title")}</h1>
          </div>

          <p className="reports-subtitle">{t("subtitle")}</p>
        </div>

        <div className="reports-actions">
          <div className="reports-select-wrapper">
            <CalendarDays size={16} />

            <select
              className="reports-select"
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
              disabled={loading}
            >
              <option value="month">{t("thisMonth")}</option>
              <option value="six">{t("sixMonths")}</option>
              <option value="year">{t("thisYear")}</option>
            </select>
          </div>

          <button
            className="reports-export"
            onClick={handleExport}
            disabled={loading || !report}
          >
            <Download size={16} />
            {t("export")}
          </button>
        </div>
      </div>

      {loading && (
        <div className="report-panel">
          <p className="report-panel-description">{t("loading")}</p>
        </div>
      )}

      {!loading && error && (
        <div className="report-panel">
          <h2 className="report-panel-title">{t("unable")}</h2>

          <p className="report-panel-description">{error}</p>

          <button
            className="reports-export"
            onClick={() => setRetryKey((current) => current + 1)}
            style={{ marginTop: 16 }}
          >
            {t("tryAgain")}
          </button>
        </div>
      )}

      {!loading && !error && report && (
        <>
          <div className="reports-stats">
            <StatCard
              title={t("totalIncome")}
              amount={formatMoney(totalIncome)}
              icon={Wallet}
              note={t("incomePeriod")}
            />

            <StatCard
              title={t("totalExpenses")}
              amount={formatMoney(totalExpenses)}
              icon={Receipt}
              note={t("expensesPeriod")}
            />

            <StatCard
              title={t("netBalance")}
              amount={formatMoney(balance)}
              icon={TrendingUp}
              note={t("incomeMinusExpenses")}
            />

            <StatCard
              title={t("savingsRate")}
              amount={`${savingsRate.toFixed(1)}%`}
              icon={PiggyBank}
              note={`${summary.totalTransactions} ${t("transactions")}`}
            />
          </div>

          <div className="report-panel">
            <div className="report-panel-header">
              <div>
                <h2 className="report-panel-title">{t("debtOverview")}</h2>
                <p className="report-panel-description">
                  {t("debtDescription")} {periodLabel}.
                </p>
              </div>
            </div>

            <div className="reports-stats">
              <StatCard
                title={t("owedToMe")}
                amount={formatMoney(debtSummary.totalOwedToMe)}
                icon={TrendingUp}
                note={t("owedDescription")}
              />

              <StatCard
                title={t("iOwe")}
                amount={formatMoney(debtSummary.totalIOwe)}
                icon={TrendingDown}
                note={t("oweDescription")}
              />

              <StatCard
                title={t("netDebt")}
                amount={formatMoney(debtSummary.netDebt)}
                icon={HandCoins}
                note={t("netDebtDescription")}
              />

              <StatCard
                title={t("overdueDebts")}
                amount={String(debtSummary.overdueDebts)}
                icon={AlertCircle}
                note={`${formatMoney(debtSummary.overdueAmount)} ${t("overdue")}`}
              />
            </div>

            <div className="report-overview-list">
              <div className="report-overview-item">
                <div className="report-overview-label">
                  <span className="report-overview-name">
                    <CreditCard size={15} />
                    {t("debtPayments")}
                  </span>

                  <strong className="report-overview-value">
                    {formatMoney(debtSummary.totalDebtPayments)}
                  </strong>
                </div>

                <p className="report-panel-description">
                  {debtSummary.paymentCount} {t("paymentsRecorded")} {periodLabel}.
                </p>
              </div>

              <div className="report-overview-item">
                <div className="report-overview-label">
                  <span className="report-overview-name">
                    <HandCoins size={15} />
                    {t("totalDebtRecords")}
                  </span>

                  <strong className="report-overview-value">
                    {debtSummary.totalDebtRecords}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div className="reports-main-grid">
            <section className="report-panel">
              <div className="report-panel-header">
                <div>
                  <h2 className="report-panel-title">
                    {t("incomeVsExpenses")}
                  </h2>

                  <p className="report-panel-description">
                    {t("financialActivity")} {periodLabel}
                  </p>
                </div>

                <div className="report-legend">
                  <span className="report-legend-item">
                    <span className="report-legend-dot income-dot" />
                    {t("income")}
                  </span>

                  <span className="report-legend-item">
                    <span className="report-legend-dot expense-dot" />
                    {t("expenses")}
                  </span>
                </div>
              </div>

              {chartData.length > 0 ? (
                <div className="report-chart">
                  {chartData.map((item) => (
                    <div
                      className="report-chart-column"
                      key={item.key}
                    >
                      <div className="report-bars">
                        <div
                          className="report-bar report-bar-income"
                          style={{
                            height: `${(Number(item.income || 0) / maxValue) * 100}%`,
                          }}
                          title={`${t("income")}: ${formatMoney(item.income)}`}
                        />

                        <div
                          className="report-bar report-bar-expense"
                          style={{
                            height: `${(Number(item.expenses || 0) / maxValue) * 100}%`,
                          }}
                          title={`${t("expenses")}: ${formatMoney(item.expenses)}`}
                        />
                      </div>

                      <span className="report-chart-label">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="report-panel-description">
                  {t("noActivity")}
                </p>
              )}
            </section>

            <section className="report-panel">
              <div className="report-panel-header">
                <div>
                  <h2 className="report-panel-title">
                    {t("spendingCategory")}
                  </h2>

                  <p className="report-panel-description">
                    {t("spendingBreakdown")}
                  </p>
                </div>
              </div>

              <div className="report-donut-layout">
                <div
                  className="report-donut"
                  style={{
                    background: `conic-gradient(${categoryGradient})`,
                  }}
                >
                  <div className="report-donut-center">
                    <span className="report-donut-label">
                      {t("totalSpent")}
                    </span>

                    <strong className="report-donut-total">
                      {totalCategoryExpenses.toLocaleString("en-US")}
                    </strong>

                    <span className="report-donut-currency">
                      AFN
                    </span>
                  </div>
                </div>

                <div className="report-category-list">
                  {categoryData.length > 0 ? (
                    categoryData.map((category, index) => (
                      <div
                        className="report-category-row"
                        key={category.name}
                      >
                        <div className="report-category-name">
                          <span
                            className="report-category-dot"
                            style={{
                              background:
                                categoryColors[index % categoryColors.length],
                            }}
                          />

                          <span>{translateCategory(category.name)}</span>
                        </div>

                        <span className="report-category-amount">
                          {Number(category.amount || 0).toLocaleString("en-US")}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="report-panel-description">
                      {t("noCategories")}
                    </p>
                  )}
                </div>
              </div>
            </section>
          </div>

          <div className="reports-bottom-grid">
            <section className="report-panel">
              <div className="report-panel-header">
                <div>
                  <h2 className="report-panel-title">
                    {t("financialOverview")}
                  </h2>

                  <p className="report-panel-description">
                    {t("moneyDistribution")} {periodLabel}
                  </p>
                </div>
              </div>

              <div className="report-overview-list">
                <div className="report-overview-item">
                  <div className="report-overview-label">
                    <span className="report-overview-name">
                      <ArrowDownRight size={15} />
                      {t("income")}
                    </span>

                    <strong className="report-overview-value">
                      {formatMoney(totalIncome)}
                    </strong>
                  </div>

                  <div className="report-progress-track">
                    <div
                      className="report-progress-fill income-fill"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>

                <div className="report-overview-item">
                  <div className="report-overview-label">
                    <span className="report-overview-name">
                      <ArrowUpRight size={15} />
                      {t("expenses")}
                    </span>

                    <strong className="report-overview-value">
                      {formatMoney(totalExpenses)}
                    </strong>
                  </div>

                  <div className="report-progress-track">
                    <div
                      className="report-progress-fill expense-fill"
                      style={{
                        width: `${
                          totalIncome > 0
                            ? Math.min((totalExpenses / totalIncome) * 100, 100)
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div className="report-overview-item">
                  <div className="report-overview-label">
                    <span className="report-overview-name">
                      <Wallet size={15} />
                      {t("remaining")}
                    </span>

                    <strong className="report-overview-value">
                      {formatMoney(balance)}
                    </strong>
                  </div>

                  <div className="report-progress-track">
                    <div
                      className="report-progress-fill remaining-fill"
                      style={{
                        width: `${
                          totalIncome > 0
                            ? Math.max(
                                0,
                                Math.min((balance / totalIncome) * 100, 100)
                              )
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="report-panel">
              <div className="report-panel-header">
                <div>
                  <h2 className="report-panel-title">
                    {t("keyInsights")}
                  </h2>

                  <p className="report-panel-description">
                    {t("highlights")}
                  </p>
                </div>
              </div>

              <div className="report-insights">
                <div className="report-insight">
                  <div className="report-insight-icon">
                    <TrendingUp size={17} />
                  </div>

                  <div>
                    <h3 className="report-insight-title">
                      {savingsRate > 0
                        ? t("positiveSavings")
                        : t("reviewSpending")}
                    </h3>

                    <p className="report-insight-text">
                      {t("saved")} {savingsRate.toFixed(1)}% {t("ofIncome")} {periodLabel}.
                    </p>
                  </div>
                </div>

                <div className="report-insight">
                  <div className="report-insight-icon">
                    <Lightbulb size={17} />
                  </div>

                  <div>
                    <h3 className="report-insight-title">
                      {topCategory
                        ? `${translateCategory(topCategory.name)} ${t("topCategory")}`
                        : t("noSpending")}
                    </h3>

                    <p className="report-insight-text">
                      {topCategory
                        ? `${Number(topCategory.percentage || 0).toFixed(1)}% ${t("expensePercentage")}`
                        : t("addExpenses")}
                    </p>
                  </div>
                </div>

                <div className="report-insight">
                  <div className="report-insight-icon">
                    <CheckCircle2 size={17} />
                  </div>

                  <div>
                    <h3 className="report-insight-title">
                      {balance >= 0
                        ? t("positiveBalance")
                        : t("expensesExceed")}
                    </h3>

                    <p className="report-insight-text">
                      {balance >= 0
                        ? t("balancePositive")
                        : t("balanceNegative")}
                    </p>
                  </div>
                </div>

                <div className="report-insight">
                  <div className="report-insight-icon">
                    <Target size={17} />
                  </div>

                  <div>
                    <h3 className="report-insight-title">
                      {t("trackProgress")}
                    </h3>

                    <p className="report-insight-text">
                      {t("recorded")} {summary.totalTransactions} {t("transactions")} {t("during")} {periodLabel}.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </section>
  );
}

const translations = {
  en: {
    title: "Reports & Analytics",
    subtitle: "Understand your financial performance and spending habits.",
    thisMonth: "This Month",
    sixMonths: "Last 6 Months",
    thisYear: "This Year",
    export: "Export Report",
    loading: "Loading your financial report...",
    unable: "Unable to load report",
    tryAgain: "Try Again",
    totalIncome: "Total Income",
    totalExpenses: "Total Expenses",
    netBalance: "Net Balance",
    savingsRate: "Savings Rate",
    incomePeriod: "Income during selected period",
    expensesPeriod: "Expenses during selected period",
    incomeMinusExpenses: "Income minus expenses",
    transactions: "transactions",
    debtOverview: "Debt Overview",
    debtDescription: "Current outstanding debts and payments during",
    owedToMe: "Owed to Me",
    iOwe: "I Owe",
    netDebt: "Net Debt",
    overdueDebts: "Overdue Debts",
    owedDescription: "Remaining money others owe you",
    oweDescription: "Remaining money you owe others",
    netDebtDescription: "Your net outstanding position",
    overdue: "overdue",
    debtPayments: "Debt Payments",
    paymentsRecorded: "payments recorded during",
    totalDebtRecords: "Total Debt Records",
    incomeVsExpenses: "Income vs Expenses",
    financialActivity: "Financial activity for",
    income: "Income",
    expenses: "Expenses",
    noActivity: "No financial activity found for this period.",
    spendingCategory: "Spending by Category",
    spendingBreakdown: "Breakdown of your expenses",
    totalSpent: "Total spent",
    noCategories: "No expense categories found.",
    financialOverview: "Financial Overview",
    moneyDistribution: "Your money distribution for",
    remaining: "Remaining",
    keyInsights: "Key Insights",
    highlights: "Highlights from your financial activity",
    positiveSavings: "Positive savings",
    reviewSpending: "Review your spending",
    saved: "You saved",
    ofIncome: "of your income during",
    topCategory: "is your top category",
    noSpending: "No spending categories yet",
    expensePercentage: "of your expenses are in this category.",
    addExpenses: "Add expense transactions to see your spending breakdown.",
    positiveBalance: "Positive balance",
    expensesExceed: "Expenses exceed income",
    balancePositive: "Your income is equal to or higher than your expenses.",
    balanceNegative: "Your expenses are higher than your income during this period.",
    trackProgress: "Track your progress",
    recorded: "You have recorded",
    during: "during",
    period: "Period",
    financialSummary: "Financial Summary",
    totalTransactions: "Total Transactions",
    debtSummary: "Debt Summary",
    owedToMeExport: "Owed to Me (AFN)",
    iOweExport: "I Owe (AFN)",
    netDebtExport: "Net Debt (AFN)",
    overdueExport: "Overdue Debts",
    overdueAmount: "Overdue Amount (AFN)",
    debtPaymentsExport: "Debt Payments in Period (AFN)",
    paymentCount: "Payment Count",
    debtRecords: "Total Debt Records",
    category: "Category",
    amount: "Amount (AFN)",
    percentage: "Percentage (%)",
    incomeExport: "Income (AFN)",
    expensesExport: "Expenses (AFN)",
  },
  fa: {
    title: "گزارش‌ها و تحلیل‌ها",
    subtitle: "عملکرد مالی و عادت‌های مصرفی خود را بررسی کنید.",
    thisMonth: "این ماه",
    sixMonths: "شش ماه گذشته",
    thisYear: "امسال",
    export: "خروجی گزارش",
    loading: "در حال بارگذاری گزارش مالی...",
    unable: "بارگذاری گزارش ناموفق بود",
    tryAgain: "تلاش دوباره",
    totalIncome: "مجموع درآمد",
    totalExpenses: "مجموع مصارف",
    netBalance: "موجودی خالص",
    savingsRate: "نرخ پس‌انداز",
    incomePeriod: "درآمد در دوره انتخاب‌شده",
    expensesPeriod: "مصارف در دوره انتخاب‌شده",
    incomeMinusExpenses: "درآمد منهای مصارف",
    transactions: "تراکنش",
    debtOverview: "نمای کلی بدهی‌ها",
    debtDescription: "بدهی‌های باقی‌مانده و پرداخت‌ها در",
    owedToMe: "طلب من",
    iOwe: "بدهی من",
    netDebt: "بدهی خالص",
    overdueDebts: "بدهی‌های سررسیدشده",
    owedDescription: "پول باقی‌مانده‌ای که دیگران به شما بدهکارند",
    oweDescription: "پول باقی‌مانده‌ای که شما به دیگران بدهکارید",
    netDebtDescription: "وضعیت خالص بدهی‌های باقی‌مانده شما",
    overdue: "سررسیدشده",
    debtPayments: "پرداخت‌های بدهی",
    paymentsRecorded: "پرداخت ثبت‌شده در",
    totalDebtRecords: "مجموع سوابق بدهی",
    incomeVsExpenses: "درآمد در برابر مصارف",
    financialActivity: "فعالیت مالی در",
    income: "درآمد",
    expenses: "مصارف",
    noActivity: "برای این دوره فعالیت مالی ثبت نشده است.",
    spendingCategory: "مصارف بر اساس دسته‌بندی",
    spendingBreakdown: "جزئیات مصارف شما",
    totalSpent: "مجموع مصرف",
    noCategories: "هیچ دسته‌بندی مصرفی یافت نشد.",
    financialOverview: "نمای کلی مالی",
    moneyDistribution: "توزیع پول شما در",
    remaining: "باقی‌مانده",
    keyInsights: "نکات کلیدی",
    highlights: "خلاصه‌ای از فعالیت مالی شما",
    positiveSavings: "پس‌انداز مثبت",
    reviewSpending: "مصارف خود را بررسی کنید",
    saved: "شما به اندازه",
    ofIncome: "درآمد خود را در دوره",
    topCategory: "بیشترین مصرف شما در این دسته است",
    noSpending: "هنوز دسته‌بندی مصرفی وجود ندارد",
    expensePercentage: "از مجموع مصارف شما مربوط به این دسته است.",
    addExpenses: "برای مشاهده جزئیات مصارف، تراکنش‌های مصرفی اضافه کنید.",
    positiveBalance: "موجودی مثبت",
    expensesExceed: "مصارف بیشتر از درآمد است",
    balancePositive: "درآمد شما برابر یا بیشتر از مصارف شما است.",
    balanceNegative: "مصارف شما در این دوره بیشتر از درآمدتان بوده است.",
    trackProgress: "پیشرفت خود را دنبال کنید",
    recorded: "شما",
    during: "تراکنش در دوره",
    period: "دوره",
    financialSummary: "خلاصه مالی",
    totalTransactions: "مجموع تراکنش‌ها",
    debtSummary: "خلاصه بدهی‌ها",
    owedToMeExport: "طلب من (AFN)",
    iOweExport: "بدهی من (AFN)",
    netDebtExport: "بدهی خالص (AFN)",
    overdueExport: "بدهی‌های سررسیدشده",
    overdueAmount: "مبلغ سررسیدشده (AFN)",
    debtPaymentsExport: "پرداخت بدهی در این دوره (AFN)",
    paymentCount: "تعداد پرداخت‌ها",
    debtRecords: "مجموع سوابق بدهی",
    category: "دسته‌بندی",
    amount: "مبلغ (AFN)",
    percentage: "درصد (%)",
    incomeExport: "درآمد (AFN)",
    expensesExport: "مصارف (AFN)",
  },
  ps: {
    title: "راپورونه او شننې",
    subtitle: "خپل مالي وضعیت او د لګښتونو عادتونه وڅېړئ.",
    thisMonth: "دا میاشت",
    sixMonths: "وروستي شپږ میاشتې",
    thisYear: "سږ کال",
    export: "راپور صادرول",
    loading: "ستاسو مالي راپور پورته کېږي...",
    unable: "د راپور پورته کول ناکام شول",
    tryAgain: "بیا هڅه وکړئ",
    totalIncome: "ټول عاید",
    totalExpenses: "ټول لګښتونه",
    netBalance: "خالص بیلانس",
    savingsRate: "د سپما کچه",
    incomePeriod: "په ټاکلې موده کې عاید",
    expensesPeriod: "په ټاکلې موده کې لګښتونه",
    incomeMinusExpenses: "عاید منفي لګښتونه",
    transactions: "راکړې ورکړې",
    debtOverview: "د پورونو لنډیز",
    debtDescription: "اوسني پاتې پورونه او تادیات په",
    owedToMe: "زما غوښتل کېدونکی پور",
    iOwe: "زما پور",
    netDebt: "خالص پور",
    overdueDebts: "له وخته تېر پورونه",
    owedDescription: "هغه پاتې پیسې چې نور یې تاسو ته پوروړي دي",
    oweDescription: "هغه پاتې پیسې چې تاسو یې نورو ته پوروړي یاست",
    netDebtDescription: "ستاسو د پاتې پورونو خالص وضعیت",
    overdue: "له وخته تېر",
    debtPayments: "د پور تادیات",
    paymentsRecorded: "تادیات ثبت شوي په",
    totalDebtRecords: "د پورونو ټول ریکارډونه",
    incomeVsExpenses: "عاید د لګښتونو په مقابل کې",
    financialActivity: "مالي فعالیت په",
    income: "عاید",
    expenses: "لګښتونه",
    noActivity: "په دې موده کې هېڅ مالي فعالیت نه دی موندل شوی.",
    spendingCategory: "د کټګورۍ له مخې لګښتونه",
    spendingBreakdown: "ستاسو د لګښتونو وېش",
    totalSpent: "ټول لګښت",
    noCategories: "د لګښتونو هېڅ کټګوري ونه موندل شوه.",
    financialOverview: "مالي لنډیز",
    moneyDistribution: "ستاسو د پیسو وېش په",
    remaining: "پاتې",
    keyInsights: "مهم ټکي",
    highlights: "ستاسو د مالي فعالیت مهم ټکي",
    positiveSavings: "مثبت سپما",
    reviewSpending: "خپل لګښتونه وڅېړئ",
    saved: "تاسو د خپل عاید",
    ofIncome: "سپما کړې ده په موده کې",
    topCategory: "ستاسو د لګښتونو تر ټولو لویه کټګوري ده",
    noSpending: "تر اوسه د لګښتونو کټګورۍ نشته",
    expensePercentage: "ستاسو د ټولو لګښتونو سلنه په دې کټګورۍ کې ده.",
    addExpenses: "د لګښتونو د وېش لیدلو لپاره د لګښتونو راکړې ورکړې اضافه کړئ.",
    positiveBalance: "مثبت بیلانس",
    expensesExceed: "لګښتونه له عاید څخه زیات دي",
    balancePositive: "ستاسو عاید ستاسو له لګښتونو سره برابر یا زیات دی.",
    balanceNegative: "په دې موده کې ستاسو لګښتونه له عاید څخه زیات دي.",
    trackProgress: "خپل پرمختګ وڅارئ",
    recorded: "تاسو ثبت کړي دي",
    during: "راکړې ورکړې په موده کې",
    period: "موده",
    financialSummary: "مالي لنډیز",
    totalTransactions: "د راکړې ورکړې ټول شمېر",
    debtSummary: "د پورونو لنډیز",
    owedToMeExport: "زما غوښتل کېدونکی پور (AFN)",
    iOweExport: "زما پور (AFN)",
    netDebtExport: "خالص پور (AFN)",
    overdueExport: "له وخته تېر پورونه",
    overdueAmount: "له وخته تېر پور اندازه (AFN)",
    debtPaymentsExport: "په دې موده کې د پور تادیات (AFN)",
    paymentCount: "د تادیاتو شمېر",
    debtRecords: "د پورونو ټول ریکارډونه",
    category: "کټګوري",
    amount: "اندازه (AFN)",
    percentage: "سلنه (%)",
    incomeExport: "عاید (AFN)",
    expensesExport: "لګښتونه (AFN)",
  },
};

export default Reports;
