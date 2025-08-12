import { string, z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProductSchema } from "../schema/productadd";
export type ProductFormtype = z.infer<typeof ProductSchema>;
