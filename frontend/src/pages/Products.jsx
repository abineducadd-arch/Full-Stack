import React, { useEffect, useState } from "react";
import API from '../Api'

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("products/")   // 👈 API endpoint
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Products</h1>

      {products.length === 0 ? (
        <p>No data found</p>
      ) : (
        products.map((item) => (
          <div key={item.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
            <h3>{item.pro_name}</h3>
            <p>Price: ₹{item.pro_price}</p>
            <p>{item.pro_des}</p>
            <img src={item.pro_image} alt={item.pro_name} width="150" />
          </div>
        ))
      )}
    </div>
  );
};

export default Products;
