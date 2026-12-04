"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [data, setData] = useState<
    {
      id: string;
      model: string;
      brand: string;
      description: string;
      price: string;
    }[]
  >([]);

  const getProducts = async () => {
    const res = await fetch("/api/getAll");
    setData(await res.json());
  };

  useEffect(() => {
    getProducts();
  }, []);

  const deleteProduct = async (id: string) => {
    await fetch(`/api/deleteProduct?id=${id}`, {
      method: "DELETE",
    });

    getProducts();
  };

  return (
    <section className="page">
      <h1>Products</h1>

      <div className="productsContainer">
        {data.map((item) => (
          <div className="productCard" key={item.id}>
            <p>Brand: {item.brand}</p>

            <p>
              Model:{" "}
              <Link href={`/singleProductPage/${item.id}`}>
                {item.model}
              </Link>
            </p>

            <p>Description: {item.description}</p>

            <p>Price: €{item.price}</p>

            <button onClick={() => deleteProduct(item.id)}>
              {"DELETE"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}