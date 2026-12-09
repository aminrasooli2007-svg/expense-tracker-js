
import prisma from "../config/prisma.js";

const roundMoney = (value) =>
  Math.round((Number(value) + Number.EPSILON) * 100) / 100;

const getDateRange = (period) => {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();

  if (period === "month") {
    return {
      start: new Date(Date.UTC(year, month, 1)),
      end: new Date(Date.UTC(year, month + 1, 1)),
      bucketType: "day",
    };
  }

  if (period === "six") {
    return {
      start: new Date(Date.UTC(year, month - 5, 1)),
      end: new Date(Date.UTC(year, month + 1, 1)),
      bucketType: "month",
    };
  }

  if (period === "year") {
    return {
      start: new Date(Date.UTC(year, 0, 1)),
      end: new Date(Date.UTC(year + 1, 0, 1)),
      bucketType: "month",
    };
  }

  const error = new Error(
    "Invalid period. Use month, six, or year."
  );
  error.status = 400;
  throw error;
};

const createBuckets = (start, end, bucketType) => {
  const buckets = [];
  const current = new Date(start);

  while (current < end) {
    const key =
      bucketType === "day"
        ? String(current.getUTCDate())
        : `${current.getUTCFullYear()}-${String(
            current.getUTCMonth() + 1
          ).padStart(2, "0")}`;

    const label =
      bucketType === "day"
        ? String(current.getUTCDate())
        : current.toLocaleString("en-US", {
            month: "short",
            timeZone: "UTC",
          });

    buckets.push({
      key,
      label,
      income: 0,
      expenses: 0,
    });

    if (bucketType === "day") {
      current.setUTCDate(current.getUTCDate() + 1);
    } else {
      current.setUTCMonth(current.getUTCMonth() + 1);
    }
  }

  return buckets;
};

const getDebtSummary = (debts, paymentAggregate, now) => {
  let totalOwedToMe = 0;
  let totalIOwe = 0;
  let overdueDebts = 0;
  let overdueAmount = 0;

  for (const debt of debts) {
    const amount = Number(debt.amount);
    const paid = Number(debt.paid);
    const remaining = Math.max(0, amount - paid);

    if (debt.direction === "owed") {
      totalOwedToMe += remaining;
    } else if (debt.direction === "owe") {
      totalIOwe += remaining;
    }

    if (
      remaining > 0 &&
      debt.dueDate &&
      new Date(debt.dueDate) < now
    ) {
      overdueDebts += 1;
      overdueAmount += remaining;
    }
  }

  return {
    totalOwedToMe: roundMoney(totalOwedToMe),
    totalIOwe: roundMoney(totalIOwe),
    netDebt: roundMoney(totalOwedToMe - totalIOwe),
    overdueDebts,
    overdueAmount: roundMoney(overdueAmount),
    totalDebtPayments: roundMoney(
      Number(paymentAggregate._sum.amount || 0)
    ),
    paymentCount: paymentAggregate._count._all,
    totalDebtRecords: debts.length,
  };
};

export const getReport = async (userId, period = "year") => {
  const { start, end, bucketType } = getDateRange(period);
  const now = new Date();

  const [
    transactions,
    debts,
    paymentAggregate,
  ] = await Promise.all([
    prisma.transaction.findMany({
      where: {
        userId,
        date: {
          gte: start,
          lt: end,
        },
      },
      orderBy: {
        date: "asc",
      },
    }),

    prisma.debt.findMany({
      where: {
        userId,
      },
      select: {
        amount: true,
        paid: true,
        direction: true,
        dueDate: true,
      },
    }),

    prisma.debtPayment.aggregate({
      where: {
        userId,
        date: {
          gte: start,
          lt: end,
        },
      },
      _sum: {
        amount: true,
      },
      _count: {
        _all: true,
      },
    }),
  ]);

  let totalIncome = 0;
  let totalExpenses = 0;

  const categoryTotals = new Map();
  const buckets = createBuckets(start, end, bucketType);
  const bucketMap = new Map(
    buckets.map((bucket) => [bucket.key, bucket])
  );

  for (const transaction of transactions) {
    const amount = Number(transaction.amount);

    if (!Number.isFinite(amount)) continue;

    if (transaction.type === "income") {
      totalIncome += amount;
    } else if (transaction.type === "expense") {
      totalExpenses += amount;
    } else {
      continue;
    }

    const transactionDate = new Date(transaction.date);

    const bucketKey =
      bucketType === "day"
        ? String(transactionDate.getUTCDate())
        : `${transactionDate.getUTCFullYear()}-${String(
            transactionDate.getUTCMonth() + 1
          ).padStart(2, "0")}`;

    const bucket = bucketMap.get(bucketKey);

    if (bucket) {
      if (transaction.type === "income") {
        bucket.income += amount;
      } else {
        bucket.expenses += amount;
      }
    }

    if (transaction.type === "expense") {
      const category = transaction.category || "Others";

      categoryTotals.set(
        category,
        (categoryTotals.get(category) || 0) + amount
      );
    }
  }

  const balance = totalIncome - totalExpenses;

  const savingsRate =
    totalIncome > 0
      ? roundMoney((balance / totalIncome) * 100)
      : 0;

  const categoryData = Array.from(
    categoryTotals,
    ([name, amount]) => ({
      name,
      amount: roundMoney(amount),
      percentage:
        totalExpenses > 0
          ? roundMoney((amount / totalExpenses) * 100)
          : 0,
    })
  ).sort((a, b) => b.amount - a.amount);

  const debtSummary = getDebtSummary(
    debts,
    paymentAggregate,
    now
  );

  return {
    period,
    summary: {
      totalIncome: roundMoney(totalIncome),
      totalExpenses: roundMoney(totalExpenses),
      balance: roundMoney(balance),
      savingsRate,
      totalTransactions: transactions.length,
    },
    debtSummary,
    chartData: buckets.map((bucket) => ({
      ...bucket,
      income: roundMoney(bucket.income),
      expenses: roundMoney(bucket.expenses),
    })),
    categoryData,
  };
};
