import React, { useState } from "react";

const InventoryManagement = () => {
  const [items, setItems] = useState([
    { id: 1, name: "Burger", stock: 10 },
    { id: 2, name: "Pizza", stock: 5 },
  ]);
  const [newItem, setNewItem] = useState({ name: "", stock: "" });

  const addItem = () => {
    if (!newItem.name || !newItem.stock) return;
    setItems([...items, { id: Date.now(), name: newItem.name, stock: Number(newItem.stock) }]);
    setNewItem({ name: "", stock: "" });
  };

  const updateStock = (id, newStock) => {
    setItems(items.map(item => (item.id === id ? { ...item, stock: newStock } : item)));
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Inventory Management</h2>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Item Name"
          value={newItem.name}
          onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
          className="border p-2 mr-2"
        />
        <input
          type="number"
          placeholder="Stock"
          value={newItem.stock}
          onChange={(e) => setNewItem({ ...newItem, stock: e.target.value })}
          className="border p-2 mr-2"
        />
        <button onClick={addItem} className="bg-blue-600 text-white px-4 py-2 rounded">Add</button>
      </div>
      <ul>
        {items.map(item => (
          <li key={item.id} className="flex justify-between p-2 bg-white shadow mb-2 rounded">
            <span>{item.name} - {item.stock} left</span>
            <div>
              <button onClick={() => updateStock(item.id, item.stock + 1)} className="bg-green-600 text-white px-2 py-1 rounded mr-2">+</button>
              <button onClick={() => updateStock(item.id, Math.max(0, item.stock - 1))} className="bg-yellow-600 text-white px-2 py-1 rounded mr-2">-</button>
              <button onClick={() => deleteItem(item.id)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InventoryManagement;
