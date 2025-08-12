"use client";
import { useRouter } from "next/navigation";

export default function Leftobbar() {
  const router = useRouter();
  const router2 = useRouter();

  return (
    <div className="">
      <button
        onClick={(e) => {
          router.push("/product");
        }}
      >
        Product
      </button>
      <button
        onClick={(e) => {
          router2.push("/User");
        }}
      >
        User
      </button>
      <button
        onClick={(e) => {
          router.push("/Acouunt");
        }}
      >
        Acouunt
      </button>
    </div>
  );
}
