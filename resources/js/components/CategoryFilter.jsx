import React from "react";
import { FaHamburger, FaIceCream, FaPizzaSlice, FaUtensils, FaCoffee } from "react-icons/fa";

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  const categories = [
    { id: "all", label: "All", icon: FaUtensils },
    { id: "burger", label: "Burger", icon: FaHamburger },
    { id: "pizza", label: "Pizza", icon: FaPizzaSlice },
    { id: "dessert", label: "Dessert", icon: FaIceCream },
    { id: "drinks", label: "Drinks", icon: FaCoffee },
  ];

  return (
    <div className="flex w-full items-center justify-center gap-6 mb-8">
      {categories.map((category) => {
        const isActive = selectedCategory === category.id;
        const Icon = category.icon;

        return (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex flex-col items-center justify-center gap-2 px-6 py-4 rounded-lg font-medium transition-all duration-200 whitespace-nowrap border-2 ${
              isActive
                ? "border-[oklch(29.3%_0.066_243.157)] text-[oklch(29.3%_0.066_243.157)] bg-white shadow-md scale-105"
                : "border-gray-300 text-gray-500 bg-white hover:border-gray-400"
            }`}
          >
            <Icon size={28} />
            <span className="text-sm font-semibold">{category.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
