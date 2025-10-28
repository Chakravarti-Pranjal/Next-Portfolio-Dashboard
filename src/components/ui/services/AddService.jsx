"use client"
import React, { useRef, useState } from 'react'
import { FaPlus, FaTimes } from 'react-icons/fa';
import MiniEditor from '../MiniEditor';

const AddService = ({ addDraft }) => {
  const [title, setTitle] = useState('');
  const [serviceDescription, setServiceDescription] = useState('');
  const [thumbnail1, setThumbnail1] = useState(null);
  const [thumbnail2, setThumbnail2] = useState(null);
  const [icon, setIcon] = useState(null);

  const editorRef1 = useRef(null);
  const editorRef2 = useRef(null);
  const thumbnailInputRef1 = useRef(null);
  const thumbnailInputRef2 = useRef(null);
  const iconInputRef = useRef(null);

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

  const handleAction = (action) => {
    const descriptionContent1 = editorRef1.current?.innerHTML || "";
    const descriptionContent2 = editorRef2.current?.innerHTML || "";

    const serviceData = {
      title,
      plainDescription: serviceDescription,
      richDescription1: descriptionContent1,
      richDescription2: descriptionContent2,
      thumbnail1,
      thumbnail2,
      icon,
    };  

    if (action === "Draft") {
      addDraft(serviceData);
      alert('Service added to draft');
    }

    console.log(`${action} clicked`, serviceData);
  };

  return (
    <div className='text-black space-y-6'>
      <h2 className="mb-5 text-2xl font-semibold">Add Services</h2>

      {/* Icon Upload */}
      <div onClick={() => !icon && iconInputRef.current.click()}>
        {icon ? (
          <div className="w-24 h-24 rounded-full bg-black/80 flex items-center justify-center relative cursor-pointer">
            <img
              src={icon}
              alt="Icon Preview"
              className="w-full h-full object-cover rounded-full"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeImage(setIcon, iconInputRef);
              }}
              className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1 text-xs cursor-pointer"
            >
              <FaTimes />
            </button>
          </div>
        ) : (
          <button className="bg-[#96DD7C] text-white px-5 py-3 rounded-lg cursor-pointer">Upload Icon</button>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={(event) => handleImageChange(event, setIcon)}
          ref={iconInputRef}
          className="hidden"
        />
      </div>

      {/* Title */}
      <div>
        <label className="block text-black mb-2 font-semibold">Service Name</label>
        <input
          type="text"
          placeholder="Service Name"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
        />
      </div>

      {/* Text Description */}
      <div>
        <label className="block text-black mb-2 font-semibold">Service Description</label>
        <textarea
          rows={5}
          placeholder="Service Description"
          onChange={(e) => setServiceDescription(e.target.value)}
          value={serviceDescription}
          className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
        />
      </div>

      {/* Rich Description 1 */}
      <MiniEditor editorRef={editorRef1} />

      {/* Thumbnail 1 */}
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
              <span className="text-sm text-white mt-2">Add Service Photo</span>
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

      {/* Rich Description 2 */}
      <MiniEditor editorRef={editorRef2} />

      {/* Thumbnail 2 */}
      <div className="mt-4 flex max-md:justify-center">
        <div
          onClick={() => !thumbnail2 && thumbnailInputRef2.current.click()}
          className="w-full bg-black/80 h-48 rounded-2xl border-gray-400 flex flex-col justify-center items-center cursor-pointer relative"
        >
          {thumbnail2 ? (
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={thumbnail2}
                alt="Thumbnail Preview"
                className="w-full h-full object-cover rounded-2xl"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(setThumbnail2, thumbnailInputRef2);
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
              <span className="text-sm text-white mt-2">Add Service Photo</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={(event) => handleImageChange(event, setThumbnail2)}
            ref={thumbnailInputRef2}
            className="hidden"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-6 flex flex-col md:flex-row justify-end items-center gap-4">
        <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-3 w-full md:w-auto">
          <button
            onClick={() => handleAction("Draft")}
            className="bg-gray-300 text-black font-semibold px-7 py-2 rounded-md text-[20px] w-full md:w-auto"
          >
            Draft
          </button>
          <button
            onClick={() => handleAction("Publish")}
            className="bg-[#96DD7C] text-white font-semibold px-7 py-2 rounded-md text-[20px] w-full md:w-auto"
          >
            Publish
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddService;
