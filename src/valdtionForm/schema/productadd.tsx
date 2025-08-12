import { list } from "postcss";
import { number, string, z } from "zod";
const AttributeValueSchema = z.object({
  Key: z.string(), // يمثل CategoryAttribute.Key
  Value: z.string(), // يمثل AttributeValue.Value
});

export const ProductSchema = z.object({
  NameProduct: z.string(),
  Description: z.string(),
  Price: z.number(),

  ProductDetails: z.object({
    Brand: z.string(),
  }),

  Category: z.object({
    NameCategory: z.string(), // اسم التصنيف، يمكنك تغييره إلى Id إذا كان موجودًا
  }),
  Count: z.number(),
  Attributes: z.array(AttributeValueSchema), // قائمة بالخصائص + القيم

  ImgeName: z.string(),
});
