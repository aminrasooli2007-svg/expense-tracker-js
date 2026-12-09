
import prisma from "../config/prisma.js";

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
    const bucketStart = new Date(current);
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

    if (bucketStart >= end) break;
  }

  return buckets;
};

export const getReport = async (userId, period = "year") => {
  const { start, end, bucketType } = getDateRange(period);

  const transactions = await prisma.transaction.findMany({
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
  });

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
      ? Math.round((balance / totalIncome) * 100 * 100) / 100
      : 0;

  const categoryData = Array.from(
    categoryTotals,
    ([name, amount]) => ({
      name,
      amount: Math.round(amount * 100) / 100,
      percentage:
        totalExpenses > 0
          ? Math.round((amount / totalExpenses) * 10000) / 100
          : 0,
    })
  ).sort((a, b) => b.amount - a.amount);

  return {
    period,
    summary: {
      totalIncome: Math.round(totalIncome * 100) / 100,
      totalExpenses: Math.round(totalExpenses * 100) / 100,
      balance: Math.round(balance * 100) / 100,
      savingsRate,
      totalTransactions: transactions.length,
    },
    chartData: buckets.map((bucket) => ({
      ...bucket,
      income: Math.round(bucket.income * 100) / 100,
      expenses: Math.round(bucket.expenses * 100) / 100,
    })),
    categoryData,
  };
};
