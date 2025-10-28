"use client";
import React, { useState } from 'react';
import AddJob from '../ui/all-jobs/AddJob';
import AllJobs from '../ui/all-jobs/AllJobs';
import DraftJobs from '../ui/all-jobs/DraftJobs';
import AppliedJobs from '../ui/all-jobs/AppliedJobs';

const JobPage = () => {
  const [activeTab, setActiveTab] = useState("Post Job");
  const [drafts, setDrafts] = useState([]);
  const [publishedJobs, setPublishedJobs] = useState([]); 

  const addDraft = (draft) => {
    setDrafts(prev => [...prev, draft]);
  };

  const addPublishedJob = (job) => {
    setPublishedJobs(prev => [...prev, { ...job, id: Date.now(), date: new Date().toLocaleDateString(), applicants: 0, views: 0 }]);
  };

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-4 pb-4">
        {["Post Job", "All Jobs", "Drafts", "Applied"].map((tab) => (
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

      <div className="shadow-md border border-gray-10 p-6 rounded-lg">
        {activeTab === 'Post Job' && <AddJob addDraft={addDraft} addPublishedJob={addPublishedJob} />}
        {activeTab === 'All Jobs' && <AllJobs jobs={publishedJobs} />}
        {activeTab === 'Drafts' && <DraftJobs drafts={drafts} />}
        {activeTab === 'Applied' && <AppliedJobs />}
      </div>
    </div>
  );
};

export default JobPage;