"use client";
import React, { useState } from 'react';
import AddService from '../ui/services/AddService';
import AllServices from '../ui/services/AllServices';
import DraftService from '../ui/services/DraftService';

const ServicePage = () => {
  const [activeTab, setActiveTab] = useState("Add Service");
  const [drafts, setDrafts] = useState([]);

  const addDraft = (draft) => {
    setDrafts(prev => [...prev, draft]);
  };

  return (
    <div className="shadow-md border border-gray-10 p-6 rounded-lg">
      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-4 pb-4">
        {["Add Service", "All Services", "Drafts"].map((tab) => (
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

      {activeTab === 'Add Service' && <AddService addDraft={addDraft} />}
      {activeTab === 'All Services' && <AllServices />}
      {activeTab === 'Drafts' && <DraftService drafts={drafts} />}
    </div>
  );
};

export default ServicePage;
