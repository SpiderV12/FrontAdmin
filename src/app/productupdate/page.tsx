"use client";
import { useRouter } from "next/navigation";
import { ProductUpdateFormtype } from "@/valdtionForm/types/ProductupdateType";
import Leftobbar from "../bascparts/leftbar";
import Tobbar from "../bascparts/topBar";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProductSchemaUpdate } from "@/valdtionForm/schema/productUpdate";
import axios from "axios";
import { useEffect } from "react";
import { useAbly } from "ably/react";
import { AblyProvider } from "ably/react";
import Ably from "ably";
import { useState } from "react";
export default function productUpdate() {
  const DataFrom = new FormData();
  const [image, setImage] = useState<File | null>(null);
  const router2 = useRouter();
  const {
    register,
    getValues,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ProductUpdateFormtype>({
    resolver: zodResolver(ProductSchemaUpdate),
    defaultValues: {
      Idproduct: 0,
      NameProduct: "",
      Description: "",
      Price: 0,
    },
  });

  return (
    <div>
      <Tobbar></Tobbar>
      <Leftobbar></Leftobbar>
      <form
        onSubmit={handleSubmit(
          async (data) => {
            axios
              .post("http://127.0.0.1:8000/admin/productUpdate", data)
              .then((respone) => console.log("Response -> ", respone.data))
              .catch((erro) => {
                console.log("error:", erro);
              });
          },
          (e) => console.log("err", e)
        )}
      >
        <input
          placeholder="ProductId"
          {...register("Idproduct", { valueAsNumber: true })}
        ></input>

        <input placeholder="nameproduct" {...register("NameProduct")}></input>
        <input placeholder="Description" {...register("Description")}></input>
        <input
          placeholder="Price"
          type="number"
          {...register("Price", { valueAsNumber: true })}
        ></input>

        <button type="submit" onClick={(e) => {}}>
          Sumbi
        </button>
      </form>
    </div>
  );
}
