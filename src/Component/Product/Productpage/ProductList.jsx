import React, { useState } from "react";
import { Link } from "react-router-dom";



const products = [
  { id: 1, name: "DS 2CD1313G0E I", price: 60000, category: "Electronics", image: "https://www.hikvisionindia.com/storage/app/uploads/public/603/8cc/5be/thumb_7612_0_150_0_0_auto.png" },
  { id: 2, name: "DS 2CD1723G1 I(Z)(S)",  price: 25000, category: "Electronics", image: "https://www.hikvisionindia.com/storage/app/uploads/public/603/8cd/828/thumb_7615_0_150_0_0_auto.png" },
  { id: 3, name: "DS-2CD1123G0-I", price: 3000, category: "Fashion", image: "https://www.hikvisionindia.com/storage/app/uploads/public/603/a1d/a09/603a1da09c692143338180.jpg" },
  { id: 4, name: "DS-2CD2023G0-I", price: 2000, category: "Electronics", image: "https://www.hikvisionindia.com/storage/app/uploads/public/603/a1f/6f0/603a1f6f0c117128297250.jpg" },
  { id: 5, name: "DS-2CD2023G0D-IW2", price: 800, category: "Fashion", image: "https://www.hikvisionindia.com/storage/app/uploads/public/603/c7e/6d2/603c7e6d2e5b1198068132.jpg" },
];

const ProductList = () => {

  const [category, setCategory] = useState("All");

  const filteredProducts = category === "All" ? products : products.filter(p => p.category === category);

  return (
    <div className="p-4 my-30 h-65vh  mx-[4.8rem]">
      <h1 className="text-3xl font-bold mb-4">Products</h1>

      <select onChange={(e) => setCategory(e.target.value)} className="mb-4 p-2 border">
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
      </select>

      <div className="grid md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-lg shadow-md">
            <img src={product.image} alt={product.name} className="w-full h-[30vh] object-contain rounded-md" />
            <h2 className="text-xl font-semibold mt-2">{product.name}</h2>
            <Link to={`/product/${product.id}`} className="mt-3 block bg-blue-500 text-white px-4 py-2 rounded-md text-center">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList