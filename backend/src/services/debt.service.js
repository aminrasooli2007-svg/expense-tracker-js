
import { Prisma } from "@prisma/client";
import prisma from "../config/prisma.js";

const mapDebt = (debt) => ({
  id: debt.id,
  person: debt.personName,
  description: debt.description || "",
  type: debt.direction,
  amount: Number(debt.amount),
  paid: Number(debt.paid),
  dueDate: debt.dueDate,
  payments: debt.payments.map((payment) => ({
    id: payment.id,
    amount: Number(payment.amount),
    date: payment.date,
    note: payment.note || "",
  })),
  createdAt: debt.createdAt,
  updatedAt: debt.updatedAt,
});

export const getDebts = async (userId) => {
  const debts = await prisma.debt.findMany({
    where: { userId },
    include: {
      payments: {
        orderBy: { date: "desc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return debts.map(mapDebt);
};

export const createDebt = async (userId, data) => {
  const debt = await prisma.debt.create({
    data: {
      personName: data.person,
      description: data.description || null,
      direction: data.type,
      amount: data.amount,
      dueDate: data.dueDate ?? null,
      userId,
    },
    include: { payments: true },
  });

  return mapDebt(debt);
};

export const updateDebt = async (userId, id, data) => {
  const existingDebt = await prisma.debt.findFirst({
    where: { id, userId },
  });

  if (!existingDebt) {
    const error = new Error("Debt not found");
    error.status = 404;
    throw error;
  }

  if (
    data.amount !== undefined &&
    new Prisma.Decimal(data.amount).lessThan(existingDebt.paid)
  ) {
    const error = new Error("Amount cannot be less than the amount already paid");
    error.status = 400;
    throw error;
  }

  const result = await prisma.debt.updateMany({
    where: { id, userId },
    data: {
      ...(data.person !== undefined && {
        personName: data.person,
      }),
      ...(data.description !== undefined && {
        description: data.description || null,
      }),
      ...(data.type !== undefined && {
        direction: data.type,
      }),
      ...(data.amount !== undefined && {
        amount: data.amount,
      }),
      ...(data.dueDate !== undefined && {
        dueDate: data.dueDate,
      }),
    },
  });

  if (result.count === 0) {
    const error = new Error("Debt not found");
    error.status = 404;
    throw error;
  }

  const updatedDebt = await prisma.debt.findFirst({
    where: { id, userId },
    include: {
      payments: {
        orderBy: { date: "desc" },
      },
    },
  });

  return mapDebt(updatedDebt);
};

export const deleteDebt = async (userId, id) => {
  const result = await prisma.debt.deleteMany({
    where: { id, userId },
  });

  if (result.count === 0) {
    const error = new Error("Debt not found");
    error.status = 404;
    throw error;
  }

  return true;
};

export const createDebtPayment = async (userId, debtId, data) => {
  return prisma.$transaction(async (tx) => {
    const debt = await tx.debt.findFirst({
      where: {
        id: debtId,
        userId,
      },
    });

    if (!debt) {
      const error = new Error("Debt not found");
      error.status = 404;
      throw error;
    }

    const paymentAmount = new Prisma.Decimal(data.amount);
    const remaining = debt.amount.minus(debt.paid);

    if (paymentAmount.greaterThan(remaining)) {
      const error = new Error("Payment cannot exceed the remaining debt");
      error.status = 400;
      throw error;
    }

    const payment = await tx.debtPayment.create({
      data: {
        amount: data.amount,
        date: data.date || new Date(),
        note: data.note || null,
        debtId,
        userId,
      },
    });

    await tx.debt.update({
      where: { id: debtId },
      data: {
        paid: {
          increment: paymentAmount,
        },
      },
    });

    return {
      id: payment.id,
      amount: Number(payment.amount),
      date: payment.date,
      note: payment.note || "",
    };
  });
};
