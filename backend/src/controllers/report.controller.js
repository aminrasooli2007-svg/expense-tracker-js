
import { getReport } from "../services/report.service.js";

export const getReports = async (req, res, next) => {
  try {
    const period = req.query.period || "year";

    const report = await getReport(req.user.id, period);

    res.status(200).json({
      success: true,
      data: {
        report,
      },
    });
  } catch (error) {
    next(error);
  }
};
