"use client"
import React, { useRef, useState } from 'react'
import { FaPlus, FaTimes } from 'react-icons/fa';
import MiniEditor from '../MiniEditor';

const AddJob = ({ addDraft, addPublishedJob }) => {
  const [jobType, setJobType] = useState('');
  const [timing, setTiming] = useState('');
  const [benefit, setBenefit] = useState('');
  const [salary, setSalary] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [jobRequirements, setJobRequirements] = useState('');
  const [image, setImage] = useState(null);

  const imageInputRef = useRef(null);
  const descriptionEditorRef = useRef(null);
  const requirementsEditorRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  const removeImage = () => {
    setImage(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

   const handleAction = (action) => {
    const jobData = {
      jobType,
      timing,
      benefit,
      salary,
      jobDescription: descriptionEditorRef.current?.innerHTML || "",
      jobRequirements: requirementsEditorRef.current?.innerHTML || "",
      image,
    };

    if (action === "Draft") {
      addDraft(jobData);
      alert("Job saved as draft");
    } else if (action === "Post Job") {
      addPublishedJob(jobData); // 2. Notify parent to add to All Jobs
      alert("Job posted successfully");
    }

    console.log(`${action} clicked`, jobData);
  };

  return (
    <div className="text-black space-y-6">
      {/* Job Description */}
      <div className="bg-white p-5 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">Post a Job</h2>
        <MiniEditor editorRef={descriptionEditorRef} />
      </div>

      {/* Other Job Details */}
      <div className="bg-white p-5 rounded-lg shadow space-y-4">
        <h2 className="text-xl font-semibold mb-3">Post a Job</h2>
        <div>
            <label className="block text-black mb-1 font-semibold text-sm">Job Type</label>
            <input
            type="text"
            placeholder="Job Type"
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-700 outline-none"
            />
        </div>
       <div>
        <label className="block text-black mb-1 font-semibold text-sm">Timing</label>
         <input
          type="text"
          placeholder="Timing"
          value={timing}
          onChange={(e) => setTiming(e.target.value)}
          className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-700 outline-none"
        />
       </div>
        <div>
            <label className="block text-black mb-1 font-semibold text-sm">Benefit</label>
            <input
            type="text"
            placeholder="Benefit"
            value={benefit}
            onChange={(e) => setBenefit(e.target.value)}
            className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-700 outline-none"
            />
        </div>
        <div>
            <label className="block text-black mb-1 font-semibold text-sm">Salary Range</label>
            <input
            type="text"
            placeholder="Salary Range"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-700 outline-none"
            />
        </div>
      </div>

      {/* Add Image */}
      <div className="bg-black/80 rounded-lg h-48 flex justify-center items-center relative cursor-pointer" onClick={() => !image && imageInputRef.current.click()}>
        {image ? (
          <>
            <img src={image} alt="Preview" className="w-full h-full object-cover rounded-lg" />
            <button
              className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full"
              onClick={(e) => {
                e.stopPropagation();
                removeImage();
              }}
            >
              <FaTimes />
            </button>
          </>
        ) : (
          <div className="text-white text-center">
            <FaPlus className="text-3xl mx-auto mb-2" />
            <p>Add Image</p>
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          ref={imageInputRef}
          onChange={handleImageChange}
          className="hidden"
        />
      </div>

      {/* Job Requirements */}
      <div className="bg-white p-5 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">Job Requirements</h2>
        <MiniEditor editorRef={requirementsEditorRef} label="Job Requirement" />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-4 mt-4">
        <button
          onClick={() => handleAction("Draft")}
          className="bg-gray-300 text-black px-6 py-2 rounded-md font-semibold cursor-pointer"
        >
          Draft
        </button>
        <button
          onClick={() => handleAction("Post Job")}
          className="bg-[#96DD7C] text-white px-6 py-2 rounded-md font-semibold cursor-pointer"
        >
          Post Job
        </button>
      </div>
    </div>
  );
};

export default AddJob;
