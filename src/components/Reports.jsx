
import { useMemo, useState } from "react";
import {
  Wallet,
  TrendingUp,
  PiggyBank,
  Receipt,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  CalendarDays,
  Utensils,
  Car,
  ShoppingBag,
  Film,
  Home,
  CircleEllipsis,
  Lightbulb,
  CheckCircle2,
  Target,
} from "lucide-react";

import "./Reports.css";

const monthlyData = [
  { month: "Jan", income: 3200, expenses: 1800 },
  { month: "Feb", income: 3800, expenses: 2100 },
  { month: "Mar", income: 3400, expenses: 1950 },
  { month: "Apr", income: 4200, expenses: 2500 },
  { month: "May", income: 3900, expenses: 2200 },
  { month: "Jun", income: 4600, expenses: 2800 },
  { month: "Jul", income: 4300, expenses: 2400 },
  { month: "Aug", income: 4900, expenses: 2900 },
  { month: "Sep", income: 4500, expenses: 2650 },
  { month: "Oct", income: 5200, expenses: 3100 },
  { month: "Nov", income: 4800, expenses: 2700 },
  { month: "Dec", income: 5700, expenses: 3600 },
];

const categoryData = [
  { name: "Food & Dining", amount: 1250, color: "#635bdb", icon: Utensils },
  { name: "Transportation", amount: 820, color: "#25bfa1", icon: Car },
  { name: "Shopping", amount: 650, color: "#f4b740", icon: ShoppingBag },
  { name: "Entertainment", amount: 430, color: "#ec79a8", icon: Film },
  { name: "Housing", amount: 290, color: "#45b8e8", icon: Home },
  { name: "Others", amount: 145, color: "#a78bfa", icon: CircleEllipsis },
];

const formatMoney = (amount) =>
  `${amount.toLocaleString("en-US")} AFN`;

function StatCard({ title, amount, change, positive, icon: Icon, note }) {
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
        <span className={positive ? "report-positive" : "report-negative"}>
          {positive ? (
            <ArrowUpRight size={15} />
          ) : (
            <ArrowDownRight size={15} />
          )}
          {change}
        </span>
        <span>{note}</span>
      </div>
    </article>
  );
}

function Reports() {
  const [period, setPeriod] = useState("year");

  const visibleData = useMemo(() => {
    if (period === "month") return monthlyData.slice(-1);
    if (period === "six") return monthlyData.slice(-6);
    return monthlyData;
  }, [period]);

  const totalIncome = 52500;
  const totalExpenses = 33900;
  const balance = totalIncome - totalExpenses;
  const savingsRate = ((balance / totalIncome) * 100).toFixed(1);

  const totalCategoryExpenses = categoryData.reduce(
    (total, category) => total + category.amount,
    0
  );

  const categoryGradient = useMemo(() => {
    let current = 0;

    return categoryData
      .map((category) => {
        const start = current;
        current += (category.amount / totalCategoryExpenses) * 100;

        return `${category.color} ${start}% ${current}%`;
      })
      .join(", ");
  }, [totalCategoryExpenses]);

  const maxValue = Math.max(
    ...visibleData.map((item) =>
      Math.max(item.income, item.expenses)
    )
  );

  const handleExport = () => {
    const rows = [
      ["Month", "Income (AFN)", "Expenses (AFN)"],
      ...visibleData.map((item) => [
        item.month,
        item.income,
        item.expenses,
      ]),
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expenseflow-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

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
            >
              <option value="month">This Month</option>
              <option value="six">Last 6 Months</option>
              <option value="year">This Year</option>
            </select>
          </div>

          <button className="reports-export" onClick={handleExport}>
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      <div className="reports-stats">
        <StatCard
          title="Total Income"
          amount={formatMoney(totalIncome)}
          change="+12.8%"
          positive={true}
          icon={Wallet}
          note="vs previous period"
        />

        <StatCard
          title="Total Expenses"
          amount={formatMoney(totalExpenses)}
          change="+8.2%"
          positive={false}
          icon={Receipt}
          note="vs previous period"
        />

        <StatCard
          title="Net Balance"
          amount={formatMoney(balance)}
          change="+16.4%"
          positive={true}
          icon={TrendingUp}
          note="vs previous period"
        />

        <StatCard
          title="Savings Rate"
          amount={`${savingsRate}%`}
          change="+4.5%"
          positive={true}
          icon={PiggyBank}
          note="vs previous period"
        />
      </div>

      <div className="reports-main-grid">
        <section className="report-panel">
          <div className="report-panel-header">
            <div>
              <h2 className="report-panel-title">Income vs Expenses</h2>
              <p className="report-panel-description">
                Monthly financial overview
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

          <div className="report-chart">
            {visibleData.map((item) => (
              <div className="report-chart-column" key={item.month}>
                <div className="report-bars">
                  <div
                    className="report-bar report-bar-income"
                    style={{
                      height: `${(item.income / maxValue) * 100}%`,
                    }}
                    title={`Income: ${formatMoney(item.income)}`}
                  />

                  <div
                    className="report-bar report-bar-expense"
                    style={{
                      height: `${(item.expenses / maxValue) * 100}%`,
                    }}
                    title={`Expenses: ${formatMoney(item.expenses)}`}
                  />
                </div>

                <span className="report-chart-label">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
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
                <span className="report-donut-label">Total spent</span>
                <strong className="report-donut-total">
                  {totalCategoryExpenses.toLocaleString("en-US")}
                </strong>
                <span className="report-donut-currency">AFN</span>
              </div>
            </div>

            <div className="report-category-list">
              {categoryData.map((category) => (
                <div className="report-category-row" key={category.name}>
                  <div className="report-category-name">
                    <span
                      className="report-category-dot"
                      style={{ background: category.color }}
                    />
                    <span>{category.name}</span>
                  </div>

                  <span className="report-category-amount">
                    {category.amount.toLocaleString("en-US")}
                  </span>
                </div>
              ))}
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
                Your money distribution for this period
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
                    width: `${(totalExpenses / totalIncome) * 100}%`,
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
                    width: `${(balance / totalIncome) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="report-panel">
          <div className="report-panel-header">
            <div>
              <h2 className="report-panel-title">Key Insights</h2>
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
                  Great savings progress
                </h3>
                <p className="report-insight-text">
                  You saved {savingsRate}% of your total income during this period.
                </p>
              </div>
            </div>

            <div className="report-insight">
              <div className="report-insight-icon">
                <Lightbulb size={17} />
              </div>

              <div>
                <h3 className="report-insight-title">
                  Food is your top category
                </h3>
                <p className="report-insight-text">
                  Food & Dining accounts for{" "}
                  {Math.round(
                    (categoryData[0].amount / totalCategoryExpenses) * 100
                  )}
                  % of your total expenses.
                </p>
              </div>
            </div>

            <div className="report-insight">
              <div className="report-insight-icon">
                <CheckCircle2 size={17} />
              </div>

              <div>
                <h3 className="report-insight-title">
                  Positive balance
                </h3>
                <p className="report-insight-text">
                  Your income is higher than your expenses in this period.
                </p>
              </div>
            </div>

            <div className="report-insight">
              <div className="report-insight-icon">
                <Target size={17} />
              </div>

              <div>
                <h3 className="report-insight-title">
                  Keep tracking your expenses
                </h3>
                <p className="report-insight-text">
                  Reviewing your spending regularly helps you make better financial decisions.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

export default Reports;
