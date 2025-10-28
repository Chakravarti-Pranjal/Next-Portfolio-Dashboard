"use client"
import React, { useState } from 'react'

const CreateCategory = () => {
    const [category, setCategory] = useState();
    const [link, setLink] = useState('')

    const handleAction = () => {
        console.log(category, link)
    }
  return (
    <div className='shadow-md border border-gray-200 p-6 rounded-lg text-black'>
      <h2 className="mb-3 text-2xl font-semibold">Create Category</h2>

      <div>
        <label className="block text-black mb-1 text-sm font-semibold">Category Name</label>
        <input
          type="text"
          placeholder="Category Name"
          onChange={(e) => setCategory(e.target.value)}
          value={category}
          className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
        />
      </div>

      <div className='mt-4'>
        <label className="block text-black mb-1 text-sm font-semibold">Add Custom Link</label>
        <input
          type="text"
          placeholder="Add Custom Link"
          onChange={(e) => setLink(e.target.value)}
          value={link}
          className="w-full p-3 bg-[#D9D9D947] rounded-md text-gray-500 outline-none"
        />
      </div>

          {/* Buttons */}
        <div className="mt-6 flex flex-col md:flex-row justify-end items-center gap-4">
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-3 w-full md:w-auto">
            <button
              onClick={handleAction}
              className="bg-[#96DD7C] text-white cursor-pointer font-semibold px-7 py-2 rounded-md text-[20px] w-full md:w-auto"
            >
              Create Category
            </button>
            
          </div>
        </div>
    </div>
  )
}

export default CreateCategory
