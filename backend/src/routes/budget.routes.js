
import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  createBudgetSchema,
  updateBudgetSchema,
  budgetIdSchema,
} from "../validators/budget.validator.js";

import {
  getAllBudgets,
  create,
  update,
  remove,
} from "../controllers/budget.controller.js";

const router = Router();

router.use(authenticate);

router.get("/", getAllBudgets);

router.post(
  "/",
  validate(createBudgetSchema),
  create
);

router.patch(
  "/:id",
  validate(budgetIdSchema, "params"),
  validate(updateBudgetSchema),
  update
);

router.delete(
  "/:id",
  validate(budgetIdSchema, "params"),
  remove
);

export default router;
