import React, { useState } from "react";
import SearchBox from "../components/SearchBox";
import MenuGrid from "../components/MenuGrid";
import Cart from "../components/Cart";


const Menu = () => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (item) => {
        console.log(item.image)
        const exist = cartItems.find((ci) => ci.id === item.id);
        if (exist) {
            setCartItems(
                cartItems.map((ci) =>
                    ci.id === item.id ? { ...ci, qty: ci.qty + 1 } : ci
                )
            );
        } else {
            setCartItems([...cartItems, { ...item, qty: 1 }]);
        }
    };
    return (
        <div className="w-full flex gap-10">
          <div className="h-4/5 w-3/4 mt-20 rounded-md border-2 border-gray-300 shadow-md p-6 overflow-auto">
            <SearchBox />
            <MenuGrid onAdd={addToCart} />
          </div>

            <div className="h-4/5 w-1/5 mt-20 rounded-md border-2 border-gray-300 shadow-md p-6 overflow-auto">
              <Cart items={cartItems} />
            </div>
        </div>
    );
};

export default Menu;
