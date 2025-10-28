import Image from "next/image";
import { FiBell, FiMenu, FiSettings } from "react-icons/fi";
import { IoLogOutOutline } from "react-icons/io5";

export default function TopBar({toggleSidebar}) {

  const currentTime = new Date().toLocaleString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  });

  return (
    <div className="flex  sm:flex-row justify-between items-center bg-white shadow sm:px-4 p-2 rounded-xl w-full">
      
      {/* Time */}
      <div className="flex gap-2 text-gray-800 items-center">
        <FiMenu className="sm:hidden text-xl cursor-pointer" onClick={toggleSidebar} />  
        <p className="text-sm ">{currentTime}</p>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-between sm:justify-end gap-3">
        
        {/* User Info */}
        <div className="flex items-center gap-2">
          <Image
            src="/assets/user.svg" // replace with actual image
            alt="User"
            width={30}
            height={30}
            className="rounded-full object-cover"
          />
          <div className="text-sm leading-tight hidden sm:block border-r pr-4">
            <p className="font-semibold text-black text-sm">Ajaay Bhuuker</p>
            <p className="text-green-500 text-xs">Admin</p>
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 text-lg text-gray-700">
          <FiBell className="cursor-pointer hover:text-black" />
          <FiSettings className="cursor-pointer hover:text-black" />
          <IoLogOutOutline className="cursor-pointer hover:text-black" />
        </div>
      </div>
    </div>
  );
}
