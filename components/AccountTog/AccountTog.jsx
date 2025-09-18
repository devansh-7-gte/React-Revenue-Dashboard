import React, { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const AccountTog = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border-b mb-4 pb-4 border-stone-300">
      <button
        className="flex p-0.5 hover:bg-stone-200 rounded transition-colors gap-2 w-full items-center"
        onClick={() => setExpanded((prev) => !prev)}
        type="button"
      >
        <img
          className="rounded size-8 shrink-0 bg-violet-400 shadow"
          src="https://api.dicebear.com/9.x/adventurer/svg?seed=Easton"
          alt="Avatar"
        />
        <div className="text-start">
          <span className="text-sm font-bold block">devansh_7_gte</span>
          <span className="text-xs block text-stone-500">xyz@gmail.com</span>
        </div>
        <span className="ml-auto pr-2">
          {expanded ? <FiChevronUp /> : <FiChevronDown />}
        </span>
      </button>
    </div>
  );
};

export default AccountTog;
