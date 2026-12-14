class ErrorHandler extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const errorMiddleware = (err, req, res, next) => {
  err.message = err.message || "Internal Server Error";
  err.statusCode = err.statusCode || 500;

  if (err.name === "CastError") {
    err = new ErrorHandler(`Invalid ${err.path}`, 400);
  }
  if (err.code === 11000) {
    err = new ErrorHandler(
      `${Object.keys(err.keyValue)} already exists`,
      400
    );
  }
  if (err.name === "JsonWebTokenError") {
    err = new ErrorHandler("Invalid token, login again", 400);
  }
  if (err.name === "TokenExpiredError") {
    err = new ErrorHandler("Token expired, login again", 400);
  }
  if (err.name === "ValidationError") {
    const msg = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
    err = new ErrorHandler(msg, 400);
  }

  return res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
};

export default ErrorHandler;