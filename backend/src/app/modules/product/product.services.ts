import prisma from '../../utils/dbClient';
import { TProduct } from './product.interface';

const createProductIntoDB = async (payload: TProduct) => {
  try {
    const data = {
      productName: 'Premium Cotton T-Shirt',
      productDescription:
        'High-quality soft cotton t-shirt available in multiple colors and sizes.',
      discountPercent: 2,
      productPrice: 100,
      categoryId: '1',
      thumbnail: 'https://example.com/images/products/tshirt_thumbnail.jpg',
      brandId: '1',
      isActive: true,
      hasVariant: true,
      stock: 150,
      isHotDeal: true,
      isCollection: false,
      isSuitableForYou: true,
      isFeatured: true,
      userId: '1',
    };

    const result = await prisma.product.create({
      data: data,
    });

    return result;
  } catch (error: any) {
    throw Error(error);
  }
};

export const ProductServices = { createProductIntoDB };
