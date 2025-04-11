import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../../Cart/cartcontext";
import { toast } from "react-toastify";
import { useAuth } from "../../Login/AuthContext";

const Productdetails = () => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    fetch(`${backendUrl}/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setSelectedImage(data.imageUrls[0]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product data:", err);
        setLoading(false);
      });
  }, [id, backendUrl]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success("Product added to cart");
    navigate("/cart");
  };
  const handleAddToCheckout = () => {
    if (!isLoggedIn) {
      navigate("/login");
    } else {
      addToCart(product, quantity);
      navigate("/checkout");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-orange-500"></div>
      </div>
    );
  }

  if (!product) return <div>Failed to load product data.</div>;

  return (
    <>
      <div className="flex flex-col md:flex-row p-6 max-w-7xl mx-auto gap-6">
        <div className="grid gap-2 h-60">
          {product.imageUrls.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="Thumbnail"
              className={`w-16 h-16 cursor-pointer rounded-lg border-2 ${
                selectedImage === img ? "border-gray-500" : "border-transparent"
              }`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
        <div className="flex-1">
          <img
            src={selectedImage}
            alt={product.productName}
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl  mt-2">{product.productName}</h2>
          <p className="text-gray-600 mt-2 text-3xl font-bold">
            {product.shortDescription}
          </p>
          <div className="flex items-center mt-4 gap-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                className={
                  index < Math.round(product.rating?.rate || 0)
                    ? "text-yellow-500 text-3xl"
                    : "text-gray-300 text-4xl"
                }
              >
                ★
              </span>
            ))}
            <span className="ml-2 text-gray-500">
              ({product.rating?.count} reviews)
            </span>
            <span className="font-bold text-gray-500">|</span>
            <span
              className={`items-center justificy-center text-lg font-semibold mt-1 ${
                product.rating?.count > 0 ? "text-green-500" : "text-red-500"
              }`}
            >
              {product.rating?.count > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>
          <div className="flex items-center gap-4 mt-4">
            <span className="text-3xl font-bold text-black">
              ₹{product.price}
            </span>
            <p className="text-gray-400 line-through text-lg">
              ₹{(product.price * 2).toFixed(2)}
            </p>
          </div>

          {product.keySpecs && (
  <ul className="text-gray-600 mt-2 text-xl list-disc pl-6 space-y-1">
    {product.keySpecs.split('\n').map((spec, index) => (
      <li key={index}>{spec.trim()}</li>
    ))}
  </ul>
)}


          <hr className="my-6 border-black border-1" />
          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center border rounded-lg">
              <button
                className="px-3 py-2 text-lg font-bold"
                onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
              >
                -
              </button>
              <span className="px-4">{quantity}</span>
              <button
                className="px-3 py-2 text-lg font-bold"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
            <button
              className="bg-orange-500 text-white px-6 py-3 rounded-lg flex items-center gap-2"
              onClick={handleAddToCart}
            >
              🛒 Add to cart
            </button>
            <button
              className="bg-orange-500 text-white px-6 py-3 rounded-lg flex items-center gap-2"
              onClick={handleAddToCheckout}
            >
              🛒 Buy now
            </button>
          </div>
          {/* <div className="mt-6 grid items-center gap-4 text-gray-700 border-2 border-black rounded-lg p-4">
            <div className="flex items-center gap-2">
              🚚 <span className="text-black font-semibold">Free Delivery</span>
            </div>
            <hr className="border-black" />
            <div className="flex items-center gap-2">
              🔄 <span className="text-black font-semibold">Free Returns</span>
            </div>
          </div> */}
        </div>
      </div>
      {/* Specification table remains unchanged */}
    </>
  );
};

export default Productdetails;
