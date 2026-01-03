const Comment = ({ data }) => {
  const { name, text } = data;

  return (
    <div className="flex gap-3 p-3 border ">
      {/* Avatar */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
        alt="user"
        className="w-10 h-10 rounded-full"
      />

      {/* Content */}
      <div className="flex flex-col">
        {/* Username */}
        <span className="text-sm font-semibold text-gray-900">{name}</span>

        {/* Comment text */}
        <p className="text-sm text-gray-700 leading-relaxed mt-1">{text}</p>

        {/* Actions (optional but realistic) */}
        <div className="flex gap-4 mt-2 text-xs text-gray-500">
          <button className="hover:text-black">👍 Like</button>
          <button className="hover:text-black">Reply</button>
        </div>
      </div>
    </div>
  );
};

export default Comment;
