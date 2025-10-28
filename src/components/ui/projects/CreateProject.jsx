"use client"
import React, { useRef, useState } from 'react'
import { FaPlus, FaTimes } from 'react-icons/fa';

const CreateProject = () => {
    const [category, setCategory] = useState()
    const [thumbnail1, setThumbnail1] = useState(null);
    const thumbnailInputRef1 = useRef(null);
    
    
    const handleImageChange = (event, setImage) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  const removeImage = (setImage, inputRef) => {
    setImage(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleAction = () => {

    const projectData = {
      category,
      thumbnail1,
    };  

    console.log(`upload clicked`, projectData);
  };

  return (
    <div className='shadow-md border border-gray-200 p-6 rounded-lg text-black'>
      <h2 className="mb-5 text-2xl font-semibold">Upload Project</h2>

      <div>
        <label className="block text-black mb-1 text-sm font-semibold">Select Category</label>
        <input
          type="text"
          placeholder="Select Category"
          onChange={(e) => setCategory(e.target.value)}
          value={category}
          className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
        />
      </div>

       {/* Thumbnail  */}
            <div className="mt-4 flex max-md:justify-center">
              <div
                onClick={() => !thumbnail1 && thumbnailInputRef1.current.click()}
                className="w-full bg-black/80 h-48 rounded-2xl border-gray-400 flex flex-col justify-center items-center cursor-pointer relative"
              >
                {thumbnail1 ? (
                  <div className="relative w-full h-full flex items-center justify-center">
                    <img
                      src={thumbnail1}
                      alt="Thumbnail Preview"
                      className="w-full h-full object-cover rounded-2xl"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeImage(setThumbnail1, thumbnailInputRef1);
                      }}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 text-xs"
                    >
                      <FaTimes />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="bg-white rounded-full w-15 h-15 flex justify-center items-center">
                      <FaPlus className="text-2xl text-black" />
                    </div>
                    <span className="text-sm text-white mt-2">Add Project Photo</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) => handleImageChange(event, setThumbnail1)}
                  ref={thumbnailInputRef1}
                  className="hidden"
                />
              </div>
            </div>

            {/* Buttons */}
        <div className="mt-6 flex flex-col md:flex-row justify-end items-center gap-4">
          <select className="py-3 border border-gray-300 outline-none w-full md:w-[150px] rounded-md text-gray-600 text-sm bg-gray-100">
            <option value={"public"}>Public</option>
            <option value={"private"}>Private</option>
          </select>
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-3 w-full md:w-auto">
            <button
              onClick={handleAction}
              className="bg-[#96DD7C] text-white cursor-pointer font-semibold px-7 py-2 rounded-md text-[20px] w-full md:w-auto"
            >
              Upload Project
            </button>
            
          </div>
        </div>
    </div>
  )
}

export default CreateProject
