"use client";
import React, { useState } from 'react';
import CreateProject from '../ui/projects/CreateProject';
import AllProjects from '../ui/projects/AllProjects';

const ProjectPage = () => {
  const [activeTab, setActiveTab] = useState("Create Project");

  return (
    <div className="">
      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-4 pb-4">
        {["Create Project", "All Projects" ].map((tab) => (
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

      {activeTab === 'Create Project' && <CreateProject />}
      {activeTab === 'All Projects' && <AllProjects />}
    </div>
  );
};

export default ProjectPage;
