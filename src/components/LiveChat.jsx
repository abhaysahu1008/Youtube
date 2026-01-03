import React, { useEffect, useState } from "react";
import ChatMessage from "./ChatMessages";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/ChatSlice";
import { generateRandomNames } from "../utils/helper";

const LiveChat = () => {
  const dispatch = useDispatch();
  const [liveMessage, setLiveMessage] = useState("");

  const chatMessages = useSelector((store) => store.chat.messages);

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(
        addMessage({
          name: generateRandomNames(),
          message: "heyyyy",
        })
      );
    }, 1500);

    return () => clearInterval(interval);
  }, [dispatch]);

  return (
    <div className="flex flex-col gap-2">
      <div className="h-[600px] bg-gray-100 rounded-lg flex flex-col-reverse p-2  overflow-y-auto">
        {chatMessages.map((c, i) => (
          <ChatMessage key={i} name={c.name} message={c.message} />
        ))}
      </div>
      <form
        className="flex items-center gap-2 w-full p-2 border-t bg-white"
        onSubmit={(e) => {
          e.preventDefault();
          if (!liveMessage.trim()) return;

          dispatch(
            addMessage({
              name: "Abhay Sahu",
              message: liveMessage,
            })
          );
          setLiveMessage("");
        }}
      >
        <input
          type="text"
          value={liveMessage}
          onChange={(e) => setLiveMessage(e.target.value)}
          placeholder="Chat..."
          className="
      flex-1 px-4 py-2 text-sm
      border border-gray-300
      rounded-full
      outline-none
      focus:ring-2 focus:ring-blue-500
      focus:border-transparent
    "
        />

        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-full hover:bg-blue-700 active:scale-95 transition"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default LiveChat;
