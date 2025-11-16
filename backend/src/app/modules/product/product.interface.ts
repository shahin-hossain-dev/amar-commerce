import { Decimal } from '@prisma/client/runtime/index-browser';

export type TProduct = {
  id: string;
  productName: string;
  productDescription: string;
  discountPercent?: Decimal;
  categoryId: string;
  thumbnail: string;
  brandId: string;
  isActive: boolean;
  hasVariant: boolean;
  stock: number;
  isHotDeal: boolean;
  isCollection: boolean;
  isSuitableForYou: boolean;
  isFeatured: boolean;
  userId: string;
  images: TProductImage[];
  productOptions?: TProductOptions[];
};

export type TProductImage = {
  id: string;
  productId: string;
  url: string;
};

export type TProductOptions = {
  id: string;
  name: string;
  productId: string;
  optionValues: TProductOptionValues[];
};

export type TProductOptionValues = {
  id: string;
  variant_option_id: string;
  value: string;
};
