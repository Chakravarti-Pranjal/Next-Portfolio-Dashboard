"use client";

import { FaListUl, FaPlus } from "react-icons/fa";
import React, { useState, useRef, useEffect } from "react";
import {
  FaBold,
  FaItalic,
  FaUnderline,
  FaStrikethrough,
  FaAlignLeft,
  FaAlignCenter,
  FaAlignRight,
  FaUndo,
  FaRedo,
  FaImage,
  FaCode,
  FaFont,
  FaHighlighter,
  FaTimes,
} from "react-icons/fa";

export default function CreatePost() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const thumbnailInputRef = useRef(null);
  const textareaRef = useRef(null);
  const [title, setTitle] = useState("");
  const [keyword, setKeyword] = useState("");
  const [link, setLink] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [textColor, setTextColor] = useState("#000000");
  const colorPickerRef = useRef(null);
  const [textSize, setTextSize] = useState('22');
  const [imageSize, setImageSize] = useState({ width: 200, height: 200 });
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [showInput, setShowInput] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
 const [currentHeading, setCurrentHeading] = useState('p');

  const [showColorPicker, setShowColorPicker] = useState(false);
  const [tags, setTags] = useState(["Beauty", "Beauty Tips", "Products"]);

  // Editor Actions
  const handleEditorAction = (command, value = null) => {
    document.execCommand(command, false, value);
  };  

  // function for increasing the font size
  const handleTextSizeChange = (size) => {
    if (!editorRef.current) return;

    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    let parent = range.commonAncestorContainer;

    if (!editorRef.current.contains(parent)) {
      return;
    }

    while (parent && parent !== editorRef.current) {
      if (
        parent.nodeType === 1 &&
        (parent.tagName === "P" || parent.tagName === "SPAN")
      ) {
        parent.style.fontSize = `${size}px`;

        // Ensure the selected value updates
        setTextSize(size);

        const childTags = parent.querySelectorAll("p, span");
        childTags.forEach((child) => {
          while (child.firstChild) {
            parent.appendChild(child.firstChild);
          }
          child.remove();
        });

        return;
      }
      parent = parent.parentNode;
    }

    const p = document.createElement("p");
    p.style.fontSize = `${size}px`;
    p.appendChild(range.extractContents());
    range.insertNode(p);

    // Ensure the select dropdown updates correctly
    setTextSize(size);
  };

  // Color Picker
  const handleColorChange = (e) => {
    const color = e.target.value;
    setTextColor(color);
    document.execCommand("foreColor", false, color);
  };

  // image uploader
const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const uploadedImageUrl = e.target.result;
      setImageUrl(uploadedImageUrl);

      if (editorRef.current) {
        const tempImg = new Image();
        tempImg.onload = () => {
          const naturalWidth = tempImg.naturalWidth;
          const naturalHeight = tempImg.naturalHeight;
          setImageSize({ width: naturalWidth, height: naturalHeight });

          // Parent wrapper to align both controls + image
          const parentWrapperDiv = document.createElement("div");
          parentWrapperDiv.className = "w-fit p-2 my-2 rounded-md ";
          parentWrapperDiv.style.display = "block";
          parentWrapperDiv.style.marginLeft = "0";

          // Inner wrapper
          const wrapperDiv = document.createElement("div");
          wrapperDiv.className = "relative flex flex-col items-start gap-2";

          // Controls
          const controlsDiv = document.createElement("div");
          controlsDiv.className = "flex items-center gap-2 bg-white p-1";

          // Remove Button
          const removeButton = document.createElement("button");
          removeButton.innerHTML = "❌";
          removeButton.className = "bg-red-500 text-white w-6 h-6 p-1 flex justify-center items-center rounded-full cursor-pointer";
          removeButton.onclick = () => {
            parentWrapperDiv.remove();
            setImageUrl(null);
            setUploadedImage(null);
          };

          // Alignment Button + Menu
          const alignButton = document.createElement("button");
          alignButton.innerHTML = "↔";
          alignButton.className = "bg-gray-300 rounded px-1 cursor-pointer text-black";

          const alignMenu = document.createElement("div");
          alignMenu.className = "absolute bg-white border rounded shadow-md p-2 hidden z-10";

          const createAlignOption = (label, value) => {
            const btn = document.createElement("button");
            btn.innerText = label;
            btn.className = "block px-2 py-1 text-sm cursor-pointer hover:bg-gray-200 w-full text-left";
            btn.onclick = () => {
              alignMenu.classList.add("hidden");
              if (value === "left") {
                parentWrapperDiv.style.marginLeft = "0";
                parentWrapperDiv.style.marginRight = "auto";
              } else if (value === "center") {
                parentWrapperDiv.style.marginLeft = "auto";
                parentWrapperDiv.style.marginRight = "auto";
              } else if (value === "right") {
                parentWrapperDiv.style.marginLeft = "auto";
                parentWrapperDiv.style.marginRight = "0";
              }
            };
            return btn;
          };

          alignMenu.appendChild(createAlignOption("Left", "left"));
          alignMenu.appendChild(createAlignOption("Center", "center"));
          alignMenu.appendChild(createAlignOption("Right", "right"));

          alignButton.onclick = () => {
            alignMenu.classList.toggle("hidden");
          };

          // Image element
          const imgElement = document.createElement("img");
          imgElement.src = uploadedImageUrl;
          imgElement.style.width = `${naturalWidth}px`;
          imgElement.style.height = `${naturalHeight}px`;
          imgElement.className = "rounded-md border block";

          setUploadedImage(imgElement);

          // Append
          controlsDiv.appendChild(alignButton);
          controlsDiv.appendChild(removeButton);

          wrapperDiv.appendChild(controlsDiv);
          wrapperDiv.appendChild(alignMenu);
          wrapperDiv.appendChild(imgElement);

          parentWrapperDiv.appendChild(wrapperDiv);
          editorRef.current.appendChild(parentWrapperDiv);
        };

        tempImg.src = uploadedImageUrl;
      }
    };
    reader.readAsDataURL(file);
    event.target.value = null;
  }
};

// function for adding code box
  const handleCodeIconClick = () => {
    const newId = Date.now();

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);

    // Create wrapper span to hold the textarea + remove button
    const span = document.createElement('span');
    span.setAttribute('data-id', newId);
    span.className = 'relative inline-block';

    // Create the textarea element
    const textarea = document.createElement('textarea');
    textarea.placeholder = 'Write your code here...';
    textarea.className =
      ' inline-block align-middle w-[860px] max-w-full p-1 my-1 bg-gray-100 border border-gray-300 rounded-md resize-none outline-none';
    textarea.rows = 4;

    // Create the remove (X) button
    const removeBtn = document.createElement('button');
    removeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="absolute top-1 -right-1 h-4 w-4 text-red-500 hover:text-red-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>`;
    removeBtn.className = 'absolute top-1 right-1 z-10';
    removeBtn.onclick = () => {
      span.remove();
    };

    span.appendChild(textarea);
    span.appendChild(removeBtn);

    // Insert at cursor position
    range.deleteContents();
    range.insertNode(span);

    // Move the cursor after the inserted textarea
    range.setStartAfter(span);
    range.setEndAfter(span);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  // function for adding bullet points
  const addBulletPoint = () => {
  const editor = editorRef.current;
  if (!editor) return;

  editor.focus();

  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return;

  const range = selection.getRangeAt(0);

  // Create <ul><li> structure
  const ul = document.createElement("ul");
  ul.style.listStyleType = "disc"; // Optional styling
  ul.style.paddingLeft = "20px"; // Optional indentation

  const li = document.createElement("li");
  li.innerHTML = ""; // Placeholder text
  ul.appendChild(li);

  // Insert the bullet list
  range.deleteContents();
  range.insertNode(ul);

  // Move cursor inside <li> after the text
  const newRange = document.createRange();
  newRange.selectNodeContents(li);
  newRange.collapse(false);

  selection.removeAllRanges();
  selection.addRange(newRange);
};

// function for handling all actions and fetch api
  const handleAction = (action) => {
    const descriptionContent = editorRef.current.innerHTML;
    setDescription(descriptionContent);
    console.log("Action: Publish/View");
    console.log("Title: ", title);
    console.log("Keyword: ", keyword);
    console.log("Link: ", link);
    console.log("Selected Category: ", selectedCategory);
    console.log("Image URL: ", imageUrl);
    console.log("Text Color: ", textColor);
    console.log("Text Size: ", textSize);
    console.log("Code: ", code);
    console.log("Description: ", description);
    console.log("Thumbnail: ", thumbnail);
  };

  // function for changing thumbnail
  const handleThumbnailChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setThumbnail(imageUrl);
    }
  };

  // function for removing
  const removeThumbnail = () => {
    setThumbnail(null);
    if (thumbnailInputRef.current) {
      thumbnailInputRef.current.value = "";
    }
  };

  // function for adding keyword after pression enter
const handleEnterPress = (e) => {
    if (e.key === "Enter" && keyword.trim()) {
      e.preventDefault();
      if (!tags.includes(keyword.trim())) {
        setTags([...tags, keyword.trim()]);
      }
      setKeyword("");
    }
  };

  // funtion for removing tag
  const removeTag = (indexToRemove) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };


  // function for using heading tags
  const handleHeadingChange = (level) => {
  setCurrentHeading(level); // save it
  if (!editorRef.current) return;

  const selection = window.getSelection();
  if (!selection.rangeCount) return;

  const range = selection.getRangeAt(0);
  let parent = range.commonAncestorContainer;

  if (!editorRef.current.contains(parent)) return;

  if (parent.nodeType === Node.TEXT_NODE) {
    parent = parent.parentNode;
  }

  document.execCommand("formatBlock", false, `<${level}>`);
};
  
useEffect(() => {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      setTimeout(() => {
        document.execCommand("formatBlock", false, `<${currentHeading}>`);
      }, 0); // wait for the new line to be created
    }
  };

  const editor = editorRef.current;
  if (editor) {
    editor.addEventListener("keydown", handleKeyDown);
  }

  return () => {
    if (editor) {
      editor.removeEventListener("keydown", handleKeyDown);
    }
  };
}, [currentHeading]);



  return (
    <>
      <div className="w-full bg-white p-6 mb-5 rounded-md shadow-md border border-[#cccc]">
        {/* Categories */}
        <h2 className="text-black text-2xl font-semibold mb-5">Create Post</h2>
        {/* Input Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1 font-semibold">
              Select Category
            </label>
            <input
              type="text"
              placeholder="Select Category"
              onChange={(e) => setSelectedCategory(e.target.value)}
              value={selectedCategory}
              className="w-full p-2 border border-[#cccc] bg-[#D9D9D947] rounded-md text-gray-500 outline-none "
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1 font-semibold">
              Add Title
            </label>
            <input
              type="text"
              placeholder="Add Title"
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              className="w-full p-2 border border-[#cccc] bg-[#D9D9D947] rounded-md text-gray-500 outline-none "
            />
          </div>
          
          {/* tags for adding */}
          <div className="mb-4">
      <label className="block text-sm text-gray-600 mb-1 font-semibold">
        Meta Tags
      </label>
      <div className="bg-gray-100 p-2 rounded-md flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="bg-black text-white px-3 py-1 rounded flex items-center gap-1 text-sm"
          >
            {tag}
            <button
              onClick={() => removeTag(index)}
              className="text-black rounded-full w-4 h-4 flex items-center justify-center text-[20px] text-center cursor-pointer bg-white hover:bg-red-400"
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        onKeyDown={handleEnterPress}
        placeholder="Add Keyword"
        className="w-full mt-2 p-2 border border-[#ccc] bg-[#D9D9D947] rounded-md text-gray-700 outline-none"
      />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1 font-semibold">
              Create Link
            </label>
            <input
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="Create Link"
              className="w-full p-2 border border-[#cccc] bg-[#D9D9D947] rounded-md text-gray-500 outline-none "
            />
          </div>
        </div>

        {/* Description Editor */}
        <div className="mt-3   relative">
          <div className="p-2 flex space-x-3  text-gray-600 rounded-md flex-wrap">
            <select
              onChange={(e) => handleHeadingChange(e.target.value)}
               className="cursor-pointer bg-transparent border-none outline-none font-semibold text-lg w-12"
              >
                {['p','h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map(tag => (
                  <option key={tag} value={tag}>{tag.toUpperCase()}</option>
                ))}
            </select>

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

            <button
              className="cursor-pointer p-2 hover:text-blue-500"
              onClick={() => handleEditorAction("strikethrough")}
            >
              <FaStrikethrough />
            </button>

            {/* Decrease Text Size Button */}
            <div className="relative">
              {/* Font size button */}
              <button
                onClick={()=> {
                  setShowInput((prev) => !prev);
                  setShowColorPicker(false);
                }}
                className="p-2 cursor-pointer mt-[2px] flex items-center hover:text-blue-500"
              >
                <FaFont />
              </button>

              {/* Font size selector */}
              {showInput && (
                <div className="absolute top-7 -right-10 bg-white p-1 shadow-md rounded-md" onBlur={()=>setShowInput(false)}>
                  <select
                    value={textSize}
                    onChange={(e) => handleTextSizeChange(e.target.value)}
                    className="border border-gray-300 py-1 pl-2 w-18 outline-none rounded-md"
                  >
                    {[
                      ...[2, 4, 6, 8, 10, 12],
                      ...Array.from({ length: 17 }, (_, i) => i + 16)
                    ].map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Button to toggle color picker */}
            <div className="relative flex items-center">
              <button
                className="p-2 cursor-pointer hover:text-blue-500"
                onClick={() => {
                  setShowColorPicker((prev) => !prev);
                  setShowInput(false);
                  if (colorPickerRef.current) {
                    colorPickerRef.current.click();
                  }
                }}
              >
                <FaHighlighter />
              </button>

              {/* Color Picker Input (conditionally visible) */}
              {showColorPicker && (
                <div className="absolute top-7 -right-10 bg-white  shadow-md rounded-md" onBlur={()=>setShowColorPicker(false)}>
                  <input
                    type="color"
                    ref={colorPickerRef}
                    value={textColor}
                    onChange={handleColorChange}
                    className="border border-gray-300 py-1 pl-2 w-24 outline-none rounded-md"
                  />
                </div>
              )}
            </div>

            <button
                    className="p-2 cursor-pointer hover:text-blue-500"
                    onClick={ addBulletPoint}
                >
                    <FaListUl />
                </button>

            {/* Text Alignment */}
            <button
              className="p-2 cursor-pointer hover:text-blue-500"
              onClick={() => handleEditorAction("justifyLeft")}
            >
              <FaAlignLeft />
            </button>
            <button
              className="p-2 cursor-pointer hover:text-blue-500"
              onClick={() => handleEditorAction("justifyCenter")}
            >
              <FaAlignCenter />
            </button>
            <button
              className="p-2 cursor-pointer hover:text-blue-500"
              onClick={() => handleEditorAction("justifyRight")}
            >
              <FaAlignRight />
            </button>

            {/* Image Upload */}
            <button
              className="p-2 cursor-pointer hover:text-blue-500"
              onClick={() => fileInputRef.current.click()}
            >
              <FaImage />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            {/* Code Editor Toggle */}
            <button
              className="p-2 cursor-pointer hover:text-blue-500"
              onClick={handleCodeIconClick}
            >
              <FaCode />
            </button>
            
            {/* undo button */}
            <button
              className="p-2 cursor-pointer hover:text-blue-500"
              onClick={() => handleEditorAction("undo")}
            >
              <FaUndo />
            </button>
            {/* redo button */}
            <button
              className="p-2 cursor-pointer hover:text-blue-500"
              onClick={() => handleEditorAction("redo")}
            >
              <FaRedo />
            </button>

          </div>

          <label className=" mb-1 block font-semibold  text-gray-600 ">
            Add Description
          </label>

          <div className="border border-gray-300 rounded-md">
            <div
              ref={editorRef}
              contentEditable={true}
              className="w-full px-4 pt-3 editor-box min-h-[200px] max-h-[300px]  overflow-y-scroll  outline-none rounded-md resize-none overflow-hidden bg-[#D9D9D947] text-black"
              suppressContentEditableWarning={true}
            ></div>
            
          </div>
        </div>

        {/* Add Thumbnail */}
        <div className="mt-4 flex max-md:justify-center">
          <div
            onClick={() => !thumbnail && thumbnailInputRef.current.click()}
            className="w-full bg-black/80 h-48 rounded-2xl border-gray-400 flex flex-col justify-center items-center cursor-pointer relative"
          >
            {thumbnail ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={thumbnail}
                  alt="Thumbnail Preview"
                  className="w-full h-full object-cover rounded-2xl"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeThumbnail();
                  }}
                  className="absolute top-1 cursor-pointer right-1 bg-red-500 text-white rounded-full p-1 text-xs"
                >
                  <FaTimes />
                </button>
              </div>
            ) : (
              <>
                <div className="bg-white rounded-full w-15 h-15 items-center flex justify-center">
                    <FaPlus className="text-2xl text-black " />
                </div>
                <span className="text-sm text-white mt-2">
                  Add Thumbnail
                </span>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleThumbnailChange}
              ref={thumbnailInputRef}
              className="hidden"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col md:flex-row justify-end items-center gap-4">
          <select className="py-3 border border-gray-300 outline-none w-full md:w-[150px] rounded-md text-gray-600 text-sm bg-gray-100">
            <option value={"public"}>Public</option>
            <option value={"private"}>Private</option>
          </select>
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-3 w-full md:w-auto">
            <button
              onClick={handleAction}
              className="bg-[#96DD7C] text-white cursor-pointer font-semibold px-7 py-2 rounded-md text-[20px] w-full md:w-auto"
            >
              Publish
            </button>
            
          </div>
        </div>
      </div>
    </>
  );
}
