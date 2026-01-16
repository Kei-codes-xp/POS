import React, { useState } from "react";
import SearchBox from "../components/SearchBox";
import MenuGrid from "../components/MenuGrid";
import Cart from "../components/Cart";
import CategoryFilter from "../components/CategoryFilter";
import Button from "../components/Button";


const Menu = () => {
    const [cartItems, setCartItems] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [query, setQuery] = useState("");
    const [cash, setCash] = useState(0);

    const addToCart = (item) => {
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

    const deductQty = (item) => {
        const exist = cartItems.find((ci) => ci.id ===item.id);
        if(!exist) return

        if(exist.qty===1){
            setCartItems(cartItems.filter(ci => ci.id !== item.id));
        }else{
            setCartItems(cartItems.map(ci =>
                ci.id === item.id ? {...ci, qty: ci.qty - 1} : ci
            ))
        }
        
    }

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.qty, 0
    );


    const checkout = () => {
        console.log("clicked")
        if(cartItems.length === 0) return;

        const orderPayload = {
            total,
            items: cartItems.map(item => ({
                product_id: item.id,
                qty: item.qty,
                price: item.price,
            })),
        }

    fetch("http://127.0.0.1:8001/api/orders", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(orderPayload),
        })
        .then(async res => {
            if(!res.ok){
                const error = await res.text();
                throw new Error(error);
            }
            return res.json();
        })
        .then(data => {
            console.log("ORDER RESPONSE:", data);
            setCartItems([]);
            setCash(0);
            alert("Order completed!");
        })
        .catch(err => {
        console.error("CHECKOUT ERROR:", err.message);
        alert("Checkout failed. Check console.");
        });
    };
    const change = Math.max(0, cash - total);






    return (
        <div className="w-full flex gap-10">
          <div className="h-4/5 w-5/7  rounded-md border-2 border-gray-300 shadow-md p-6 overflow-auto">
            <SearchBox query={query} setQuery={setQuery} />
            <CategoryFilter 
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            />
            <MenuGrid 
            onAdd={addToCart} 
            selectedCategory={selectedCategory}
            query={query} 
            />
          </div>

            <div className="h-4/5 w-2/8  p-6 overflow-auto">
              <Cart 
              items={cartItems} 
              onAdd={addToCart}
              onRemove={deductQty} 
              onClick={checkout}
              />
            <input type="number" placeholder="Cash" value={cash} onChange={e=>setCash(Number(e.target.value))} className="border px-2 py-1 rounded w-full"/>
            <Button
                label="Pay"
                variant="primary"
                disabled={cash < total}
                onClick={checkout}
            />
            </div>

        </div>
    );
};

export default Menu;
