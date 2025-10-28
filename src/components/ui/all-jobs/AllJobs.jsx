import Delete from '@/components/modal/delete-modal';
import React, { useState } from 'react';
import { FaEye, FaPause, FaRegUser } from 'react-icons/fa';
import { TiArrowForward } from "react-icons/ti";

const initialJobs = [
  {
    id: 1,
    title: 'UI UX Designer Needed',
    date: '12-05-2024',
    applicants: 12,
    views: 1964,
    description:
      'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    image: '/assets/sample.svg', // Placeholder image path
  },
  {
    id: 2,
    title: 'UI UX Designer Needed',
    date: '12-05-2024',
    applicants: 12,
    views: 1964,
    description:
      'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    image: '/assets/sample.svg',
  },
];

const AllJobs = () => {
  const [jobs, setJobs] = useState(initialJobs);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);

  const handleDeleteClick = (id) => {
    setSelectedJobId(id);
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    setJobs((prev) => prev.filter((job) => job.id !== selectedJobId));
    setIsModalOpen(false);
    setSelectedJobId(null);
  };

  return (
    <div className="text-black space-y-6">
      <h2 className="mb-5 text-2xl font-semibold">All Job Posts</h2>

      {jobs.map((job) => (
        <div key={job.id} className="bg-white rounded-lg p-4 shadow border space-y-3">
          <div className="flex items-start gap-4">
            <img
              src={job.image}
              alt="Job"
              className="w-20 h-20 rounded-md object-cover"
            />

            <div className="flex-1">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-lg font-semibold">{job.title}</h3>
                  <span className="flex items-center gap-1 text-[#00000066]">
                      Posted : 
                      {job.date}
                    </span>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                    <span className="flex items-center gap-1">
                      <TiArrowForward className='text-lg' />
                      {job.applicants}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaEye />
                      {job.views}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    className="border border-red-500 text-red-500 px-3 py-1 rounded hover:bg-red-50"
                    onClick={() => handleDeleteClick(job.id)}
                  >
                    Delete
                  </button>
                  <button className="bg-gray-300 text-black px-3 py-1 rounded hover:bg-gray-400">
                    Pause
                  </button>
                  <button className="bg-[#96DD7C] text-white px-3 py-1 rounded hover:bg-[#7ecf61]">
                    Draft
                  </button>
                  <button className="border border-green-500 text-green-500 px-3 py-1 rounded hover:bg-green-50">
                    View
                  </button>
                </div>
              </div>

              
            </div>

          </div>
              <div className='mt-2'>
                <span className="font-semibold text-lg">Job Description:</span> 
                <p className="text-sm text-gray-700 ">{job.description}</p>
              </div>
        </div>
      ))}

      {/* Delete Modal */}
      {isModalOpen && (
        <Delete
          setIsModalOpen={setIsModalOpen}
          handleDeleteConfirm={handleDeleteConfirm}
        />
      )}
    </div>
  );
};

export default AllJobs;
