"use client";

import { useState } from "react";


export default function Sidebar({ menuItems }: { menuItems: string[] }) {
  const [isOpen, setIsOpen] = useState(true);

  function closeSidebar() {
    console.log("Closing sidebar");
    setIsOpen(false);
  }
  return (
    <>
        {isOpen && (
        <aside className="w-64 bg-gray-200 p-4">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-xl font-bold mb-4 text-gray-900">Sidebar</h1>
                <button onClick={closeSidebar} className="bg-blue-500 text-white px-4 py-2 rounded mb-4">
                    X
                </button>
            </div>
            <ul>
                {menuItems.map((item, index) => (
                <li className="text-gray-700" key={index}>{item}</li>
                ))}
            </ul>
        </aside>
        )}
    </>
  );
}