"use client"
import React, { useRef, useState } from 'react'
import { FaPlus, FaTimes } from 'react-icons/fa'

const Testimonial = () => {
  const [title, setTitle]  = useState("")
  const [role, setRole] = useState("")
  const [description, setDescription] = useState("")
  
  const [images, setImages] = useState({
    client: null,
    thumbnail: null,
  });

  const imageRefs = {
    client: useRef(null),
    thumbnail: useRef(null),
  };

  // General function for handling image change
  const handleImageChange = (event, type) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImages((prev) => ({ ...prev, [type]: imageUrl }));
    }
  };

  // General function to remove selected image
  const removeImage = (type) => {
    setImages((prev) => ({ ...prev, [type]: null }));
    if (imageRefs[type]?.current) {
      imageRefs[type].current.value = "";
    }
  };

  // Handle form actions like Draft or Publish
  const handleAction = (action) => {
    const serviceData = {
      title,
      role,
      description,
      clientPhoto: images.client,
      thumbnail: images.thumbnail,
    };

    if (action === "Draft") {
      // Call your draft-saving function here
      alert('Testimonial saved as draft');
    } else if (action === "Publish") {
      // Call your publish function here
      alert('Testimonial published');
    }

    console.log(`${action} clicked`, serviceData);
  };

  return (
    <div className='text-black space-y-6'>
      <h2 className="mb-5 text-2xl font-semibold">Add Testimonials</h2>

      <div className='flex gap-10 items-center flex-col md:flex-row'>
        {/* Client Photo Upload */}
        <div className="mt-4 flex max-md:justify-center w-65">
          <div
            onClick={() => !images.client && imageRefs.client.current.click()}
            className="w-full border-2 border-dashed h-44 rounded-xl border-gray-400 flex flex-col justify-center items-center cursor-pointer relative"
          >
            {images.client ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={images.client}
                  alt="Client Photo"
                  className="w-full h-full object-cover rounded-2xl"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage("client");
                  }}
                  className="absolute top-1 cursor-pointer right-1 bg-red-500 text-white rounded-full p-1 text-xs"
                >
                  <FaTimes />
                </button>
              </div>
            ) : (
              <>
                <div className="bg-black/80 rounded-full w-15 h-15 items-center flex justify-center">
                  <FaPlus className="text-2xl text-white" />
                </div>
                <span className="text-sm text-black mt-2">Add client photo</span>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageChange(e, "client")}
              ref={imageRefs.client}
              className="hidden"
            />
          </div>
        </div>

        {/* Client Name and Role */}
        <div className='space-y-4 w-full '>
          <div>
            <label className="block text-black mb-2 font-semibold">Client Name</label>
            <input
              type="text"
              placeholder="Client Name"
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-black mb-2 font-semibold">Client Role</label>
            <input
              type="text"
              placeholder="Client Role"
              onChange={(e) => setRole(e.target.value)}
              value={role}
              className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-black mb-2 font-semibold">Add Description</label>
        <textarea
          placeholder="Add Description"
          rows={4}
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
        />
      </div>

      {/* Logo/Thumbnail Upload */}
      <div className="mt-4 flex max-md:justify-center">
        <div
          onClick={() => !images.thumbnail && imageRefs.thumbnail.current.click()}
          className="w-full bg-black/80 h-48 rounded-xl border-gray-400 flex flex-col justify-center items-center cursor-pointer relative"
        >
          {images.thumbnail ? (
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={images.thumbnail}
                alt="Thumbnail Preview"
                className="w-full h-full object-cover rounded-2xl"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage("thumbnail");
                }}
                className="absolute top-1 cursor-pointer right-1 bg-red-500 text-white rounded-full p-1 text-xs"
              >
                <FaTimes />
              </button>
            </div>
          ) : (
            <>
              <div className="bg-white rounded-full w-15 h-15 items-center flex justify-center">
                <FaPlus className="text-2xl text-black" />
              </div>
              <span className="text-sm text-white mt-2">Add Logo</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleImageChange(e, "thumbnail")}
            ref={imageRefs.thumbnail}
            className="hidden"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex flex-col md:flex-row justify-end items-center gap-4">
        <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-3 w-full md:w-auto">
          <button
            onClick={() => handleAction("Draft")}
            className="bg-gray-300 text-black cursor-pointer font-semibold px-7 py-2 rounded-md text-[20px] w-full md:w-auto"
          >
            Draft
          </button>

          <button
            onClick={() => handleAction("Publish")}
            className="bg-[#96DD7C] text-white cursor-pointer font-semibold px-7 py-2 rounded-md text-[20px] w-full md:w-auto"
          >
            Publish
          </button>
        </div>
      </div>
    </div>
  )
}

export default Testimonial
