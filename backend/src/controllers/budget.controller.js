
import {
  getBudgets,
  createBudget,
  updateBudget,
  deleteBudget,
} from "../services/budget.service.js";

export const getAllBudgets = async (req, res, next) => {
  try {
    const month = req.query.month;

    if (!month || !/^\d{4}-\d{2}$/.test(month)) {
      return res.status(400).json({
        success: false,
        message: "A valid month in YYYY-MM format is required",
      });
    }

    const budgets = await getBudgets(req.user.id, month);

    res.status(200).json({
      success: true,
      data: { budgets },
    });
  } catch (error) {
    next(error);
  }
};

export const create = async (req, res, next) => {
  try {
    const budget = await createBudget(req.user.id, req.body);

    res.status(201).json({
      success: true,
      message: "Budget created successfully",
      data: { budget },
    });
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const budget = await updateBudget(
      req.user.id,
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Budget updated successfully",
      data: { budget },
    });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req, res, next) => {
  try {
    await deleteBudget(req.user.id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Budget deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
