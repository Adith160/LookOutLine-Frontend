import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const SkeletonCard = () => (
  <div className="bg-white shadow-md rounded-lg p-4 animate-pulse">
    <div className="w-full h-48 bg-gray-300 rounded mb-4"></div>
    <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
    <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
  </div>
);

const Product = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetch(`${backendUrl}/api/products`)
      .then((response) => response.json())
      .then((data) => {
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

  const CategorySkeleton = () => (
    <div className="flex flex-col gap-2 animate-pulse">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-8 bg-gray-300 rounded w-full" />
      ))}
    </div>
  );
  
  const ProductSkeleton = () => (
    <div className="bg-white shadow-md rounded-lg p-4 animate-pulse">
      <div className="w-full h-48 bg-gray-300 rounded mb-4"></div>
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-1/4"></div>
    </div>
  );
  
  const PaginationSkeleton = () => (
    <div className="flex justify-center items-center mt-5 gap-2 bg-gray-100 p-3 rounded-lg animate-pulse">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-10 w-10 bg-gray-300 rounded-lg" />
      ))}
    </div>
  );
  

  return (
    <div className="lg:max-w-7xl sm:max-w-6x1 mx-auto py-6 px-2 flex gap-6">
      {/* Sidebar */}
      <div className="hidden lg:block w-1/4 h-fit p-4 bg-white rounded-[1vw] shadow-[0_2px_10px_rgba(0,0,0,0.25)] space-y-2">
        <h2 className="text-lg font-bold mb-4">Filter by Categories</h2>
        {(loading || error) ? (
          <CategorySkeleton />
        ) : (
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
        )}
      </div>
  
      {/* Main Content */}
      <div className="w-1/1 lg:w-3/4 md:w-1/1 sm:w-1/1">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {(loading || error)
            ? [...Array(itemsPerPage)].map((_, i) => <ProductSkeleton key={i} />)
            : paginatedProducts.map((product) => (
                <Link to={`/product/${product.id}`} key={product.id}>
                  <div className="bg-white shadow-md rounded-lg p-4">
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
  
        {(loading || error) ? (
  <PaginationSkeleton />
) : (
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
        className={`p-2 h-10 w-10 text-center justific-center relative rounded-lg ${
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
      onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
      disabled={currentPage === totalPages}
    >
      &#x276F;
    </button>
  </div>
)}
      </div>
    </div>
  );  
};

export default Product;