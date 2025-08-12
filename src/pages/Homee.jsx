import React from "react";
import { FaBrain, FaChartBar, FaUserFriends } from "react-icons/fa";
import { MdInsights } from "react-icons/md";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-purple-50 py-16 px-4">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto">
        {/* Logo / Icon */}
        <div className="inline-flex items-center justify-center bg-gradient-to-tr from-purple-500 to-blue-500 p-4 rounded-2xl shadow-lg mb-4">
          <FaBrain className="text-white text-4xl" />
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          Feedback Platform
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Share your experience and help us improve with{" "}
          <span className="text-blue-600 font-medium">
            AI-powered sentiment analysis
          </span>
        </p>
      </div>

      {/* Features Section */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {/* Smart Analysis */}
        <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-green-400 to-teal-500 mb-4">
            <MdInsights className="text-white text-2xl" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800">
            Smart Analysis
          </h3>
          <p className="mt-2 text-gray-600 text-sm">
            AI analyzes sentiment and provides detailed insights
          </p>
        </div>

        {/* User Friendly */}
        <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-pink-400 to-purple-500 mb-4">
            <FaUserFriends className="text-white text-2xl" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800">
            User Friendly
          </h3>
          <p className="mt-2 text-gray-600 text-sm">
            Simple interface for easy feedback submission
          </p>
        </div>

        {/* Rich Analytics */}
        <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-orange-400 to-red-500 mb-4">
            <FaChartBar className="text-white text-2xl" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800">
            Rich Analytics
          </h3>
          <p className="mt-2 text-gray-600 text-sm">
            Comprehensive dashboard with detailed metrics
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
