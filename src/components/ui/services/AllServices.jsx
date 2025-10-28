import Delete from '@/components/modal/delete-modal';
import React, { useState } from 'react';

const initialServices = [
  {
    id: 1,
    name: 'Service Name',
    description:
      'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
  },
  {
    id: 2,
    name: 'Service Name',
    description:
      'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
  },
  {
    id: 3,
    name: 'Service Name',
    description:
      'A common form of Lorem ipsum reads: Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
  },
];

const AllServices = () => {
  const [services, setServices] = useState(initialServices);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState(null);

  const handleDeleteClick = (id) => {
    setSelectedServiceId(id);
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    setServices((prev) => prev.filter((service) => service.id !== selectedServiceId));
    setIsModalOpen(false);
    setSelectedServiceId(null);
  };

  return (
    <div className="text-black space-y-6">
      <h2 className="mb-5 text-2xl font-semibold">All Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service.id} className="border rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full" />
              <div className="flex gap-2">
                <button
                  className="border border-red-500 text-red-500 px-3 py-1 rounded hover:bg-red-50"
                  onClick={() => handleDeleteClick(service.id)}
                >
                  Delete
                </button>
                <button className="bg-green-200 text-green-800 px-3 py-1 rounded hover:bg-green-300">
                  Edit
                </button>
              </div>
            </div>
            <h3 className="font-semibold mb-1">{service.name}</h3>
            <p className="text-sm text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {isModalOpen && (
        <Delete
          setIsModalOpen={setIsModalOpen}
          handleDeleteConfirm={handleDeleteConfirm}
        />
      )}
    </div>
  );
};

export default AllServices;
