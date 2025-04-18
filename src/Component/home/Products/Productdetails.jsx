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
  const { isLoggedIn } = useAuth();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetch(`${backendUrl}/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setSelectedImage(data.imageUrls?.[0] || "");
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product data:", err);
        setError(true);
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

  const Skeleton = () => (
    <div className="animate-pulse flex flex-col md:flex-row gap-6 max-w-7xl mx-auto p-6">
      <div className="flex flex-col gap-2">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="w-16 h-16 bg-gray-300 rounded-lg" />
        ))}
      </div>
      <div className="flex-1 bg-gray-300 h-80 rounded-lg" />
      <div className="flex-1 space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`h-${i === 0 ? 6 : 5} bg-gray-300 ${i === 0 ? "w-3/4" : i === 4 ? "w-32" : i === 3 ? "w-1/2" : "w-full"} rounded`} />
        ))}
        <div className="h-12 bg-gray-300 w-full rounded" />
      </div>
    </div>
  );

  const TableSkeleton = () => (
    <div className="animate-pulse overflow-x-auto p-4 max-w-7xl mx-auto my-10 bg-white rounded-[1vw] shadow">
      <table className="min-w-full border border-gray-300 bg-white">
        <thead>
          <tr>
            <th className="p-3 bg-gray-200 text-left">
              <div className="h-6 bg-gray-300 w-1/4 rounded" />
            </th>
            <th className="p-3 bg-gray-200 text-left">
              <div className="h-6 bg-gray-300 w-1/2 rounded" />
            </th>
          </tr>
        </thead>
        <tbody>
          {[...Array(8)].map((_, index) => (
            <tr key={index} className="border-b border-gray-300">
              <td className="p-3">
                <div className="h-5 bg-gray-300 w-3/4 rounded" />
              </td>
              <td className="p-3">
                <div className="h-5 bg-gray-300 w-1/2 rounded" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  if (loading || error) {
    return (
      <div className="text-center mt-10">
        {error && (
          <p className="mt-4 text-red-600">
            Failed to load product data. Please try again later.
          </p>
        )}
        <Skeleton />
        <TableSkeleton />
      </div>
    );
  }

  if (!product) return null;

  return (
    <>
      <div className="flex flex-col md:flex-row p-6 max-w-7xl mx-auto gap-6 mb-10">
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
          <h2 className="text-2xl mt-2">{product.productName}</h2>
          <p className="text-gray-600 mt-2 text-3xl font-bold">
            {product.shortDescription}
          </p>
          <div className="flex items-center mt-2">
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
            <span className="font-bold text-gray-500 px-2">|</span>
            <span
              className={`items-center text-lg font-semibold mt-1 ${
                product.rating?.count > 0 ? "text-green-500" : "text-red-500"
              }`}
            >
              {product.rating?.count > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <span className="text-3xl font-bold text-black">₹{product.price}</span>
            <p className="text-gray-400 line-through text-lg">
              ₹{(product.price * 2).toFixed(2)}
            </p>
          </div>

          {product.keySpecs && (
            <ul className="text-gray-600 mt-2 text-xl list-disc pl-6 space-y-1">
              {product.keySpecs.split("\n").map((spec, index) => (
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
        </div>
      </div>

      {/* Specification Table */}
      <div className="max-w-7xl mx-auto my-10 bg-white rounded-[1vw] shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
        <h2 className="text-3xl font-bold pt-6 text-center">Specification</h2>
        <div className="overflow-x-auto p-4">
          <table className="min-w-full border border-gray-300 bg-white">
            <tbody>
              {[
                ["Model", product.model],
                ["Category", product.category],
                ["Brand", product.brand],
                ["Price", product.price],
                ["Quantity", product.stockQuantity],
                ["Channels", product.channels],
                ["Camera Type", product.cameraType],
                ["Megapixel", product.megapixel],
                ["Audio", product.audio],
                ["Smps Channels", product.smpsChannels],
                ["Poe Channels", product.poeChannels],
                ["Storage Type", product.storageType],
                ["Storage Capacity", product.storageCapacity],
                ["Rating", product.rating?.rate],
                ["Unit", product.dimensions?.weight?.unit],
                ["Connectivity", product.connectivity?.video_outputs],
                ["Options", product.technical_specifications?.lens?.options],
              ].map(([label, value], index) => (
                <tr key={index} className="border-b border-gray-300">
                  <th className="p-3 bg-gray-200 text-left">{label}</th>
                  <td className="p-3 font-semibold text-gray-700">{value || "N/A"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Productdetails;
