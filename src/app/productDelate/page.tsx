"use client";
import { useState } from "react";
import axios from "axios";
export default function productDealte() {
  const [nameProduct, setnameProduct] = useState({
    NAME: "",
  });

  return (
    <div>
      <input
        placeholder=" name product"
        value={nameProduct.NAME}
        onChange={(e) =>
          setnameProduct({ ...nameProduct, NAME: e.target.value })
        }
      ></input>
      <button
        onClick={(e) => {
          e.preventDefault();
          axios
            .get(
              "http://127.0.0.1:8000/admin/productDealte/" + nameProduct.NAME
            )
            .then((response) => console.log("resomse:", response.data));
        }}
      >
        Sumbit
      </button>
    </div>
  );
}
