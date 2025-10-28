"use client"
import React, { useState } from 'react'
import Setting from '../ui/settings/Setting';
import Testimonial from '../ui/settings/Testimonial';

const Settings = () => {
      const [activeTab, setActiveTab] = useState("Settings");
    
  return (
    <div className="shadow-md border border-gray-10 p-6 rounded-lg">
      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-4 pb-4">
        {["Settings", "Testimonial"].map((tab) => (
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

      {activeTab === 'Settings' && <Setting />}
      {activeTab === 'Testimonial' && <Testimonial />}
    </div>
  )
}

export default Settings
