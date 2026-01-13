import React from "react";

const Cart = ({items}) => {
    
    return (
        <div>
            <h3 className="font-bold mb-4">Bill</h3>
            <div className="">
               {items.length === 0 && <p>Cart is empty</p>}
               {items.map((item) => (

                <div key={item.id} className="flex items-center gap-4 mb-2">
                <div className="h-40 w-40 flex-shrink-0">
                    <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain"
                    />
                </div>

                <div className="flex flex-col justify-center">
                    <span className="font-semibold">{item.name} x {item.qty}</span>
                    <span className="text-gray-700">₱{item.price * item.qty}</span>
                </div>
                </div>
               ))}
               {items.length > 0 && (
                   <div className="mt-4 font-bold">
                       Total: ₱{items.reduce((a, b) => a + b.price * b.qty, 0)}
                       
                   </div>
               )}
            </div>
        </div>
    );
};

export default Cart;
