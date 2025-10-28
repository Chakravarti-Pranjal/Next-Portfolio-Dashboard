"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FiArrowRight } from "react-icons/fi";
import MyPosts from "./MyPosts";

const visitorsData = {
  daily: Array.from({ length: 7 }, (_, i) => ({
    name: `Day ${i + 1}`,
    visitors: Math.floor(Math.random() * 50000) + 10000,
  })),
  weekly: [
    { name: "Week 1", visitors: 50000 },
    { name: "Week 2", visitors: 60000 },
    { name: "Week 3", visitors: 75000 },
    { name: "Week 4", visitors: 68000 },
  ],
  monthly: [
    { name: "Jan", visitors: 200000 },
    { name: "Feb", visitors: 100000 },
    { name: "Mar", visitors: 150000 },
    { name: "Apr", visitors: 80000 },
    { name: "May", visitors: 120000 },
    { name: "Jun", visitors: 95000 },
    { name: "Jul", visitors: 160000 },
    { name: "Aug", visitors: 83234 },
    { name: "Sep", visitors: 220000 },
    { name: "Oct", visitors: 180000 },
    { name: "Nov", visitors: 170000 },
    { name: "Dec", visitors: 140000 },
  ],
};

const Charts = () => {
  const router = useRouter();
  const [selectedRange, setSelectedRange] = useState("daily");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [currentData, setCurrentData] = useState(visitorsData["daily"]);

  const handleRangeChange = (range) => {
    setSelectedRange(range);
    if (range !== "custom") {
      setCurrentData(visitorsData[range]);
    }
  };

  const countryVisitors = [
    { name: "Indonesia", visitors: 12 },
    { name: "Suriname", visitors: 8 },
    { name: "Bangladesh", visitors: 6 },
    { name: "Pakistan", visitors: 9 },
  ];

  const miniChartData = Array.from({ length: 20 }, () => ({
    value: Math.floor(Math.random() * 10) + 5,
  }));

  const handleCustomDateChange = () => {
    if (startDate && endDate) {
      const diffTime = Math.abs(endDate - startDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      const generatedData = Array.from({ length: diffDays }, (_, i) => ({
        name: `Day ${i + 1}`,
        visitors: Math.floor(Math.random() * 100000) + 50000,
      }));

      setCurrentData(generatedData);
    }
  };

  return (
    <div className="grid grid-cols-1  max-xl:gap-3 xl:gap-6">
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-md md:col-span-3">
        <div className="flex flex-wrap justify-between items-center">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-black ">Visitors</h2>
            <p className="text-gray-500 text-sm">Total: 45,779</p>
          </div>
          <div className="flex gap-2 flex-wrap max-md:mb-3">
            {["daily", "weekly", "monthly", "custom"].map((range) => (
              <button
                key={range}
                className={`px-3 py-1 text-sm border cursor-pointer rounded ${
                  selectedRange === range
                    ? "bg-green-50 text-[#217900]"
                    : "text-gray-600"
                }`}
                onClick={() => handleRangeChange(range)}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Show date pickers only when "Custom" is selected */}
        {selectedRange === "custom" && (
          <div className="flex gap-3 mt-3 mb-5 max-md:flex-col">
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              selectsStart
              startDate={startDate}
              endDate={endDate}
              className="border p-1 rounded"
              placeholderText="Start Date"
            />
            <DatePicker
              selected={endDate}
              onChange={(date) => setEndDate(date)}
              selectsEnd
              startDate={startDate}
              endDate={endDate}
              className="border p-1 rounded"
              placeholderText="End Date"
            />
            <button
              className="px-4 py-1 bg-blue-500 text-white rounded"
              onClick={handleCustomDateChange}
            >
              Generate
            </button>
          </div>
        )}

        {/* Graph remains visible and updates only when data changes */}
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={currentData}>
            <defs>
              <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="50%" stopColor="#96DD7C94" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#AAFF8B00" stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis dataKey="name" tick={{ fill: "#96DD7C" }} />
            <YAxis tick={{ fill: "#96DD7C" }} />
            <Tooltip
                contentStyle={{
                    borderColor: "#96DD7C",
                    borderWidth: 2,
                    borderStyle: "solid",
                    borderRadius: "6px",
                    backgroundColor: "#fff",
                }}
                labelStyle={{ color: "#96DD7C" }}
                itemStyle={{ color: "#96DD7C" }}
            />

            <Area
              type="monotone"
              dataKey="visitors"
              stroke="#96DD7C"
              strokeWidth={3}
              fill="url(#colorVisitors)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-5 items-start">
        {/* Sidebar Visitor Stats */}
       <div className="bg-[#1e1e1e] p-4 rounded-md border border-blue-400 text-white w-full ">
  <div className="flex flex-row items-start justify-between gap-4">
    {/* Left Section */}
    <div className="flex-1">
      {/* Mini Bar Chart */}
      <div className="mb-2">
        <ResponsiveContainer width="100%" height={50}>
          <BarChart data={miniChartData}>
            <Bar dataKey="value" fill="#96DD7C" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm text-gray-300 mb-1">Visitor in last 30 Minutes</p>
      <h1 className="text-4xl font-bold text-white">40</h1>
      <p className="text-sm text-green-400 mt-1">+2 Visitors Per minutes</p>
    </div>

    {/* Vertical Divider */}
    <div className="w-px bg-gray-600 h-full mx-2"></div>

    {/* Right Section - Country Visitors */}
    <div className="flex-1">
      <div className="flex justify-between text-sm font-semibold text-green-400 mb-2">
        <span>Country</span>
        <span>Visitors</span>
      </div>
      <div className="text-sm space-y-1">
        {countryVisitors.map((country, index) => (
          <div key={index} className="flex justify-between text-white">
            <span>{country.name}</span>
            <span>{country.visitors}</span>
          </div>
        ))}
      </div>
    </div>
  </div>

  {/* More Button */}
  <div className="flex justify-end mt-4">
    <button
      onClick={() => router.push("/dashboard/visits")}
      className="text-blue-400 hover:text-blue-300 text-sm font-semibold flex items-center"
    >
      More
      <FiArrowRight className="ml-1" />
    </button>
  </div>
       </div>

       {/* My posts component */}
       <MyPosts />
      </div>

    </div>
  );
};

export default Charts;
