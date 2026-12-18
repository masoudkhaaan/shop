import { z } from "zod";

export const insertProductSchema = z.object({
  name: z.string().min(1, { message: "نام محصول الزامی است" }),

  slug: z.string().min(1, { message: "اسلاگ محصول الزامی است" }),

  category: z.string().min(1, { message: "انتخاب دسته‌بندی الزامی است" }),

  brand: z.string().min(1, { message: "نام برند الزامی است" }),

  description: z.string().min(1, { message: "توضیحات محصول الزامی است" }),

  stock: z.number().min(0, {
    message: "موجودی محصول نمی‌تواند عدد منفی باشد",
  }),

  image: z.string().min(1, { message: "تصویر محصول الزامی است" }),

  price: z.number().min(0, {
    message: "قیمت محصول نمی‌تواند عدد منفی باشد",
  }),
});
