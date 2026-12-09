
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

  const handleExport = () => {
    if (!report) return;

    const rows = [
      ["ExpenseFlow Report"],
      ["Period", period],
      [],
      ["Financial Summary"],
      ["Total Income (AFN)", totalIncome],
      ["Total Expenses (AFN)", totalExpenses],
      ["Net Balance (AFN)", balance],
      ["Savings Rate (%)", savingsRate],
      ["Total Transactions", summary.totalTransactions],
      [],
      ["Debt Summary"],
      ["Owed to Me (AFN)", debtSummary.totalOwedToMe],
      ["I Owe (AFN)", debtSummary.totalIOwe],
      ["Net Debt (AFN)", debtSummary.netDebt],
      ["Overdue Debts", debtSummary.overdueDebts],
      ["Overdue Amount (AFN)", debtSummary.overdueAmount],
      ["Debt Payments in Period (AFN)", debtSummary.totalDebtPayments],
      ["Payment Count", debtSummary.paymentCount],
      ["Total Debt Records", debtSummary.totalDebtRecords],
      [],
      ["Period", "Income (AFN)", "Expenses (AFN)"],
      ...chartData.map((item) => [
        item.label,
        item.income,
        item.expenses,
      ]),
      [],
      ["Category", "Amount (AFN)", "Percentage (%)"],
      ...categoryData.map((category) => [
        category.name,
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

  const periodLabel =
    period === "month"
      ? "this month"
      : period === "six"
        ? "the last six months"
        : "this year";

  return (
    <section className="reports-page">
      <div className="reports-heading">
        <div>
          <div className="reports-title-row">
            <div className="reports-title-icon">
              <TrendingUp size={22} />
            </div>

            <h1 className="reports-title">Reports & Analytics</h1>
          </div>

          <p className="reports-subtitle">
            Understand your financial performance and spending habits.
          </p>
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
              <option value="month">This Month</option>
              <option value="six">Last 6 Months</option>
              <option value="year">This Year</option>
            </select>
          </div>

          <button
            className="reports-export"
            onClick={handleExport}
            disabled={loading || !report}
          >
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {loading && (
        <div className="report-panel">
          <p className="report-panel-description">
            Loading your financial report...
          </p>
        </div>
      )}

      {!loading && error && (
        <div className="report-panel">
          <h2 className="report-panel-title">
            Unable to load report
          </h2>

          <p className="report-panel-description">{error}</p>

          <button
            className="reports-export"
            onClick={() => setRetryKey((current) => current + 1)}
            style={{ marginTop: 16 }}
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && report && (
        <>
          <div className="reports-stats">
            <StatCard
              title="Total Income"
              amount={formatMoney(totalIncome)}
              icon={Wallet}
              note="Income during selected period"
            />

            <StatCard
              title="Total Expenses"
              amount={formatMoney(totalExpenses)}
              icon={Receipt}
              note="Expenses during selected period"
            />

            <StatCard
              title="Net Balance"
              amount={formatMoney(balance)}
              icon={TrendingUp}
              note="Income minus expenses"
            />

            <StatCard
              title="Savings Rate"
              amount={`${savingsRate.toFixed(1)}%`}
              icon={PiggyBank}
              note={`${summary.totalTransactions} transactions`}
            />
          </div>

          <div className="report-panel">
            <div className="report-panel-header">
              <div>
                <h2 className="report-panel-title">
                  Debt Overview
                </h2>
                <p className="report-panel-description">
                  Current outstanding debts and payments during {periodLabel}.
                </p>
              </div>
            </div>

            <div className="reports-stats">
              <StatCard
                title="Owed to Me"
                amount={formatMoney(debtSummary.totalOwedToMe)}
                icon={TrendingUp}
                note="Remaining money others owe you"
              />

              <StatCard
                title="I Owe"
                amount={formatMoney(debtSummary.totalIOwe)}
                icon={TrendingDown}
                note="Remaining money you owe others"
              />

              <StatCard
                title="Net Debt"
                amount={formatMoney(debtSummary.netDebt)}
                icon={HandCoins}
                note="Your net outstanding position"
              />

              <StatCard
                title="Overdue Debts"
                amount={String(debtSummary.overdueDebts)}
                icon={AlertCircle}
                note={`${formatMoney(debtSummary.overdueAmount)} overdue`}
              />
            </div>

            <div className="report-overview-list">
              <div className="report-overview-item">
                <div className="report-overview-label">
                  <span className="report-overview-name">
                    <CreditCard size={15} />
                    Debt Payments
                  </span>

                  <strong className="report-overview-value">
                    {formatMoney(debtSummary.totalDebtPayments)}
                  </strong>
                </div>

                <p className="report-panel-description">
                  {debtSummary.paymentCount} payments recorded during {periodLabel}.
                </p>
              </div>

              <div className="report-overview-item">
                <div className="report-overview-label">
                  <span className="report-overview-name">
                    <HandCoins size={15} />
                    Total Debt Records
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
                    Income vs Expenses
                  </h2>

                  <p className="report-panel-description">
                    Financial activity for {periodLabel}
                  </p>
                </div>

                <div className="report-legend">
                  <span className="report-legend-item">
                    <span className="report-legend-dot income-dot" />
                    Income
                  </span>

                  <span className="report-legend-item">
                    <span className="report-legend-dot expense-dot" />
                    Expenses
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
                          title={`Income: ${formatMoney(item.income)}`}
                        />

                        <div
                          className="report-bar report-bar-expense"
                          style={{
                            height: `${(Number(item.expenses || 0) / maxValue) * 100}%`,
                          }}
                          title={`Expenses: ${formatMoney(item.expenses)}`}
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
                  No financial activity found for this period.
                </p>
              )}
            </section>

            <section className="report-panel">
              <div className="report-panel-header">
                <div>
                  <h2 className="report-panel-title">
                    Spending by Category
                  </h2>

                  <p className="report-panel-description">
                    Breakdown of your expenses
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
                      Total spent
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

                          <span>{category.name}</span>
                        </div>

                        <span className="report-category-amount">
                          {Number(category.amount || 0).toLocaleString("en-US")}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="report-panel-description">
                      No expense categories found.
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
                    Financial Overview
                  </h2>

                  <p className="report-panel-description">
                    Your money distribution for {periodLabel}
                  </p>
                </div>
              </div>

              <div className="report-overview-list">
                <div className="report-overview-item">
                  <div className="report-overview-label">
                    <span className="report-overview-name">
                      <ArrowDownRight size={15} />
                      Income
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
                      Expenses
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
                      Remaining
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
                    Key Insights
                  </h2>

                  <p className="report-panel-description">
                    Highlights from your financial activity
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
                        ? "Positive savings"
                        : "Review your spending"}
                    </h3>

                    <p className="report-insight-text">
                      You saved {savingsRate.toFixed(1)}% of your income
                      during {periodLabel}.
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
                        ? `${topCategory.name} is your top category`
                        : "No spending categories yet"}
                    </h3>

                    <p className="report-insight-text">
                      {topCategory
                        ? `${Number(topCategory.percentage || 0).toFixed(1)}% of your expenses are in this category.`
                        : "Add expense transactions to see your spending breakdown."}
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
                        ? "Positive balance"
                        : "Expenses exceed income"}
                    </h3>

                    <p className="report-insight-text">
                      {balance >= 0
                        ? "Your income is equal to or higher than your expenses."
                        : "Your expenses are higher than your income during this period."}
                    </p>
                  </div>
                </div>

                <div className="report-insight">
                  <div className="report-insight-icon">
                    <Target size={17} />
                  </div>

                  <div>
                    <h3 className="report-insight-title">
                      Track your progress
                    </h3>

                    <p className="report-insight-text">
                      You have recorded {summary.totalTransactions} transactions
                      during {periodLabel}.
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

export default Reports;
