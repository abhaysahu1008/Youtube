import React from "react";
import Buttons from "./Buttons";

const ButtonsList = () => {
  const list = [
    "All",
    "Music",
    "Mixes",
    "Gaming",
    "Podcasts",
    "Psychology",
    "Live",
    "Drama",
    "K-pop",
    "Bollywood",
    "Tollywood",
    "Hollywood",
    "Cinema",
    "Romance",
    "Finance",
    "Trading",
    "Relationship",
    "Devotional",
  ];

  return (
    <div>
      <div className="flex gap-3 overflow-x-auto px-4 py-2 no-scrollbar">
        {list.map((button) => (
          <Buttons key={button} name={button} />
        ))}
      </div>
    </div>
  );
};

export default ButtonsList;
