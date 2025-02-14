import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom";

const Product = () => {

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  useEffect(() => {
    fetch("https://fakestoreapi.com/products") 
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      });
  }, []);

  const handleFilter = (selectedCategory) => {
    setCategory(selectedCategory);
    setCurrentPage(1);
    if (selectedCategory === "all") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((product) => product.category === selectedCategory));
    }
  };

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };


  return (
    <div className="max-w-7xl mx-auto p-6 flex gap-6">
    {loading ? (
      <div className="flex justify-center items-center w-full h-64 text-lg font-semibold">Loading...</div>
    ) : (
      <>        
        <div className="hidden md:block w-1/4 h-fit bg-white p-4 rounded-[1vw] shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
          <h2 className="text-lg font-bold mb-4">Filter by Category</h2>
          <ul className="space-y-2">
            <li>
              <button className={`w-full text-left p-2 rounded-lg ${category === "all" ? "bg-orange-500 text-white" : "bg-gray-200"}`} onClick={() => handleFilter("all")}>
                All Categories
              </button>
            </li>
            <li>
              <button className={`w-full text-left p-2 rounded-lg ${category === "men's clothing" ? "bg-orange-500 text-white" : "bg-gray-200"}`} onClick={() => handleFilter("men's clothing")}>
                Men's Clothing
              </button>
            </li>
            <li>
              <button className={`w-full text-left p-2 rounded-lg ${category === "women's clothing" ? "bg-orange-500 text-white" : "bg-gray-200"}`} onClick={() => handleFilter("women's clothing")}>
                Women's Clothing
              </button>
            </li>
            <li>
              <button className={`w-full text-left p-2 rounded-lg ${category === "jewelery" ? "bg-orange-500 text-white" : "bg-gray-200"}`} onClick={() => handleFilter("jewelery")}>
                Jewelry
              </button>
            </li>
            <li>
              <button className={`w-full text-left p-2 rounded-lg ${category === "electronics" ? "bg-orange-500 text-white" : "bg-gray-200"}`} onClick={() => handleFilter("electronics")}>
                Electronics
              </button>
            </li>
          </ul>
        </div>

        <div className="w-3/4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentProducts.map((product) => (
               <Link to={`/product/${product.id}`}>
              <div key={product.id} className="bg-white shadow-md rounded-xl duration-500 hover:scale-105 hover:shadow-xl p-2">
                <img src={product.image} alt={product.title} className="h-48 mx-auto object-cover rounded-t-xl" />
                <div className="px-4 py-3 w-72">
                <h2 className="text-lg font-bold text-black truncate capitalize">{product.title}</h2>
                <p className="text-lg font-semibold text-black cursor-auto my-3">${product.price}</p>             
                </div>
              </div>
              </Link>
            ))}
          </div>
          <div className="flex justify-center mt-6 space-x-2">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg bg-gray-200 disabled:opacity-50"
            >
              ◀ Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                className={`px-4 py-2 rounded-lg ${currentPage === i + 1 ? "bg-orange-500 text-white" : "bg-gray-200"}`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg bg-gray-200 disabled:opacity-50"
            >
              Next ▶
            </button>
          </div>
        </div>
      </>
    )}
  </div>
  
    )
}

export default Product 