import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const UseSearch= () => {

  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);

  const price = Number(searchParams.get("price"));
  const category= searchParams.get("category") || "beauty"

  useEffect(() => {

    fetch(`https://dummyjson.com/products/category/${category}`)
      .then(res => res.json())
      .then(data => setProducts(data.products));

  }, [category]);

  const filterProducts = products.filter(p=>p.price<=price)

  return (
    <div>

      <h2>Categories</h2>

      <button onClick={() => setSearchParams({ price:10 , category:"beauty" })}>
        Mobiles
      </button>

      <button onClick={() => setSearchParams()}>
        Laptops
      </button>

      <button onClick={() => setSearchParams()}>
        Tablets
      </button>

      <h2>Products</h2>

      {filterProducts.map(p => (
        <p key={p.id}>{p.title}-{p.price}</p>
      ))}

    </div>
  );
};

export default UseSearch;
