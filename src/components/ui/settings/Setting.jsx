import Image from 'next/image';
import React, { useRef, useState } from 'react';
import { FaPlus, FaTimes } from 'react-icons/fa';

const Setting = () => {
  const [heading, setHeading] = useState('');
  const [subHeading, setSubHeading] = useState('');
  const [logo, setLogo] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
const [progressItems, setProgressItems] = useState([
  { count: '', label: '' },
  { count: '', label: '' },
  { count: '', label: '' },
  { count: '', label: '' }
]);


  const logoInputRef = useRef(null);
  const thumbnailInputRef = useRef(null);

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
      inputRef.current.value = '';
    }
  };

  const handleSaveProgress = () => {
  console.log('Progress Section:', progressItems);
  // Add API call or other logic here
};

  return (
    <div className="text-black space-y-8">
      {/* General Settings */}
      <div>
        <h2 className="mb-5 text-2xl font-semibold">Settings</h2>
        <div className="shadow-xl border border-gray-200 p-4  rounded-lg flex justify-between items-center flex-wrap gap-4">
          <div className="w-full md:w-1/2 flex items-center gap-4">
            {/* Logo Upload */}
            <div
              onClick={() => !logo && logoInputRef.current.click()}
              className="bg-[#D9D9D9] w-32 h-24 rounded-lg border-gray-400 flex flex-col justify-center items-center cursor-pointer relative overflow-hidden"
            >
              {logo ? (
                <>
                  <img
                    src={logo}
                    alt="Logo"
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage(setLogo, logoInputRef);
                    }}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 text-xs"
                  >
                    <FaTimes />
                  </button>
                </>
              ) : (
                <>
                  <FaPlus className="text-2xl text-white" />
                  <span className="text-xs text-white mt-1">Add Logo</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                ref={logoInputRef}
                onChange={(e) => handleImageChange(e, setLogo)}
                className="hidden"
              />
            </div>

            <input
              type="text"
              placeholder="Design Bazaar"
              value={subHeading}
              onChange={(e) => setSubHeading(e.target.value)}
              className="w-full p-3 text-sm bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
            />
          </div>

          <button className="bg-black text-white font-semibold px-7 py-2 rounded-md text-[20px] w-full md:w-auto">
            Save
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div>
        <h2 className="text-2xl font-semibold">Hero Section</h2>
        <div className="space-y-4 mt-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Enter Heading</label>
            <input
              type="text"
              placeholder="Enter Heading"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Enter Sub Heading</label>
            <input
              type="text"
              placeholder="Enter Sub Heading"
              value={subHeading}
              onChange={(e) => setSubHeading(e.target.value)}
              className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Progress Section (Inputs Only) */}
      <div>
        <h2 className="text-2xl font-semibold">Progress Section</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {progressItems.map((item, idx) => (
  <div
    key={idx}
    className="flex flex-col shadow-md border border-black/30 p-3 rounded-lg gap-3"
  >
    <input
      type="text"
      placeholder="Count"
      value={item.count}
      onChange={(e) => {
        const updated = [...progressItems];
        updated[idx].count = e.target.value;
        setProgressItems(updated);
      }}
      className="w-full p-3 text-sm bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
    />
    <input
      type="text"
      placeholder=" Happy Customers"
      value={item.label}
      onChange={(e) => {
        const updated = [...progressItems];
        updated[idx].label = e.target.value;
        setProgressItems(updated);
      }}
      className="w-full p-3 text-sm bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
    />
  </div>
))}

        </div>
        <div className="mt-6 flex justify-end">
          <button className="bg-[#96DD7C] text-white font-semibold px-7 py-2 rounded-md text-[20px]" onClick={handleSaveProgress}>
            Save
          </button>
        </div>
      </div>

      {/* Thumbnail Upload Section */}
      <div>
        <h2 className="text-2xl font-semibold">Thumbnail Upload</h2>
        <div
          onClick={() => !thumbnail && thumbnailInputRef.current.click()}
          className="w-full bg-black/80 h-48 rounded-2xl flex flex-col justify-center items-center cursor-pointer relative overflow-hidden mt-4"
        >
          {thumbnail ? (
            <>
              <img
                src={thumbnail}
                alt="Thumbnail"
                className="w-full h-full object-cover rounded-2xl"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(setThumbnail, thumbnailInputRef);
                }}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 text-xs"
              >
                <FaTimes />
              </button>
            </>
          ) : (
            <>
              <div className="bg-white rounded-full p-2">
                <FaPlus className="text-2xl text-black" />
              </div>
              <span className="text-sm text-white mt-2">Add Photo</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            ref={thumbnailInputRef}
            onChange={(e) => handleImageChange(e, setThumbnail)}
            className="hidden"
          />
        </div>
        <div className="mt-6 flex justify-end">
          <button className="bg-black text-white font-semibold px-7 py-2 rounded-md text-[20px]">
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default Setting;
