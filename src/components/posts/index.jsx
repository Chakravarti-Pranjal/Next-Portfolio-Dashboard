"use client";

import { useState } from "react";
import Published from "../ui/all-post/published";
import DraftsContent from "../ui/all-post/drafts-content";
import DeletedContent from "../ui/all-post/deleted-contect";
import Delete from "../modal/delete-modal";


export default function AllPost() {
  const [activeTab, setActiveTab] = useState("Published");
  const [publishedPosts, setPublishedPosts] = useState([
    {
      id: 1,
      title: "UI UX Designer Needed",
      date: "12-05-2024",
      views: 1964,
      shares: 12,
      image: "/assets/sample.svg",
    },
    {
      id: 2,
      title: "UI UX Designer Needed",
      date: "15-06-2024",
      views: 2456,
      shares: 8,
      image: "/assets/sample.svg",
    },
    {
      id: 3,
      title: "UI UX Designer Needed",
      date: "22-07-2024",
      views: 1124,
      shares: 15,
      image: "/assets/sample.svg",
    },
  ]);
  const [deletedPosts, setDeletedPosts] = useState([]);
  const [draftPosts, setDraftPosts] = useState([]);
  const [postToDelete, setPostToDelete] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showDeleteModal = (post) => {
    setPostToDelete(post);
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (postToDelete) {
      setPublishedPosts((prev) => prev.filter((p) => p.id !== postToDelete.id));
      setDeletedPosts((prev) => [...prev, postToDelete]);
      closeDeleteModal();
    }
  };

  const handleMoveToDraft = () => {
    if (postToDelete) {
      setPublishedPosts((prev) => prev.filter((p) => p.id !== postToDelete.id));
      setDraftPosts((prev) => [...prev, postToDelete]);
      closeDeleteModal();
    }
  };

  const handleRestorePost = (post, from) => {
    if (from === "deleted") {
      setDeletedPosts((prev) => prev.filter((p) => p.id !== post.id));
      setPublishedPosts((prev) => [...prev, post]);
    } else if (from === "drafts") {
      setDraftPosts((prev) => prev.filter((p) => p.id !== post.id));
      setPublishedPosts((prev) => [...prev, post]);
    }
  };

  const closeDeleteModal = () => {
    setIsModalOpen(false);
    setPostToDelete(null);
  };

  return (
    <div className="shadow-md border border-gray-10 p-6 rounded-lg">
      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-4 pb-4">
        {["Published", "Drafts", "Deleted"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-[18px] cursor-pointer font-semibold rounded-lg 
            ${
              activeTab === tab
                ? "bg-green-600 text-white"
                : "text-gray-500 bg-transparent"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "Published" && (
        <Published
          publishedPosts={publishedPosts}
          showDeleteModal={showDeleteModal}
        />
      )}
      {activeTab === "Drafts" && (
        <DraftsContent
          draftPosts={draftPosts}
          handleRestorePost={(post) => handleRestorePost(post, "drafts")}
        />
      )}
      {activeTab === "Deleted" && (
        <DeletedContent
          deletedPosts={deletedPosts}
          handleRestorePost={(post) => handleRestorePost(post, "deleted")}
        />
      )}

      {/* Delete Confirmation Modal */}
      {isModalOpen && (
        <Delete
          setIsModalOpen={setIsModalOpen}
          handleDeleteConfirm={handleDeleteConfirm}
          handleMoveToDraft={handleMoveToDraft}
        />
      )}
    </div>
  );
}
