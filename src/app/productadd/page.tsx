"use client";
import { useRouter } from "next/navigation";
import type { ProductFormtype } from "@/valdtionForm/types/producttype";
import Leftobbar from "../bascparts/leftbar";
import Tobbar from "../bascparts/topBar";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProductSchema } from "@/valdtionForm/schema/productadd";
import axios from "axios";
import { useEffect } from "react";
import { useAbly } from "ably/react";
import { AblyProvider } from "ably/react";
import Ably from "ably";
import { useState } from "react";
import { json } from "zod";
import { strict } from "assert";
export default function productadd() {
  const DataFrom = new FormData();
  const [image, setImage] = useState<File | null>(null);
  const router2 = useRouter();
  const {
    register,
    getValues,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ProductFormtype>({
    resolver: zodResolver(ProductSchema),
    defaultValues: {
      NameProduct: "",
      Description: "",
      Price: 0,
      ProductDetails: {
        Brand: "",
      },
      Category: {
        NameCategory: "",
      },
      Count: 0,
      Attributes: [{ Key: "", Value: " " }],
      ImgeName: "",
    },
  });
  const { fields, append, remove } = useFieldArray({
    control,
    name: "Attributes",
  });
  return (
    <div>
      <Tobbar></Tobbar>
      <Leftobbar></Leftobbar>
      <form
        onSubmit={handleSubmit(async (data) => {
          const formData = new FormData();
          if (image !== null) {
            data.ImgeName = image.name;
          }
          axios
            .post("http://localhost:5216/api/ProductOP/AddProduct", data)
            .then((respone) => console.log("Response -> ", respone))
            .catch((erro) => {
              console.log("error:", erro);
            });
        })}
      >
        <input placeholder="nameproduct" {...register("NameProduct")}></input>
        <input placeholder="Description" {...register("Description")}></input>
        <input
          placeholder="Price"
          type="number"
          {...register("Price", { valueAsNumber: true })}
        ></input>
        <input
          placeholder="Brand"
          {...register("ProductDetails.Brand")}
        ></input>
        <input
          placeholder="NameCategory"
          {...register("Category.NameCategory")}
        ></input>
        <input
          placeholder="Image"
          type="file"
          onChange={(e) => {
            const files = e.target.files;
            if (files && files.length > 0) {
              const file = files[0];
              console.log(file);
              setImage(file);
            }
          }}
        ></input>
        <input type="number" placeholder="Count" {...register("Count")}></input>
        {fields.map((fild, index) => (
          <div key={fild.id}>
            <input {...register(`Attributes.${index}.Key`)} placeholder="Key" />
            <input
              {...register(`Attributes.${index}.Value`)}
              placeholder="value"
            />
            <button type="button" onClick={() => remove(index)}>
              Remove
            </button>
          </div>
        ))}
        <button type="button" onClick={() => append({ Key: "", Value: "" })}>
          Add
        </button>
        <button type="submit" onClick={(e) => {}}>
          Sumbi
        </button>
      </form>
    </div>
  );
}
