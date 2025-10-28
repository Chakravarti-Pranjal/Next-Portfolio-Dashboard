"use client";
import { FaEye, FaTrash, FaEdit, FaShareAlt } from "react-icons/fa";
import Image from "next/image";

export default function DeletedContent({ deletedPosts, handleRestorePost }) {
  return (
    <div className="mt-6 space-y-6">
      {deletedPosts.length === 0 ? (
        <p className="text-center text-gray-500">No deleted posts.</p>
      ) : (
        deletedPosts.map((post) => (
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
                onClick={() => handleRestorePost(post, "deleted")}
                className="px-4 py-2 text-sm text-white poppins-semibold cursor-pointer bg-blue-900 rounded-lg hover:bg-blue-700"
              >
                Restore
              </button>
              <button className="px-4 py-2 text-sm text-white poppins-semibold cursor-pointer bg-red-600 rounded-lg hover:bg-red-800">
                Permanently Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
