import { list } from "postcss";
import { string, z } from "zod";
const AttributeValueSchema = z.object({
  Key: z.string(), // يمثل CategoryAttribute.Key
  Value: z.string(), // يمثل AttributeValue.Value
});

export const ProductSchemaUpdate = z.object({
  Idproduct: z.number(),
  NameProduct: z.string(),
  Description: z.string(),
  Price: z.number(),
});
