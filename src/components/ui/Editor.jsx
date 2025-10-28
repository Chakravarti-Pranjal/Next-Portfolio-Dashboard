import React, { useRef, useEffect, useState } from "react";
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
  FaListUl,
} from "react-icons/fa";

export default function EditorTools({
  editorRef,
  currentHeading,
  setCurrentHeading,
  setDescription,
}) {
  const fileInputRef = useRef(null);
  const colorPickerRef = useRef(null);
  const [textColor, setTextColor] = useState("#000000");
  const [textSize, setTextSize] = useState("22");
  const [showInput, setShowInput] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [imageSize, setImageSize] = useState({ width: 200, height: 200 });
  const [uploadedImage, setUploadedImage] = useState(null);

  // Handle editor actions like bold, italic, etc.
  const handleEditorAction = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  // Handle text size changes
  const handleTextSizeChange = (size) => {
    if (!editorRef.current) return;

    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    let parent = range.commonAncestorContainer;

    if (!editorRef.current.contains(parent)) return;

    while (parent && parent !== editorRef.current) {
      if (
        parent.nodeType === 1 &&
        (parent.tagName === "P" || parent.tagName === "SPAN")
      ) {
        parent.style.fontSize = `${size}px`;
        setTextSize(size);
        return;
      }
      parent = parent.parentNode;
    }

    const p = document.createElement("p");
    p.style.fontSize = `${size}px`;
    p.appendChild(range.extractContents());
    range.insertNode(p);
    setTextSize(size);
  };

  // Handle color changes
  const handleColorChange = (e) => {
    const color = e.target.value;
    setTextColor(color);
    document.execCommand("foreColor", false, color);
  };

  // Handle heading changes
  const handleHeadingChange = (level) => {
    setCurrentHeading(level);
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

  // Add bullet points
  const addBulletPoint = () => {
    const editor = editorRef.current;
    if (!editor) return;

    editor.focus();

    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    const range = selection.getRangeAt(0);

    const ul = document.createElement("ul");
    ul.style.listStyleType = "disc";
    ul.style.paddingLeft = "20px";

    const li = document.createElement("li");
    li.innerHTML = "";
    ul.appendChild(li);

    range.deleteContents();
    range.insertNode(ul);

    const newRange = document.createRange();
    newRange.selectNodeContents(li);
    newRange.collapse(false);

    selection.removeAllRanges();
    selection.addRange(newRange);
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

  // Handle image uploads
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
          controlsDiv.className = "flex items-center gap-2 bg-white p-1  ";

          // Width Input
          const widthInput = document.createElement("input");
          widthInput.type = "number";
          widthInput.value = naturalWidth;
          widthInput.className = "border border-gray-400 px-2 py-1 text-sm w-[60px] rounded outline-none";
          widthInput.oninput = (e) => {
            const newWidth = e.target.value;
            imgElement.style.width = `${newWidth}px`;
            setImageSize((prev) => ({ ...prev, width: Number(newWidth) }));
          };

          // Height Input
          const heightInput = document.createElement("input");
          heightInput.type = "number";
          heightInput.value = naturalHeight;
          heightInput.className = "border border-gray-400 px-2 py-1 text-sm w-[60px] rounded outline-none";
          heightInput.oninput = (e) => {
            const newHeight = e.target.value;
            imgElement.style.height = `${newHeight}px`;
            setImageSize((prev) => ({ ...prev, height: Number(newHeight) }));
          };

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
          controlsDiv.appendChild(widthInput);
          controlsDiv.appendChild(heightInput);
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
}


  // Add event listener for Enter key to apply heading
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Enter") {
        setTimeout(() => {
          document.execCommand("formatBlock", false, `<${currentHeading}>`);
        }, 0);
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
    <div className="mt-3 relative">
      {/* Toolbar */}
      <div className="p-2 flex space-x-3 text-gray-600 rounded-md flex-wrap">
        {/* Heading Selector */}
        <select
          onChange={(e) => handleHeadingChange(e.target.value)}
          className="cursor-pointer bg-transparent border-none outline-none font-semibold text-lg w-12"
        >
          {["p", "h1", "h2", "h3", "h4", "h5", "h6"].map((tag) => (
            <option key={tag} value={tag}>
              {tag.toUpperCase()}
            </option>
          ))}
        </select>

        {/* Formatting Buttons */}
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
          className="p-2 cursor-pointer hover:text-blue-500"
          onClick={() => handleEditorAction("strikethrough")}
        >
          <FaStrikethrough />
        </button>

        {/* Font Size Selector */}
        <div className="relative">
          <button
            onClick={() => {
              setShowInput((prev) => !prev);
              setShowColorPicker(false);
            }}
            className="p-2 cursor-pointer mt-[2px] flex items-center hover:text-blue-500"
          >
            <FaFont />
          </button>
          {showInput && (
            <div
              className="absolute top-7 -right-10 bg-white p-1 shadow-md rounded-md"
              onBlur={() => setShowInput(false)}
            >
              <select
                value={textSize}
                onChange={(e) => handleTextSizeChange(e.target.value)}
                className="border border-gray-300 py-1 pl-2 w-18 outline-none rounded-md"
              >
                {[
                  ...[2, 4, 6, 8, 10, 12],
                  ...Array.from({ length: 17 }, (_, i) => i + 16),
                ].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Color Picker */}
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
          {showColorPicker && (
            <div
              className="absolute top-7 -right-10 bg-white shadow-md rounded-md"
              onBlur={() => setShowColorPicker(false)}
            >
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

        {/* Bullet Points */}
        <button
          className="p-2 cursor-pointer hover:text-blue-500"
          onClick={addBulletPoint}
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

        <button
          className="p-2 cursor-pointer hover:text-blue-500"
          onClick={handleCodeIconClick}
        >
          <FaCode />
        </button>

        {/* Undo/Redo */}
        <button
          className="p-2 cursor-pointer hover:text-blue-500"
          onClick={() => handleEditorAction("undo")}
        >
          <FaUndo />
        </button>
        <button
          className="p-2 cursor-pointer hover:text-blue-500"
          onClick={() => handleEditorAction("redo")}
        >
          <FaRedo />
        </button>
      </div>

      {/* Editor Box */}
      <label className="font-inter mb-2 block font-semibold text-gray-600">
        Add Description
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