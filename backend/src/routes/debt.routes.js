
import { Router } from "express";

import {
  getAll,
  create,
  update,
  remove,
  addPayment,
} from "../controllers/debt.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  createDebtSchema,
  updateDebtSchema,
  createDebtPaymentSchema,
  debtIdSchema,
} from "../validators/debt.validator.js";

const router = Router();

router.use(authenticate);

router.get("/", getAll);

router.post(
  "/",
  validate(createDebtSchema),
  create
);

router.patch(
  "/:id",
  validate(debtIdSchema, "params"),
  validate(updateDebtSchema),
  update
);

router.delete(
  "/:id",
  validate(debtIdSchema, "params"),
  remove
);

router.post(
  "/:id/payments",
  validate(debtIdSchema, "params"),
  validate(createDebtPaymentSchema),
  addPayment
);

export default router;
