"use client";
import React, { useState } from 'react';
import AllCategory from '../ui/category/AllCategory';
import CreateCategory from '../ui/category/CreateCategory';

const CategoryPage = () => {
  const [activeTab, setActiveTab] = useState("Create Category");

  return (
    <div className="">
      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-4 pb-4">
        {["Create Category", "All Category" ].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-[18px] cursor-pointer font-semibold rounded-lg 
              ${activeTab === tab ? "bg-green-600 text-white" : "text-gray-500 bg-transparent"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Create Category' && <CreateCategory />}
      {activeTab === 'All Category' && <AllCategory />}
    </div>
  );
};

export default CategoryPage;
