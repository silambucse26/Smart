import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});
  const url = "http://localhost:4000"; // ✅ removed accidental leading space
  const [token, setToken] = useState("");
  const [food_list, setFoodList] = useState([]);

  // ✅ Add item only if it exists in food_list
  const addToCart = (itemid) => {
    const itemExists = food_list.find((product) => product._id === itemid);
    if (!itemExists) return; // ignore ghost items

    setCartItems((prev) => ({
      ...prev,
      [itemid]: (prev[itemid] || 0) + 1,
    }));
  };

  // ✅ Remove item safely
  const removeFromCart = (itemid) => {
    if (!cartItems[itemid]) return;
    setCartItems((prev) => ({
      ...prev,
      [itemid]: prev[itemid] - 1,
    }));
  };

  // ✅ Safe total calculation
  const getTotalCartAmount = () => {
    let totalAmount = 0;

    if (!food_list || food_list.length === 0) return 0;

    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = food_list.find((product) => product._id === item);
        if (itemInfo) {
          totalAmount += itemInfo.price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  const fetchFoodList = async () => {
    try {
      const response = await axios.get(url + "/api/food/list");
      setFoodList(response.data.data);
    } catch (err) {
      console.error("Error fetching food list:", err);
    }
  };

  useEffect(() => {
    async function loadData() {
      await fetchFoodList();

      const savedCart = JSON.parse(localStorage.getItem("cart"));
      if (savedCart) {
        setCartItems(savedCart);
      }

      const savedToken = localStorage.getItem("token");
      if (savedToken) {
        setToken(savedToken);
        // ⚠️ You mentioned loadCartData(savedToken) but it's not defined in this code
        // await loadCartData(savedToken);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    if (Object.keys(cartItems).length > 0) {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  const contextvalue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
  };

  return (
    <StoreContext.Provider value={contextvalue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
