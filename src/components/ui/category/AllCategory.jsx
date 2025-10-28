'use client'
import React, { useState } from 'react'
import Delete from '@/components/modal/delete-modal'

const initialCategories = [
  {
    id: 1,
    name: 'UI UX Design',
    url: 'https://www.designbazaar.in/category/ui-ux-design'
  },
  {
    id: 2,
    name: 'Logo Design',
    url: 'https://www.designbazaar.in/category/logo-design'
  },
  {
    id: 3,
    name: 'Social Media Post Design',
    url: 'https://www.designbazaar.in/category/social-media-post-design'
  }
]

const AllCategory = () => {
  const [categories, setCategories] = useState(initialCategories)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(null)

  const showDeleteModal = (category) => {
    setSelectedCategory(category)
    setIsModalOpen(true)
  }

  const handleDeleteConfirm = () => {
    setCategories(prev => prev.filter(cat => cat.id !== selectedCategory.id))
    setIsModalOpen(false)
    setSelectedCategory(null)
  }

  return (
    <div className='shadow-md border border-gray-200 p-6 rounded-lg text-black'>
      <h2 className="mb-4 text-2xl font-semibold">All Category</h2>

      {categories.map((cat, index) => (
        <div
          key={cat.id}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6"
        >
          <div>
            <p className="font-semibold text-lg mb-1">{index + 1}. {cat.name}</p>
            <a
              href={cat.url}
              className="text-gray-500 text-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              {cat.url}
            </a>
          </div>
          <button
            onClick={() => showDeleteModal(cat)}
            className="mt-2 md:mt-0 bg-[#96DD7C] text-white font-medium px-4 py-2 rounded hover:bg-green-400 transition"
          >
            Delete Category
          </button>
        </div>
      ))}

      {/* Delete Confirmation Modal */}
      {isModalOpen && (
        <Delete
          setIsModalOpen={setIsModalOpen}
          handleDeleteConfirm={handleDeleteConfirm}
        />
      )}
    </div>
  )
}

export default AllCategory
