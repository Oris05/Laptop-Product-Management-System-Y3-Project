"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function SingleProductPage() {
  const params = useParams();

  const [data, setData] = useState<{
    id: string;
    model: string;
    brand: string;
    description: string;
    price: string;
  }>({
    id: "",
    model: "",
    brand: "",
    description: "",
    price: "",
  });

  const getProduct = async () => {
    const res = await fetch(`/api/getOne?id=${params.id}`);
    setData(await res.json());
  };

  useEffect(() => {
    getProduct();
  }, []);

  const updateProduct = async () => {
    await fetch(`/api/updateProduct?id=${data.id}`, {
      method: "PUT",
      body: JSON.stringify({
        model: data.model,
        brand: data.brand,
        description: data.description,
        price: data.price,
      }),
    });

    getProduct();
  };

  return (
    <section className="page">
      <h1>Individual Product Page</h1>
      <h2>Manage Product Information</h2>

      <div className="card">
        <p>Brand</p>
        <input
          value={data.brand}
          onChange={(e) =>
            setData({
              id: data.id,
              model: data.model,
              brand: e.target.value,
              description: data.description,
              price: data.price,
            })
          }
        />

        <p>Model</p>
        <input
          value={data.model}
          onChange={(e) =>
            setData({
              id: data.id,
              model: e.target.value,
              brand: data.brand,
              description: data.description,
              price: data.price,
            })
          }
        />

        <p>Description</p>
        <input
          value={data.description}
          onChange={(e) =>
            setData({
              id: data.id,
              model: data.model,
              brand: data.brand,
              description: e.target.value,
              price: data.price,
            })
          }
        />

        <p>Price</p>
        <input
          value={data.price}
          onChange={(e) =>
            setData({
              id: data.id,
              model: data.model,
              brand: data.brand,
              description: data.description,
              price: e.target.value,
            })
          }
        />

        <button onClick={updateProduct}>
          {"Update Product"}
        </button>
      </div>
    </section>
  );
}