import React from "react";
import useFetch from "./useFetch";
import Card from "./Card";

export default function ProductCards() {
  const { data: products, loading, error } = useFetch("https://fakestoreapi.com/products");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error fetching data</p>;

  return (
    <div className="card-container">
      {products.map((product) => (
        <Card
          key={product.id}
          title={product.title}
          category={product.category}
          price={product.price}
          image={product.image}
        />
      ))}
    </div>
  );
}
