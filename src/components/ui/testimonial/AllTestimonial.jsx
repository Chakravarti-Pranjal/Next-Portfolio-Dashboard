'use client'
import React, { useState } from 'react'
import Delete from '@/components/modal/delete-modal'
import Image from 'next/image'

const initialTestimonials = [
  {
    id: 1,
    name: 'Jhon Smith',
    title: 'Software Engineer',
    message:
      'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    image: '/assets/user.png',
  },
  {
    id: 2,
    name: 'Jhon Smith',
    title: 'Software Engineer',
    message:
      'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    image: '/assets/user.png',
  },
  {
    id: 3,
    name: 'Jhon Smith',
    title: 'Software Engineer',
    message:
      'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    image: '/assets/user.png',
  },
]

const AllTestimonials = () => {
  const [testimonials, setTestimonials] = useState(initialTestimonials)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTestimonial, setSelectedTestimonial] = useState(null)

  const showDeleteModal = (testimonial) => {
    setSelectedTestimonial(testimonial)
    setIsModalOpen(true)
  }

  const handleDeleteConfirm = () => {
    setTestimonials((prev) =>
      prev.filter((t) => t.id !== selectedTestimonial.id)
    )
    setIsModalOpen(false)
    setSelectedTestimonial(null)
  }

  return (
    <div className="shadow-md border border-gray-200 p-6 rounded-lg text-black">
      <h2 className="mb-4 text-2xl font-semibold">All Testimonials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm flex flex-col justify-between"
          >
            <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full" >
                    <Image
                        src={item.image}
                        alt={item.name}
                        width={50}
                        height={50}
                        className="rounded-full object-cover"
                    />
                </div>  
            
              <div>
                <h4 className="font-semibold text-lg">{item.name}</h4>
                <p className="text-sm text-gray-500">{item.title}</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-4">{item.message}</p>
            <button
              onClick={() => showDeleteModal(item)}
              className="self-end px-5 py-2 text-sm border border-red-500 text-red-500 rounded-md hover:bg-red-500 hover:text-white transition"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Delete Modal */}
      {isModalOpen && (
        <Delete
          setIsModalOpen={setIsModalOpen}
          handleDeleteConfirm={handleDeleteConfirm}
        />
      )}
    </div>
  )
}

export default AllTestimonials
