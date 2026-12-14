import { STATUS_CODES } from "node:http";
import { ZodError } from "zod";

export default (err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  let status = err.statusCode || err.status || 500;
  let message = err.message || "Something has gone severely wrong!";

  if (err instanceof ZodError) {
    status = 400;
    const issues = err.issues || err.errors || [];
    message = issues.map((e) => e.message).join(", ") || "Valideringsfejl";
  }

  res.status(status).json({
    error: STATUS_CODES[status] || "Internal Server Error",
    message,
    status,
  });
};