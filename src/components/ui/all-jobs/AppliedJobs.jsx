import React from 'react';
import { FiDownload } from 'react-icons/fi';

const appliedCandidates = [
  {
    id: 1,
    name: 'Neeraj Singh',
    jobCategory: 'UI UX Designer',
    email: 'Info3@gmail.com',
    contact: '+1992475 346',
    message:
      'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    resumeLink: '/resume/sample-resume.pdf', // Update this path
  },
  {
    id: 2,
    name: 'Neeraj Singh',
    jobCategory: 'UI UX Designer',
    email: 'Info3@gmail.com',
    contact: '+1992475 346',
    message:
      'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    resumeLink: '/resume/sample-resume.pdf',
  },
];

const AppliedJobs = () => {
  return (
    <div className=" text-black">
      <h2 className="text-xl font-semibold mb-4">Applied Candidates</h2>

      {/* Table Header */}
      <div className="grid grid-cols-4 bg-black text-white p-3 rounded-md text-sm font-semibold">
        <div>Candidate Name</div>
        <div>Job Category</div>
        <div>Email</div>
        <div>Contact Number</div>
      </div>

      {/* Candidate Entries */}
      {appliedCandidates.map((candidate, index) => (
        <div
          key={candidate.id}
          className="bg-[#96DD7C29] p-4 mt-2 rounded-md"
        >
          <div className="grid grid-cols-4 text-sm pb-2 ">
            <div>{index + 1}. {candidate.name}</div>
            <div>{candidate.jobCategory}</div>
            <div>{candidate.email}</div>
            <div>{candidate.contact}</div>
          </div>

          <div className="mt-2 text-sm">
            <p className="font-semibold">Message:</p>
            <p className="text-gray-800">{candidate.message}</p>
          </div>

          <div className="mt-4">
            <p className="font-semibold mb-1">Candidate Resume</p>
            <a
              href={candidate.resumeLink}
              download
              className="inline-flex items-center gap-3 bg-white  px-3 py-2 rounded shadow hover:bg-gray-100"
            >
              <img src="/assets/resume.svg" alt="PDF" className="w-8 h-8" />
              Candidate Resume
              <FiDownload />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AppliedJobs;
