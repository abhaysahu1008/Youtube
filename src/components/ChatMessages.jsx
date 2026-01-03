import React from "react";

const ChatMessages = ({ name, message }) => {
  return (
    <div className="flex items-start gap-3 px-3 py-2 hover:bg-gray-100 rounded-lg transition">
      <img
        className="w-8 h-8 rounded-full object-cover cursor-pointer"
        src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
        alt="User profile"
      />

      <div className="flex flex-col">
        <span className="text-sm font-semibold text-gray-800 leading-none">
          {name}
        </span>
        <span className="text-sm text-gray-700 break-words">{message}</span>
      </div>
    </div>
  );
};

export default ChatMessages;
