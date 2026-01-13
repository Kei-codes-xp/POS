import React from "react";
import { useState } from "react";

function SearchBox() {
    const [query, setQuery] = useState("");

    return (
        <div className="mb-20">
            <input
                type="text"
                className="w-full p-3 border border-gray-100 rounded-md bg-[oklch(92.9%_0.013_255.508)] outline-none focus:outline-none"
                placeholder="Search Item Here"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </div>
    );
}

export default SearchBox;
