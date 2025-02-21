import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


const Productdetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`https://lookoutline-backend.onrender.com/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setSelectedImage(data.images[0]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching product data:", err);
        setLoading(false);
      });
  }, []);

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
          {product.images.map((img, index) => (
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
            alt={product.name}
            className="w-full rounded-lg shadow-lg"
          />
        </div>
        <div className="flex-1">
          <h2 className="text-3xl font-bold mt-2">{product.name}</h2>
          <div className="flex items-center mt-4 gap-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                className={
                  index < Math.round(product.rating?.rate || 0)
                    ? "text-yellow-500 text-2xl"
                    : "text-gray-300 text-2xl"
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
          <div className="flex items-center mt-4">
            <span className="text-3xl font-bold">
              ₹{product.price.cost_price}
            </span>
            {/* <span className="ml-2 bg-orange-100 text-orange-500 px-2 py-1 rounded-lg text-sm">50%</span> */}
          </div>
          <p className="text-gray-400 line-through text-lg mt-1">
            ₹{(product.price.cost_price * 2).toFixed(2)}
          </p>
          <p className="text-gray-600 mt-2">{product.description}</p>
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
            <button className="bg-orange-500 text-white px-6 py-3 rounded-lg flex items-center gap-2">
              🛒 Add to cart
            </button>
          </div>
          <div className="mt-6 grid items-center gap-4 text-gray-700 border-2 border-black rounded-lg p-4">
            <div className="flex items-center gap-2">
              🚚 <span className="text-black font-semibold">Free Delivery</span>
            </div>
            <hr className="border-black" />
            <div className="flex items-center gap-2">
              🔄 <span className="text-black font-semibold">Free Returns</span>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto my-10 bg-white rounded-[1vw] shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
        <h2 className="text-3xl font-bold pt-6 text-center">Specification</h2>
        <div className="overflow-x-auto p-4">
        <table className="min-w-full border border-gray-300 bg-white">
          
          <tbody>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Model</th>
                <td className="p-3 font-semibold text-gray-700">{product.model}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Category</th>
                <td className="p-3 font-semibold text-gray-700">{product.category}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Brand</th>
                <td className="p-3 font-semibold text-gray-700">{product.brand}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Cost price</th>
                <td className="p-3 font-semibold text-gray-700">{product.price.cost_price}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Selling Price</th>
                <td className="p-3 font-semibold text-gray-700">{product.price.selling_price}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Quantity</th>
                <td className="p-3 font-semibold text-gray-700">{product.stock.quantity}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Status</th>
                <td className="p-3 font-semibold text-gray-700">{product.stock.status}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Phone</th>
                <td className="p-3 font-semibold text-gray-700">{product.supplier.contact.phone}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Email</th>
                <td className="p-3 font-semibold text-gray-700">{product.supplier.contact.email}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Address</th>
                <td className="p-3 font-semibold text-gray-700">{product.supplier.contact.address}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Address</th>
                <td className="p-3 font-semibold text-gray-700">{product.supplier.contact.address}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Weight</th>
                <td className="p-3 font-semibold text-gray-700">{product.dimensions.weight.value}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Unit</th>
                <td className="p-3 font-semibold text-gray-700">{product.dimensions.weight.unit}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">color</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.min_illumination.color}</td>
              </tr>
              
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Type</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.lens.type}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">options</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.lens.options}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Distance</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.infrared.distance}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">Resolution</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.resolution}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">video compression</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.video_compression}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">shutter time</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.shutter_time}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">day night</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.day_night}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">wdr</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.wdr}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">dnr</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.dnr}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">backlight compensation</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.backlight_compensation}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">highlight compensation</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.highlight_compensation}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">image stabilization</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.image_stabilization}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">regional focus</th>
                <td className="p-3 font-semibold text-gray-700">{product.technical_specifications.regional_focus}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">connectivity</th>
                <td className="p-3 font-semibold text-gray-700">{product.connectivity.video_outputs}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">power supply</th>
                <td className="p-3 font-semibold text-gray-700">{product.connectivity.power_supply}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">waterproof</th>
                <td className="p-3 font-semibold text-gray-700">{product.connectivity.waterproof}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">temperature</th>
                <td className="p-3 font-semibold text-gray-700">{product.general.operating_conditions.temperature}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">humidity</th>
                <td className="p-3 font-semibold text-gray-700">{product.general.operating_conditions.humidity}</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th className="p-3 border-b border-gray-300 bg-gray-200">waterproof</th>
                <td className="p-3 font-semibold text-gray-700">{product.connectivity.waterproof}</td>
              </tr>
          </tbody>
        </table>
    </div>
        
      </div>
    </>
  );
};

export default Productdetails;
