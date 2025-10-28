import React, { useEffect } from "react";
import { IoMdCloseCircle } from "react-icons/io";
export default function Delete({
  setIsModalOpen,
  handleDeleteConfirm,
  handleMoveToDraft,
}) {
  // Disable scrolling when modal opens
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 text-black">
      <div className="bg-white p-6 rounded-lg shadow-xl w-[90%] md:w-[650px] z-[100]">
        {/* Modal Header */}
        <div className="flex justify-end items-center mb-4">
          <button
            onClick={() => setIsModalOpen(false)}
            className="text-gray-500 cursor-pointer text-xl"
          >
            <IoMdCloseCircle className="text-[20px]" />
          </button>
        </div>
        <h2 className=" max-md:text-[18px] md:text-[22px] poppins-semibold text-center">
          Do you want to delete it permanently?
        </h2>

        {/* Buttons */}
        <div className="flex justify-center mt-5 gap-4">
          <button
            onClick={handleMoveToDraft}
            className="border border-gray-400 cursor-pointer text-gray-700 px-4 py-2 rounded-lg"
          >
            Draft
          </button>
          <button
            className="bg-red-500 text-white cursor-pointer white px-4 py-2 rounded-lg"
            onClick={handleDeleteConfirm}
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  );
}
