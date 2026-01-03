import React, { useState, useEffect } from "react";
import { database } from "../firebase"; // Adjust import path if needed
import { ref, set, onValue, remove } from "firebase/database";
import CloudinaryUploadWidget from "./CloudinaryUploadWidget"; // Adjust import path if needed

const AdminPage = () => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const productsRef = ref(database, "products");
    onValue(productsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setProducts(Object.entries(data).map(([id, value]) => ({ id, ...value })));
      } else {
        setProducts([]);
      }
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !image) {
      alert("Please fill all fields and upload an image.");
      return;
    }
    const productId = Date.now().toString();
    set(ref(database, `products/${productId}`), { title, price, image })
      .then(() => {
        alert("Product added successfully!");
        setTitle("");
        setPrice("");
        setImage("");
      })
      .catch((error) => console.error("Error adding product:", error));
  };

  const deleteProduct = (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      remove(ref(database, `products/${productId}`))
        .then(() => alert("Product deleted successfully!"))
        .catch((error) => console.error("Error deleting product:", error));
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">Admin Page</h1>
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold mb-4">Add Product</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            className="w-full px-4 py-2 border rounded-lg mb-4"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Price"
            className="w-full px-4 py-2 border rounded-lg mb-4"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <CloudinaryUploadWidget setImage={setImage} />
          <button type="submit" className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
            Add Product
          </button>
        </form>
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Product List</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map(({ id, title, price, image }) => (
            <div key={id} className="bg-white p-4 rounded-lg shadow-lg">
              <img src={image} alt={title} className="w-full h-60 object-cover rounded-md mb-3" />
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="text-gray-600">${price}</p>
              <button
                onClick={() => deleteProduct(id)}
                className="mt-3 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
