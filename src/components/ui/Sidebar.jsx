"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const menuItems = [
    {
       name: "Dashboard", 
       icon: "/icons/dashboard2.svg", 
       icon2: '/icons/dashboard.svg', 
       path: "/dashboard" 
      },
      {
      name: "Create Post ",
      icon: "/icons/post.svg",
      icon2: '/icons/post2.svg',
      path: "/dashboard/create-post",
    },
      {
      name: "All Posts ",
      icon: "/icons/post.svg",
      icon2: '/icons/post2.svg',
      path: "/dashboard/all-posts",
    },
      {
      name: "Contact ",
      icon: "/icons/post.svg",
      icon2: '/icons/post2.svg',
      path: "/dashboard/contacts",
    },
      {
      name: "Setting ",
      icon: "/icons/post.svg",
      icon2: '/icons/post2.svg',
      path: "/dashboard/setting",
    },
      {
      name: "Projects ",
      icon: "/icons/post.svg",
      icon2: '/icons/post2.svg',
      path: "/dashboard/projects",
    },
    {
      name: "Service Page",
      icon: '/icons/service.svg',
      icon2: "/icons/service2.svg",
      path: "/dashboard/services",
    },
    {
      name: "Category",
      icon: '/icons/service.svg',
      icon2: "/icons/service2.svg",
      path: "/dashboard/category",
    },
    {
      name: "Testimonial",
      icon: '/icons/service.svg',
      icon2: "/icons/service2.svg",
      path: "/dashboard/testimonials",
    },
    {
      name: "Comment",
      icon: "/icons/comment.svg",
      icon2: '/icons/comment2.svg',
      path: "/dashboard/comments",
    },
    {
      name: "Newsletter",
      icon: "/icons/news.svg",
      icon2: '/icons/news1.svg',
      path: "/dashboard/news-letter",
    },
    {
      name: "Visitor Counts",
      icon: "/icons/views.svg",
      icon2: '/icons/view2.svg',
      path: "/dashboard/visits",
    },
    {
      name: "Jobs",
      icon: "/icons/job-icon.svg",
      icon2: '/icons/view2.svg',
      path: "/dashboard/all-jobs",
    },
  ];


const Sidebar = ({ isMobileSidebarOpen, closeSidebar, sidebarRef }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState("Dashboard");

  const isMobile = typeof window !== "undefined" && window.innerWidth < 1280;

  return (
    <div
      ref={sidebarRef}
      className={`${
        isMobileSidebarOpen ? "fixed left-0 top-0 z-[99] " : "hidden lg:block"
      } lg:relative  bg-black text-white shadow-lg border-r border-gray-200 py-8 transition-all duration-500 ${
        isOpen ? (isMobileSidebarOpen ? "w-[250px]" : "w-[350px]") : "w-16"
      } `}
    >
      {/* Sidebar Header */}
      <div className="flex px-4 pb-5">
        {isOpen && <h1 className="text-4xl font-semibold text-white pl-5">Logo</h1>}
      </div>

      {/* Sidebar Menu */}
      <nav className={`mt-4 ${isOpen && "px-6"}`}>
        {menuItems.map((item, index) => (
          <Link
            href={item.path}
            key={index}
            onClick={() => {
              setIsSearchOpen(item.name);
              closeSidebar(); 
            }}
            className={`flex items-center px-4 py-3 font-inter mt-3 text-white hover:bg-white hover:text-black rounded-lg cursor-pointer ${
              isOpen ? "gap-3" : "justify-center"
            } ${
              isSearchOpen === item.name
                ? "bg-white text-black"
                : "text-white hover:bg-white hover:text-black"
            }`}
          >
            <Image
              src={isSearchOpen === item.name ? item.icon2 : item.icon}
              alt={item.name}
              width={25}
              height={25}
            />
            {isOpen && (
              <p
                className={` text-[18px] ${
                  isSearchOpen === item.name ? "text-black font-semibold" : ""
                }`}
              >
                {item.name}
              </p>
            )}
          </Link>
        ))}
      </nav>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-3 top-23 bg-[#0f0000] rounded-full w-[28px] h-[28px] flex justify-center items-center cursor-pointer shadow-md transition"
      >
        <Image
          src={
            isOpen ? "/icons/rightIcon.png" : "/icons/rightIconSlider.png"
          }
          alt="Toggle"
          width={22}
          height={22}
        />
      </button>
    </div>
  );
};

export default Sidebar;

