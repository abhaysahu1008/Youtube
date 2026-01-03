import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { Link, useNavigate } from "react-router-dom";
import { Search_Suggestion_Api } from "../utils/constants";
import { cacheResults } from "../utils/searchSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchedCache = useSelector((store) => store.search.cache);

  useEffect(() => {
    const query = searchQuery.trim();

    if (!query) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(() => {
      if (searchedCache[query]) {
        setSuggestions(searchedCache[query]);
      } else {
        fetchSuggestions(query);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, searchedCache]);

  const fetchSuggestions = async (query) => {
    const res = await fetch(Search_Suggestion_Api + query);
    const data = await res.json();
    setSuggestions(data[1] || []);
    dispatch(cacheResults({ [query]: data[1] }));
  };

  return (
    <header className="flex items-center justify-between h-14 px-4 shadow-md sticky top-0 bg-white z-50">
      {/* LEFT */}
      <div className="flex items-center gap-4">
        <img
          className="w-6 cursor-pointer"
          src="https://cdn-icons-png.flaticon.com/512/1828/1828859.png"
          alt="Toggle menu"
          onClick={() => dispatch(toggleMenu())}
        />

        <Link to="/">
          <img
            className="w-24 hidden sm:block"
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
            alt="YouTube logo"
          />
        </Link>
      </div>

      {/* CENTER */}
      <div className="hidden md:flex flex-col relative w-[40%]">
        <div className="flex">
          <input
            type="text"
            className="w-full px-4 py-1 border border-gray-300 rounded-l-full focus:outline-none"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setShowSuggestions(false)}
          />
          <button className="px-4 py-1 border border-gray-300 rounded-r-full bg-gray-100">
            🔍
          </button>
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <ul className="absolute top-full left-0 w-full bg-white shadow-lg rounded-lg mt-1 z-50">
            {suggestions.map((item) => (
              <li
                key={item}
                onMouseDown={() => {
                  setSearchQuery(item);
                  setShowSuggestions(false);
                  navigate("/search/" + encodeURIComponent(item));
                }}
              >
                🔍 {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* RIGHT */}
      <img
        className="w-8 h-8 rounded-full cursor-pointer"
        src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
        alt="User profile"
      />
    </header>
  );
};

export default Header;
