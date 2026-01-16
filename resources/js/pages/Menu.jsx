import React, { useState } from "react";
import SearchBox from "../components/SearchBox";
import MenuGrid from "../components/MenuGrid";
import Cart from "../components/Cart";
import CategoryFilter from "../components/CategoryFilter";
import Button from "../components/Button";
import Modal from "../components/Modal";


const Menu = () => {
    const [cartItems, setCartItems] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [query, setQuery] = useState("");
    const [cash, setCash] = useState(0);
    const [isPaymentOpen, setPaymentOpen] = useState(false);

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
        <div className="w-full flex gap-10 h-full">
          <div className="h-full w-5/7 rounded-lg bg-white shadow-md overflow-hidden border border-gray-200 flex flex-col">
            <div className="sticky top-0 z-10 bg-white p-6 border-b border-gray-200">
              <SearchBox query={query} setQuery={setQuery} />
              <CategoryFilter 
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              />
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              <MenuGrid 
              onAdd={addToCart} 
              selectedCategory={selectedCategory}
              query={query} 
              />
            </div>
          </div>
          <Modal
            isOpen={isPaymentOpen}
            onClose={() => setPaymentOpen(false)}
            title="Payment"
            footer={
                <>
                <Button 
                label="Confirm" 
                variant="primary"
                disabled={cash< total}
                onClick={() => {checkout(cash); setPaymentOpen(false)}}
                />
                <Button 
                label="Cancel" 
                variant="secondary"
                onClick={() => setPaymentOpen(false)}
                />
                </>
            }
            >
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
                <p className="text-sm text-gray-600 font-medium mb-1">Order Total</p>
                <p className="text-3xl font-bold text-blue-600">₱{total.toFixed(2)}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cash Received
                </label>
                <input
                    type="number"
                    value={cash}
                    onChange={(e) => setCash(Number(e.target.value))}
                    placeholder="Enter amount"
                    className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 transition"
                />
              </div>

              <div className={`rounded-lg p-4 border-2 ${cash >= total ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
                <p className={`text-sm font-medium mb-1 ${cash >= total ? 'text-green-700' : 'text-gray-600'}`}>
                  Change
                </p>
                <p className={`text-2xl font-bold ${cash >= total ? 'text-green-600' : 'text-gray-400'}`}>
                  ₱{Math.max(0, cash - total).toFixed(2)}
                </p>
              </div>

              {cash < total && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-sm text-yellow-800">
                    ⚠️ Insufficient payment: Need ₱{(total - cash).toFixed(2)} more
                  </p>
                </div>
              )}
            </div>
        </Modal>

            <div className="h-full w-2/8 p-0">
              <Cart 
              items={cartItems} 
              onAdd={addToCart}
              onRemove={deductQty} 
              setPaymentOpen={setPaymentOpen}
              />
            </div>

        </div>
    );
};

export default Menu;
