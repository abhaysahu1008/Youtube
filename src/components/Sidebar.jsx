import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="h-screen w-56 p-3 border-r border-gray-200 sticky top-0">
      <ul className="space-y-1 text-sm font-medium">
        <li className="rounded-lg hover:bg-gray-100">
          <Link to="/" className="flex items-center gap-4 p-2">
            🏠 Home
          </Link>
        </li>

        <li className="flex items-center gap-4 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
          🔥 Shorts
        </li>

        <li className="flex items-center gap-4 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
          📺 Subscriptions
        </li>
      </ul>

      <hr className="my-4" />

      <ul className="space-y-1 text-sm font-medium">
        <li className="flex items-center gap-4 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
          👤 You
        </li>
        <li className="flex items-center gap-4 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
          🕒 History
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
