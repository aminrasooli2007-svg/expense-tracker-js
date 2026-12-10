
import {
  Wallet,
  ArrowDownToLine,
  ArrowUpToLine,
  List,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const cardConfig = {
  balance: {
    icon: Wallet,
    className: "balance",
  },
  income: {
    icon: ArrowDownToLine,
    className: "income",
  },
  expense: {
    icon: ArrowUpToLine,
    className: "expense",
  },
  transaction: {
    icon: List,
    className: "transaction",
  },
};

const translations = {
  en: {
    balanceLabel: "CURRENT BALANCE",
    balanceDescription: "Your current available balance",
    incomeLabel: "TOTAL INCOME",
    incomeDescription: "Total money received",
    expenseLabel: "TOTAL EXPENSES",
    expenseDescription: "Total money spent",
    transactionLabel: "TRANSACTIONS",
    transactionDescription: "All recorded transactions",
  },
  fa: {
    balanceLabel: "موجودی فعلی",
    balanceDescription: "موجودی قابل دسترس فعلی شما",
    incomeLabel: "مجموع درآمد",
    incomeDescription: "مجموع پول دریافت‌شده",
    expenseLabel: "مجموع مصارف",
    expenseDescription: "مجموع پول مصرف‌شده",
    transactionLabel: "تراکنش‌ها",
    transactionDescription: "تمام تراکنش‌های ثبت‌شده",
  },
  ps: {
    balanceLabel: "اوسنی بیلانس",
    balanceDescription: "ستاسو اوسنی موجود بیلانس",
    incomeLabel: "ټول عاید",
    incomeDescription: "د ترلاسه شویو پیسو مجموعه",
    expenseLabel: "ټول لګښتونه",
    expenseDescription: "د مصرف شویو پیسو مجموعه",
    transactionLabel: "راکړې ورکړې",
    transactionDescription: "ټولې ثبت شوې راکړې ورکړې",
  },
};

function SummaryCard({ title, amount, type, currency }) {
  const { language } = useLanguage();
  const text = translations[language] || translations.en;

  const config = cardConfig[type] || cardConfig.balance;
  const Icon = config.icon;

  const label = text[`${type}Label`] || text.balanceLabel;
  const description =
    text[`${type}Description`] || text.balanceDescription;

  const formattedAmount = Number(amount || 0).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  return (
    <>
      <style>{`
        .summary-card-modern {
          position: relative;
          min-width: 0;
          overflow: hidden;
          padding: 23px;
          border: 1px solid var(--border);
          border-radius: 17px;
          background:
            linear-gradient(
              145deg,
              var(--card) 0%,
              var(--sidebar) 100%
            );
          box-shadow: 0 5px 18px rgba(0, 0, 0, 0.08);
          transition:
            transform 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease;
        }

        .summary-card-modern:hover {
          transform: translateY(-4px);
          border-color: var(--card-accent);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.14);
        }

        .summary-card-modern::before {
          content: "";
          position: absolute;
          top: -65px;
          right: -55px;
          width: 150px;
          height: 150px;
          border-radius: 50%;
          background: var(--card-glow);
          filter: blur(38px);
          opacity: 0.55;
          pointer-events: none;
        }

        .summary-card-modern.balance {
          --card-accent: #60a5fa;
          --card-glow: rgba(59, 130, 246, 0.24);
          --card-icon-bg: rgba(59, 130, 246, 0.14);
          --card-icon-color: #60a5fa;
        }

        .summary-card-modern.income {
          --card-accent: #4ade80;
          --card-glow: rgba(74, 222, 128, 0.2);
          --card-icon-bg: rgba(74, 222, 128, 0.13);
          --card-icon-color: #4ade80;
        }

        .summary-card-modern.expense {
          --card-accent: #fb7185;
          --card-glow: rgba(251, 113, 133, 0.2);
          --card-icon-bg: rgba(251, 113, 133, 0.13);
          --card-icon-color: #fb7185;
        }

        .summary-card-modern.transaction {
          --card-accent: #c084fc;
          --card-glow: rgba(192, 132, 252, 0.2);
          --card-icon-bg: rgba(192, 132, 252, 0.13);
          --card-icon-color: #c084fc;
        }

        .summary-card-modern .modern-card-content {
          position: relative;
          z-index: 1;
        }

        .summary-card-modern .modern-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 27px;
        }

        .summary-card-modern .modern-card-icon {
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border: 1px solid var(--card-accent);
          border-color: color-mix(
            in srgb,
            var(--card-accent) 25%,
            transparent
          );
          border-radius: 13px;
          background: var(--card-icon-bg);
          color: var(--card-icon-color);
        }

        .summary-card-modern .modern-card-label {
          color: var(--text-secondary);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
        }

        .summary-card-modern .modern-card-title {
          margin-bottom: 9px;
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 500;
        }

        .summary-card-modern .modern-card-amount {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 7px;
          min-width: 0;
          color: var(--text);
          font-size: clamp(21px, 2vw, 29px);
          font-weight: 750;
          letter-spacing: -0.8px;
          line-height: 1.25;
          overflow-wrap: anywhere;
        }

        .summary-card-modern .modern-card-currency {
          color: var(--text-secondary);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0;
        }

        .summary-card-modern .modern-card-footer {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-top: 20px;
          padding-top: 14px;
          border-top: 1px solid var(--border);
          color: var(--muted);
          font-size: 11px;
        }

        .summary-card-modern .modern-card-footer svg {
          flex-shrink: 0;
          color: var(--card-accent);
        }

        @media (max-width: 700px) {
          .summary-card-modern {
            padding: 19px;
          }

          .summary-card-modern .modern-card-top {
            margin-bottom: 20px;
          }

          .summary-card-modern .modern-card-amount {
            font-size: 25px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .summary-card-modern {
            transition: none;
          }

          .summary-card-modern:hover {
            transform: none;
          }
        }
      `}</style>

      <div
        className={`summary-card-modern ${config.className}`}
        dir={language === "en" ? "ltr" : "rtl"}
      >
        <div className="modern-card-content">
          <div className="modern-card-top">
            <div className="modern-card-icon">
              <Icon size={21} strokeWidth={2} />
            </div>

            <span className="modern-card-label">
              {label}
            </span>
          </div>

          <p className="modern-card-title">{title}</p>

          <h2 className="modern-card-amount" dir="ltr">
            <span>{formattedAmount}</span>

            {type !== "transaction" && (
              <span className="modern-card-currency">
                {currency}
              </span>
            )}
          </h2>

          <div className="modern-card-footer">
            <ArrowUpRight size={14} />
            <span>{description}</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default SummaryCard;
