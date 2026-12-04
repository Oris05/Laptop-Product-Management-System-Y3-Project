"use client";

import { useState } from "react";

export default function Home() {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  async function saveProduct() {
    const params = new URLSearchParams({
      brand,
      model,
      description,
      price,
    });

    await fetch(`/api/saveData?${params}`, {
      method: "GET",
    });
  }

  return (
    <section className="page">
      <h1>Add a Product to the Database</h1>

      <div className="card">
        <h2>Add Product</h2>

        <input
          placeholder="Brand"
          onChange={(e) => setBrand(e.target.value)}
        />

        <input
          placeholder="Model"
          onChange={(e) => setModel(e.target.value)}
        />

        <input
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          placeholder="Price"
          onChange={(e) => setPrice(e.target.value)}
        />

        <button onClick={saveProduct}>
          Add A Product
        </button>
      </div>
    </section>
  );
}