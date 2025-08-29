import './App.css';
import Header from './components/Header';
// import Hero from './components/Hero';
// import About from './components/About';
// function App() {
//   return (
//     <div className="App">
//       <Header />
//       {/* <Hero />
//       <About /> */}
//     </div>
//   );
// }

// export default App;
// src/App.jsx
import { useEffect, useState } from "react";
import ProductDetails from "./components/Productdetails";


export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center p-10 text-lg">Products loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-violet-900">Product Catalog</h1>
        <p className="text-black-900">Discover your products</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-gray rounded-2xl shadow-md hover:shadow-xl transition p-5"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-48 object-contain mb-4"
            />
            <h2 className="text-lg font-semibold text-blue-900">{product.title}</h2>
            <p className="text-black-500 text-sm font-medium">{product.category}</p>
            <p className="text-white-600 text-sm mt-2">{product.description.slice(0, 70)}...</p>
            <div className="flex items-center gap-2 mt-3">
              <span className="text-xl font-bold">${product.price}</span>
              <span className="bg-green-100 text-blue-900 text-xs px-2 py-1 rounded-md">
                Available Products
              </span>
            </div>
            <button className="mt-4 w-full bg-green-700 text-white py-2 rounded-xl hover:bg-blue-700 transition">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
