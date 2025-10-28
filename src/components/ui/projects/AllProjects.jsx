'use client'
import Delete from '@/components/modal/delete-modal'
import Image from 'next/image'
import React, { useState } from 'react'
import { FaTrash } from 'react-icons/fa'

// Sample JSON data
const sampleProjects = [
  { id: 1, category: 'UI/UX', image: '/assets/project.png', title: 'Design System' },
  { id: 2, category: 'Web App', image: '/assets/project.png', title: 'Task Manager' },
]

const AllProjects = () => {
  const [projects, setProjects] = useState(sampleProjects)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  const showDeleteModal = (project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const handleDeleteConfirm = () => {
    setProjects((prev) => prev.filter((proj) => proj.id !== selectedProject.id))
    setIsModalOpen(false)
    setSelectedProject(null)
  }

  return (
    <div className='shadow-md border border-gray-200 p-6 rounded-lg text-black'>
      <h2 className="mb-3 text-2xl font-semibold">All Projects</h2>

      {projects.map((post) => (
        <div key={post.id} className="mb-6">
          <p className='text-lg mb-1'>
            <strong>Project Category :- </strong> {post.category}
          </p>

          <div className="w-full bg-black/80 h-48 rounded-xl border-gray-400 flex flex-col justify-center items-center cursor-pointer relative">
            <Image src={post.image} alt={post.title} fill  className=' w-full object-cover rounded-xl' />
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-2 mt-4 justify-end">
            <button
              onClick={() => showDeleteModal(post)}
              className="flex items-center text-sm gap-1 poppins-semibold cursor-pointer px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-600 hover:text-white"
            >
              <FaTrash /> Delete
            </button>
            <button className="px-8 py-2 text-sm text-white poppins-semibold cursor-pointer bg-gray-400 rounded-lg hover:bg-gray-700">
              Draft
            </button>
          </div>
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

export default AllProjects
