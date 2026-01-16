import React from "react";
import { FiSearch } from "react-icons/fi";

function SearchBox({ query, setQuery }) {
  return (
    <div className="mb-6">
      <div className="relative">
        <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg bg-white outline-none transition-all duration-200 focus:border-[oklch(29.3%_0.066_243.157)] focus:ring-2 focus:ring-[oklch(40.3%_0.066_243.157)] focus:ring-opacity-10 placeholder-gray-400 text-gray-700 font-medium"
          placeholder="Search items..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBox;
