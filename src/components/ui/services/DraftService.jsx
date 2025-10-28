import React from 'react';

const DraftService = ({ drafts }) => {
  return (
    <div className="p-4 text-black">
      <h2 className="text-xl font-semibold mb-4">Draft Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {drafts.map((item, index) => (
          <div key={index} className="border rounded-lg p-4 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                {item.thumbnail ? (
                  <img src={item.thumbnail} className="object-cover w-full h-full" alt="thumbnail" />
                ) : null}
              </div>
              <div className="flex gap-2">
                <button className="border border-red-500 text-red-500 px-3 py-1 rounded hover:bg-red-50">
                  Delete
                </button>
                <button className="bg-green-200 text-green-800 px-3 py-1 rounded hover:bg-green-300">
                  Edit
                </button>
              </div>
            </div>
            <h3 className="font-semibold mb-1">{item.title || "No Title"}</h3>
            <p className="text-sm text-gray-600" dangerouslySetInnerHTML={{ __html: item.description }} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DraftService;
