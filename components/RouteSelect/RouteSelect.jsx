import React, { useState } from 'react';
import {
  FiDollarSign,
  FiHome,
  FiLink,
  FiPaperclip,
  FiUsers,
} from "react-icons/fi";

// The corrected RouteSelect component.
export const RouteSelect = () => {
  // Use a string to store the title of the currently selected route.
  const [selectedRoute, setSelectedRoute] = useState("Dashboard");

  return (
    <div className="space-y-1">
      {/*
        Pass the selectedRoute state and the setSelectedRoute handler
        to each child Route component. The "selected" prop is a boolean
        that checks if the current route's title matches the selectedRoute state.
      */}
      <Route
        Icon={FiHome}
        title="Dashboard"
        selected={selectedRoute === "Dashboard"}
        onSelect={setSelectedRoute}
      />
      <Route
        Icon={FiUsers}
        title="Team"
        selected={selectedRoute === "Team"}
        onSelect={setSelectedRoute}
      />
      <Route
        Icon={FiPaperclip}
        title="Invoices"
        selected={selectedRoute === "Invoices"}
        onSelect={setSelectedRoute}
      />
      <Route
        Icon={FiLink}
        title="Integrations"
        selected={selectedRoute === "Integrations"}
        onSelect={setSelectedRoute}
      />
      <Route
        Icon={FiDollarSign}
        title="Finance"
        selected={selectedRoute === "Finance"}
        onSelect={setSelectedRoute}
      />
    </div>
  );
};

// The corrected Route component.
const Route = ({ selected, onSelect, Icon, title }) => {
  return (
    <button
      onClick={() => onSelect(title)} // Call the handler and pass the title
      className={`flex items-center justify-start gap-2 w-full rounded px-2 py-1.5 text-sm transition-[box-shadow,_background-color,_color] ${
        selected
          ? "bg-white text-stone-950 shadow"
          : "hover:bg-stone-200 bg-transparent text-stone-500 shadow-none"
      }`}
    >
      <Icon className={selected ? "text-violet-500" : ""} />
      <span>{title}</span>
    </button>
  );
};
