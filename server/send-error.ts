import type { ErrorRequestHandler } from "express";

export const sendError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error);
  const code = error?.status ?? error?.statusCode;
  const status = Number.isInteger(code) && code >= 400 && code < 600 ? code : 500;
  // Express parser errors can contain raw request data.
  res.status(status).json({
    message: status === 400 ? "Invalid request" : status < 500 ? "Request rejected" : "Internal server error",
  });
};
