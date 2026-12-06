import { getSessionUser } from "../services/session.service.js";

export const authenticate = async (req, res, next) => {
  try {
    const token = req.cookies?.expenseflow_session;

    const user = await getSessionUser(token);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};