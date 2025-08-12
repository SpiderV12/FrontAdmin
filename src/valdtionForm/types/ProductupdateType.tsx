import { ProductSchemaUpdate } from "../schema/productUpdate";
import { string, z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
export type ProductUpdateFormtype = z.infer<typeof ProductSchemaUpdate>;
