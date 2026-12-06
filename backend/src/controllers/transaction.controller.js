
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "../services/transaction.service.js";

export const getAll = async (req, res, next) => {
  try {
    const transactions = await getTransactions(req.user.id);

    res.status(200).json({
      success: true,
      data: { transactions },
    });
  } catch (error) {
    next(error);
  }
};

export const create = async (req, res, next) => {
  try {
    const transaction = await createTransaction(req.user.id, req.body);

    res.status(201).json({
      success: true,
      message: "Transaction created successfully",
      data: { transaction },
    });
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const transaction = await updateTransaction(
      req.user.id,
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Transaction updated successfully",
      data: { transaction },
    });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    await deleteTransaction(req.user.id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Transaction deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
