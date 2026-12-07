
import prisma from "../config/prisma.js";

const getMonthRange = (month) => {
  const [year, monthNumber] = month.split("-").map(Number);

  const startDate = new Date(Date.UTC(year, monthNumber - 1, 1));

  const endDate = new Date(
    Date.UTC(year, monthNumber, 1)
  );

  return { startDate, endDate };
};

const getBudgetWithSpending = async (budget) => {
  const { startDate, endDate } = getMonthRange(
    budget.month.toISOString().slice(0, 7)
  );

  const transactions = await prisma.transaction.findMany({
    where: {
      userId: budget.userId,
      category: budget.category,
      type: "expense",
      date: {
        gte: startDate,
        lt: endDate,
      },
    },
    select: {
      amount: true,
    },
  });

  const spent = transactions.reduce(
    (total, transaction) =>
      total + Number(transaction.amount),
    0
  );

  const amount = Number(budget.amount);

  return {
    ...budget,
    amount,
    spent,
    remaining: Math.max(amount - spent, 0),
    percentage: Math.round((spent / amount) * 100),
    isExceeded: spent > amount,
  };
};

export const getBudgets = async (userId, month) => {
  const { startDate, endDate } = getMonthRange(month);

  const budgets = await prisma.budget.findMany({
    where: {
      userId,
      month: startDate,
    },
    orderBy: {
      category: "asc",
    },
  });

  return Promise.all(
    budgets.map(getBudgetWithSpending)
  );
};

export const createBudget = async (userId, data) => {
  const { startDate } = getMonthRange(data.month);

  try {
    const budget = await prisma.budget.create({
      data: {
        userId,
        category: data.category,
        amount: data.amount,
        month: startDate,
      },
    });

    return getBudgetWithSpending(budget);
  } catch (error) {
    if (error.code === "P2002") {
      const conflict = new Error(
        "A budget already exists for this category and month"
      );
      conflict.status = 409;
      throw conflict;
    }

    throw error;
  }
};

export const updateBudget = async (userId, id, data) => {
  const result = await prisma.budget.updateMany({
    where: { id, userId },
    data,
  });

  if (result.count === 0) {
    const error = new Error("Budget not found");
    error.status = 404;
    throw error;
  }

  const budget = await prisma.budget.findFirst({
    where: { id, userId },
  });

  return getBudgetWithSpending(budget);
};

export const deleteBudget = async (userId, id) => {
  const result = await prisma.budget.deleteMany({
    where: { id, userId },
  });

  if (result.count === 0) {
    const error = new Error("Budget not found");
    error.status = 404;
    throw error;
  }

  return true;
};
