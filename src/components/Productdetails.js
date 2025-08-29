import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <div className="text-center p-10">Loading wait...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-2xl w-full">
        <img src={product.image} alt={product.title} className="w-full h-72 object-contain mb-6" />
        <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
        <p className="text-brown-500 font-medium">{product.category}</p>
        <p className="text-gray-600 mt-4">{product.description}</p>
        <div className="mt-4 text-2xl font-bold">${product.price}</div>
        <Link
          to="/"
          className="mt-6 inline-block bg-pink-300 text-white px-5 py-2 rounded-lg hover:bg-gray-800"
        >
          ← Back to Catalog
        </Link>
      </div>
    </div>
  );
}
