import { NextFunction, Request, Response } from 'express';

const globalErrorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const statusCode = 500;
  const message = error.message || 'Something Went Wrong';

  if (error) {
    res.status(statusCode).json({
      success: false,
      message: message,
      error: error,
    });
  }

  next();
};

export default globalErrorHandler;
