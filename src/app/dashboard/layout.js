"use client";
import { useEffect, useState, useRef } from "react";
import TopBar from "@/components/ui/TopBar";
import Sidebar from "@/components/ui/Sidebar";

export default function DashboardLayout({ children }) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const sidebarRef = useRef();

  const handleOutsideClick = (e) => {
    if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
      setIsMobileSidebarOpen(false);
    }
  };

  useEffect(() => {
    if (isMobileSidebarOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    } else {
      document.removeEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isMobileSidebarOpen]);

  return (
    <div className="flex bg-[#f6f6f6] min-h-screen raleway relative">
      {/* Sidebar */}
      <Sidebar
        isMobileSidebarOpen={isMobileSidebarOpen}
        closeSidebar={() => setIsMobileSidebarOpen(false)}
        sidebarRef={sidebarRef}
      />

      

      {/* Main Section */}
      <div className="flex flex-col w-full md:py-4 p-2 md:px-6 z-40">
        <TopBar toggleSidebar={() => setIsMobileSidebarOpen((prev) => !prev)} />
        <div className="py-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
