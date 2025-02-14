import {React , useEffect, useState } from 'react';
import { useParams} from "react-router-dom";
 
const Productdetails = () => {
  const {id} = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`) 
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setSelectedImage(data.image);
      });
  }, []);
 
  if (!product) return <div className="text-center p-10">Loading...</div>;
  return (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto p-8">
  <div className='flex gap-10'>
  <div className="grid gap-2 h-auto">
      {[product.image, product.image, product.image].map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Thumbnail ${index}`}
          className='w-24 h-20 cursor-pointer border-1 hover:border-gray-500 rounded-lg object-fill'
          onClick={() => setSelectedImage(img)}
        />
      ))}
    </div>
    <img src={selectedImage} alt={product.title} className="rounded-lg w-full h-[30vw] object-fill" />    
  </div>

  <div>
    <h1 className="text-3xl font-bold mt-2">{product.title}</h1>
    <div className="flex items-center mt-4 gap-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <span key={index} className={
              index < Math.round(product.rating?.rate || 0)
                ? "text-yellow-500 text-2xl"
                : "text-gray-300 text-2xl"
            }>★</span>
          ))}
          <span className="ml-2 text-gray-500">({product.rating?.count} reviews)</span> 
          <span className='font-bold text-gray-500'>|</span>
          <span className={`items-center justificy-center text-lg font-semibold mt-1 ${product.rating?.count > 0 ? "text-green-500" : "text-red-500"}`}>
          {product.rating?.count > 0 ? "In Stock" : "Out of Stock"}
        </span>
        </div>
        <div className="flex items-center mt-4">
          <span className="text-3xl font-bold">${product.price}</span>
          {/* <span className="ml-2 bg-orange-100 text-orange-500 px-2 py-1 rounded-lg text-sm">50%</span> */}
        </div>
        <p className="text-gray-400 line-through text-lg mt-1">${(product.price * 2).toFixed(2)}</p>
        <p className="text-gray-600 mt-2">{product.description}</p>
         <hr className='my-6 border-black border-1'/>
        
    
    <div className="flex items-center gap-4 mt-6">
      <div className="flex items-center border rounded-lg">
        <button
          className="px-3 py-2 text-lg font-bold"
          onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
        >-</button>
        <span className="px-4">{quantity}</span>
        <button
          className="px-3 py-2 text-lg font-bold"
          onClick={() => setQuantity(quantity + 1)}
        >+</button>
      </div>
      <button className="bg-orange-500 text-white px-6 py-3 rounded-lg flex items-center gap-2">
        🛒 Add to cart
      </button>
    </div>
    <div className="mt-6 grid items-center gap-4 text-gray-700 border-2 border-black rounded-lg p-4">
          <div className="flex items-center gap-2">
            🚚 <span className='text-black font-semibold'>Free Delivery</span>
          </div>
          <hr className='border-black'/>
          <div className="flex items-center gap-2">
            🔄 <span className='text-black font-semibold'>Free Returns</span>
          </div>
        </div>
  </div>
</div>
    
  )
}

export default Productdetails