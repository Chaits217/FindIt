export function notFound(req, res, next) {
  res.status(404); next(new Error(`Route not found: ${req.originalUrl}`));
}
export function errorHandler(error, req, res, next) {
  let status = res.statusCode === 200 ? 500 : res.statusCode;
  if (error.name === "ValidationError") status = 400;
  if (error.name === "CastError") status = 400;
  res.status(status).json({ message: error.message || "Server error" });
}