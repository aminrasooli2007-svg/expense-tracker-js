
import prisma from "../config/prisma.js";

export const getTransactions = async (userId) => {
  return prisma.transaction.findMany({
    where: { userId },
    orderBy: [
      { date: "desc" },
      { createdAt: "desc" },
    ],
  });
};

export const createTransaction = async (userId, data) => {
  return prisma.transaction.create({
    data: {
      ...data,
      amount: String(data.amount),
      userId,
    },
  });
};

export const updateTransaction = async (userId, id, data) => {
  const result = await prisma.transaction.updateMany({
    where: {
      id,
      userId,
    },
    data: {
      ...data,
      ...(data.amount !== undefined && {
        amount: String(data.amount),
      }),
    },
  });

  if (result.count === 0) {
    const error = new Error("Transaction not found");
    error.status = 404;
    throw error;
  }

  return prisma.transaction.findFirst({
    where: { id, userId },
  });
};

export const deleteTransaction = async (userId, id) => {
  const result = await prisma.transaction.deleteMany({
    where: {
      id,
      userId,
    },
  });

  if (result.count === 0) {
    const error = new Error("Transaction not found");
    error.status = 404;
    throw error;
  }

  return true;
};
