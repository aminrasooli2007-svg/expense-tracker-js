
import { Router } from "express";

import {
  getAll,
  create,
  update,
  remove,
} from "../controllers/transaction.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  createTransactionSchema,
  updateTransactionSchema,
} from "../validators/transaction.validator.js";

const router = Router();

router.use(authenticate);

router.get("/", getAll);

router.post(
  "/",
  validate(createTransactionSchema),
  create
);

router.patch(
  "/:id",
  validate(updateTransactionSchema),
  update
);

router.delete("/:id", remove);

export default router;
