"use client";
import { FaEye, FaTrash, FaEdit, FaShareAlt } from "react-icons/fa";
import Image from "next/image";
import { RiArrowRightDoubleFill } from "react-icons/ri";


export default function Published({ publishedPosts, showDeleteModal }) {
  return (
    <div>
    <h2 className="text-2xl font-semibold  text-black">All Posts</h2>
      <div className="mt-6 space-y-6">
        {publishedPosts.map((post) => (
          <div
            key={post.id}
            className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-[#ccc] pb-6"
          >
            {/* Left: Image & Info */}
            <div className="flex items-center gap-4">
              <Image
                src={post.image}
                alt="Post"
                width={130}
                height={130}
                className="object-cover"
              />
              <div>
                <h3 className="text-gray-700 text-lg sm:text-[22px] poppins-semibold leading-6 sm:leading-7">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm">Posted: {post.date}</p>
                <div className="flex items-center gap-4 text-gray-500 mt-1">
                  <span className="flex items-center gap-1">
                    <FaShareAlt className="text-gray-500" /> {post.shares}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaEye className="text-gray-500" /> {post.views}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex flex-wrap gap-2 mt-4 sm:mt-0">
              <button
                onClick={() => showDeleteModal(post)}
                className="flex items-center text-sm gap-1 poppins-semibold cursor-pointer px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-600 hover:text-white"
              >
                <FaTrash /> Delete
              </button>
              <button className="flex items-center text-sm gap-1 poppins-semibold cursor-pointer px-4 py-2 text-gray-600 border border-gray-400 rounded-lg hover:bg-gray-200">
                <FaEdit /> Edit
              </button>
              <button className="px-4 py-2 text-sm text-white poppins-semibold cursor-pointer bg-green-600 rounded-lg hover:bg-green-700">
                Draft
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 mt-8">
        {/* First Page */}
        <button className="w-10 h-10 text-sm bg-[#96DD7C] text-white rounded-md">
          1
        </button>
        <button className="w-10 h-10 text-sm border border-[#96DD7C] rounded-md text-[#96DD7C] hidden sm:block">
          2
        </button>
        <span className="w-10 h-10 flex items-center justify-center border border-[#96DD7C]rounded-md text-[#96DD7C]">
          ...
        </span>
        <button className="w-10 h-10 text-sm border border-[#96DD7C] rounded-md text-[#96DD7C] hidden sm:block">
          10
        </button>

        {/* Next Button */}
        <button className="w-10 h-10 flex items-center justify-center border border-[#96DD7C] rounded-md bg-white text-[#96DD7C]">
          <RiArrowRightDoubleFill className="text-xl font-semibold" />

        </button>
      </div>
    </div>
  );
}
