import React from "react";
import IconButton from "./IconButton";
import {  FaHamburger, FaIceCream, FaPizzaSlice, FaUtensils, FaCoffee  } from "react-icons/fa";


const CategoryFilter = ({onFilter, selectedCategory, setSelectedCategory}) => {
    return (
        <div className="flex w-full items-center justify-center gap-20 mb-10">
            <span
                onClick={() => setSelectedCategory("all")}
                className={`flex cursor-pointer items-center justify-center flex-col border-2 px-4 rounded-md
                    ${
                    selectedCategory === "all"
                        ? "border-sky-500"
                        : "border-transparent"
                    }
                `}
            >
                <IconButton
                    icon={<FaUtensils size={32} className={selectedCategory === "all" ? "text-sky-500" : "text-gray-300"} />}
                    className="bg-transparent hover:bg-transparent"
                />
                <p className={`font-roboto text-xl font-semibold ${selectedCategory === "all" ? "text-sky-500" : "text-gray-300"}`}>
                    All
                </p>
            </span>


            <span className={`flex items-center justify-center flex-col cursor-pointer border-2 px-4 rounded-md
            ${
                selectedCategory === "burger" ? "border-sky-500" : "border-transparent"
            }`}>                
            <IconButton
                icon={<FaHamburger size={32} className={selectedCategory === "burger" ? "text-sky-500" : "text-gray-300"} />}
                onClick={() => setSelectedCategory("burger")}
                className="bg-transparent hover:bg-transparent"
            />
                <p className={`font-roboto text-xl font-semibold ${selectedCategory === "burger" ? "text-sky-500" : "text-gray-300"}`}>Burger</p>
            </span>
            <span
                onClick={() => setSelectedCategory("pizza")}
                className={`flex cursor-pointer items-center justify-center flex-col border-2 px-4 rounded-md
                    ${
                    selectedCategory === "pizza"
                        ? "border-sky-500"
                        : "border-transparent"
                    }
                `}
            >              
            <IconButton
                icon={<FaPizzaSlice size={32} className="text-gray-300 " />}
                onClick={() => setSelectedCategory("pizza")}
                className="bg-transparent hover:bg-transparent"
            />
                <p className={`font-roboto text-xl font-semibold ${selectedCategory === "pizza" ? "text-sky-500" : "text-gray-300"}`}>Pizza</p>
            </span>
                        <span
                onClick={() => setSelectedCategory("dessert")}
                className={`flex cursor-pointer items-center justify-center flex-col border-2 px-4 rounded-md
                    ${
                    selectedCategory === "dessert"
                        ? "border-sky-500"
                        : "border-transparent"
                    }
                `}
            >                
            <IconButton
                icon={<FaIceCream size={32} className="text-gray-300 " />}
                onClick={() => setSelectedCategory("dessert")}
                className="bg-transparent hover:bg-transparent"
            />
                <p className={`font-roboto text-xl font-semibold ${selectedCategory === "dessert" ? "text-sky-500" : "text-gray-300"}`}>Desert</p>
            </span>
            <span
                onClick={() => setSelectedCategory("drinks")}
                className={`flex cursor-pointer items-center justify-center flex-col border-2 px-4 rounded-md
                    ${
                    selectedCategory === "drinks"
                        ? "border-sky-500"
                        : "border-transparent"
                    }
                `}
            >                
            <IconButton
                icon={<FaCoffee size={32} className="text-gray-300 " />}
                onClick={() => setSelectedCategory("drinks")}
                className="bg-transparent hover:bg-transparent"
            />
                <p className={`font-roboto text-xl font-semibold ${selectedCategory === "drinks" ? "text-sky-500" : "text-gray-300"}`}>Drinks</p>
            </span>
            
        </div>
    );
};

export default CategoryFilter;
