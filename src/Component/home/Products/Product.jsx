import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetch("https://lookoutline-backend.onrender.com/api/products")
      .then((response) => response.json())
      .then((data) => {
        console.log("API Response:", data);

        if (!data.products || !Array.isArray(data.products)) {
          throw new Error("Expected `products` array but got something else");
        }

        setProducts(data.products);

        const uniqueCategories = [
          ...new Set(data.products.map((product) => product.category)),
        ];
        setCategories(uniqueCategories);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Fetch Error:", error);
        setError(error.message);
        setLoading(false);
      });
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - 1 && i <= currentPage + 1)
    ) {
      pageNumbers.push(i);
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      pageNumbers.push("...");
    }
  }

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500"></div>
      </div>
    );
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <div className="lg:max-w-7xl sm:max-w-6x1 mx-auto py-6 px-2 flex gap-6">
      <div className="hidden lg:block w-1/4 h-fit p-4 bg-white rounded-[1vw] shadow-[0_2px_10px_rgba(0,0,0,0.25)] space-y-2">
        <h2 className="text-lg font-bold mb-4">Filter by Categories</h2>
        <div className="flex flex-col gap-2">
          <button
            className={`w-full text-left p-2 rounded-lg ${
              selectedCategory === "" ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setSelectedCategory("")}
          >
            All Categories
          </button>
          {categories.map((category, index) => (
            <button
              key={index}
              className={`w-full text-left p-2 rounded-lg ${
                selectedCategory === category
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="w-1/1 lg:w-3/4 md:w-1/1 sm:w-1/1 p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {paginatedProducts.map((product, key) => (
            <Link to={`/product/${product._id}`} key={key}>
              <div
                key={product._id}
                className="bg-white shadow-md rounded-lg p-4"
              >
                <img
                  src={product.imageUrls[0]}
                  alt={product.productName}
                  className="w-full h-48 object-cover rounded"
                />
                <h2 className="text-md/6 font-bold text-amber-500 mt-2">
                  {product.model}
                </h2>
                <h3 className="text-sm font-normal mt-2 truncate">
                  {product.productName}
                </h3>
                <p className="text-gray-600">₹{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="flex justify-center items-center mt-5 gap-2 bg-gray-100 p-3 rounded-lg">
          <button
            className="p-2 h-10 w-10 text-center justific-center bg-gray-300 rounded-lg disabled:opacity-50"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            &#x276E;
          </button>
          {pageNumbers.map((num, index) => (
            <button
              key={index}
              className={`p-2 h-10 w-10 text-center justific-center relative  rounded-lg ${
                num === currentPage ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
              onClick={() => num !== "..." && setCurrentPage(num)}
              disabled={num === "..."}
            >
              {num}
            </button>
          ))}
          <button
            className="p-2 h-10 w-10 text-center justific-center bg-gray-300 rounded-lg disabled:opacity-50"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            &#x276F;
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
