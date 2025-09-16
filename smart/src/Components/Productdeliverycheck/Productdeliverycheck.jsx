import React, { useState } from "react";

const supermarkets = {
  "Supermart A": ["1", "2", "5", "10", "15"],
  "Supermart B": ["3", "4", "7", "12", "18"],
  "Supermart C": ["6", "8", "11", "14", "20"],
  "Supermart D": ["9", "13", "17", "21", "25"],
  "Supermart E": ["16", "19", "22", "23", "28"]
};

const foodList = [
  { _id: "1", name: "Drumstick" },
  { _id: "2", name: "Cabbage" },
  { _id: "5", name: "Apple" },
  { _id: "10", name: "Butter" },
  { _id: "15", name: "Curd" },
  { _id: "28", name: "Muruku" },
];

const ProductDeliveryCheck = () => {
  const [selectedSupermarket, setSelectedSupermarket] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [message, setMessage] = useState("");

  const checkProductAvailability = () => {
    if (!selectedSupermarket || !selectedProduct) {
      setMessage("⚠️ Please select both a supermarket and a product.");
      return;
    }

    if (supermarkets[selectedSupermarket]?.includes(selectedProduct)) {
      setMessage(`✅ Delivery Success: ${selectedProduct} is available at ${selectedSupermarket}.`);
    } else {
      setMessage(`❌ Delivery Failed: Product ID ${selectedProduct} is NOT available at ${selectedSupermarket}.`);
    }
  };

  return (
    <div className="flex flex-col items-center p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Supermarket Product Availability</h2>

      <div className="mb-4">
        <label className="block font-semibold">Select Supermarket:</label>
        <select
          className="p-2 border rounded-md"
          value={selectedSupermarket}
          onChange={(e) => setSelectedSupermarket(e.target.value)}
        >
          <option value="">-- Choose Supermarket --</option>
          {Object.keys(supermarkets).map((market) => (
            <option key={market} value={market}>
              {market}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label className="block font-semibold">Select Product:</label>
        <select
          className="p-2 border rounded-md"
          value={selectedProduct}
          onChange={(e) => setSelectedProduct(e.target.value)}
        >
          <option value="">-- Choose Product --</option>
          {foodList.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      <button
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        onClick={checkProductAvailability}
      >
        Check Delivery
      </button>

      {message && <p className="mt-4 text-lg font-semibold">{message}</p>}
    </div>
  );
};

export default ProductDeliveryCheck;
