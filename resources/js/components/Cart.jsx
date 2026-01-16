import React from "react";
import { FiShoppingCart, FiMinus, FiPlus, } from "react-icons/fi";
import IconButton from "./IconButton";
import Button from "./Button";
const Cart = ({items, onRemove, onAdd, setPaymentOpen}) => {
    
    return (
        <div className="h-full">
            <h3 className="font-bold text-3xl text-gray-700 mb-4">Bills</h3>
            <div className="h-3/4  overflow-x-hidden no-scrollbar px-1">
                    <div className="flex flex-col items-center justify-center py-10 text-gray-400">
                    
                    {items.length === 0 && <FiShoppingCart size={60} /> }
                    {items.length === 0 && <p className="mt-3 text-sm">Cart is empty</p> }
                    </div>
               
               {items.map((item) => (
 
                <div key={item.id} className="flex items-center gap-4 mb-4 bg-gradient-to-b from-[oklch(97.9%_0.013_255.508)] to-white shadow-sm px-2">
                <div className="h-30 w-30 flex-shrink-0 py-1">
                    <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain"
                    />
                </div>

                <div className="flex items-center justify-between w-full">
                <div className="flex flex-col">
                    <span className="text-gray-700 tracking-tighter font-semibold font-roboto text-xl">
                    {item.name}
                    </span>
                    <span className="text-gray-700 font-bold text-lg">
                    ₱{item.price * item.qty}
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <IconButton
                    type="icon"
                    icon={<FiPlus />}
                    onClick={() => onAdd(item)}
                    className="bg-sky-300"
                    />
                    <span className="font-medium text-2xl text-gray-700">{String(item.qty).padStart(2, "0")}</span>

                    <IconButton
                    type="icon"
                    icon={<FiMinus />}
                    onClick={() => onRemove(item)}
                    className="bg-sky-300"

                    />
                </div>
                </div>


                </div>
               ))}
            </div>
            <div className="h-1/11 border-x-0 border-b-0 border-t-3 border-gray-600 border-dashed border-1">                
            {items.length > 0 && (
                <div className="mt-4 font-bold flex justify-between w-full"> 
                    <p className="text-[oklch(26.3%_0.066_243.157)]">Total:</p>
                    <p className="text-green-500 text-xl">₱{items.reduce((a, b) => a + b.price * b.qty, 0)}</p>
                </div>
            )}
            </div>
            <Button 
            label="Place Order"
            variant="primary"
            disabled={items.length === 0}
            onClick={()=>setPaymentOpen(true)}
            className=" w-full font-bold text-xl"/>
        </div>
    );
};

export default Cart;
