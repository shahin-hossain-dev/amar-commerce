import { StatusCodes } from 'http-status-codes';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { ProductServices } from './product.services';

const createProduct = catchAsync(async (req, res, next) => {
  const body = req.body;

  const result = await ProductServices.createProductIntoDB(body);

  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Product Create Successfully',
    data: result,
  });
});

export const ProductController = { createProduct };
