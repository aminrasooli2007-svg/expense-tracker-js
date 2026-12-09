
import {
  getDebts,
  createDebt,
  updateDebt,
  deleteDebt,
  createDebtPayment,
} from "../services/debt.service.js";

export const getAll = async (req, res, next) => {
  try {
    const debts = await getDebts(req.user.id);

    res.status(200).json({
      success: true,
      data: { debts },
    });
  } catch (error) {
    next(error);
  }
};

export const create = async (req, res, next) => {
  try {
    const debt = await createDebt(req.user.id, req.body);

    res.status(201).json({
      success: true,
      message: "Debt created successfully",
      data: { debt },
    });
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const debt = await updateDebt(
      req.user.id,
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Debt updated successfully",
      data: { debt },
    });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    await deleteDebt(req.user.id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Debt deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const addPayment = async (req, res, next) => {
  try {
    const payment = await createDebtPayment(
      req.user.id,
      req.params.id,
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Payment recorded successfully",
      data: { payment },
    });
  } catch (error) {
    next(error);
  }
};
