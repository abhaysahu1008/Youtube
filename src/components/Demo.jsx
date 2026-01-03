import React, { useMemo, useState } from "react";
import { findNthPrime } from "../utils/helper";

const Demo = () => {
  const [text, setText] = useState(0);
  const [theme, setTheme] = useState(false);

  const prime = useMemo(() => findNthPrime(text), [text]);

  return (
    <div>
      <div
        className={
          "p-2 m-2 w-[500px] h-[500px] border flex flex-col gap-3 border-black " +
          (theme && "bg-pink-200 text-white")
        }
      >
        <button
          className="bg-blue-500 text-white p-2 rounded"
          onClick={() => setTheme(!theme)}
        >
          Toggle
        </button>
        <input
          type="number"
          className="border p-1"
          onChange={(e) => setText(e.target.value)}
        />
        <div>nth prime is: {prime}</div>
      </div>
    </div>
  );
};

export default Demo;
