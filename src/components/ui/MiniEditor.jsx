import React, { useRef, useEffect, useState } from "react";
import { FaBold, FaItalic, FaLink, FaUnderline } from "react-icons/fa";

export default function MiniEditor({ editorRef, label }) {
  const fileInputRef = useRef(null);

  const handleEditorAction = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  const handleAddLink = () => {
    const url = prompt("Enter the URL:");
    if (url) {
      handleEditorAction("createLink", url.startsWith("http") ? url : `https://${url}`);
    }
  };

  return (
    <div className="mt-3 relative">
      {/* Toolbar */}
      <div className="p-2 flex space-x-3 text-gray-600 rounded-md flex-wrap">
        {/* Bold Button */}
        <button
          className="p-2 cursor-pointer hover:text-blue-500"
          onClick={() => handleEditorAction("bold")}
        >
          <FaBold />
        </button>

        <button
                  className="p-2 cursor-pointer hover:text-blue-500"
                  onClick={() => handleEditorAction("italic")}
                >
                  <FaItalic />
                </button>
                <button
                  className="p-2 cursor-pointer hover:text-blue-500"
                  onClick={() => handleEditorAction("underline")}
                >
                  <FaUnderline />
                </button>

        {/* Link Button */}
        <button
          className="p-2 cursor-pointer hover:text-blue-500"
          onClick={handleAddLink}
        >
          <FaLink />
        </button>
      </div>

      {/* Editor Box */}
      <label className="font-inter mb-2 block font-semibold text-gray-600">
        {label ? label : "Add Description"}
      </label>
      <div className="border border-gray-300 rounded-md">
        <div
          ref={editorRef}
          contentEditable={true}
          className="w-full px-4 pt-3 editor-box min-h-[200px] max-h-[300px] overflow-y-scroll outline-none rounded-md resize-none overflow-hidden text-black"
          suppressContentEditableWarning={true}
        ></div>
      </div>
    </div>
  );
}
