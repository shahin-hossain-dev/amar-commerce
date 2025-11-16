import { NextFunction, Request, Response } from 'express';

const routeNotFound = (req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({
    success: false,
    message: 'Route Not Found',
    error: '',
  });
};

export default routeNotFound;
