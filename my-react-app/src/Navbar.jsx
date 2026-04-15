
import { Search, Heart, Settings, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <div className="w-full shadow-sm border-b bg-white">
      {/* Top bar */}
      <div className="flex justify-between items-center px-6 py-2 text-sm text-gray-500">
        <div>English ▾</div>
        <div className="flex gap-6">
          <span>Home</span>
          <span>Course Formats</span>
          <span>Courses</span>
          <span>Demos</span>
        </div>
      </div>

      {/* Main navbar */}
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white font-bold px-3 py-2 rounded">
            MS
          </div>
          <h1 className="text-xl font-bold text-gray-800">
            MASTER<span className="font-light">STUDY</span>
          </h1>
        </div>

        {/* Search */}
        <div className="flex items-center w-1/3 border rounded overflow-hidden">
          <input
            type="text"
            placeholder="Search courses"
            className="flex-1 px-3 py-2 outline-none"
          />
          <button className="bg-blue-500 text-white px-4 py-2">
            <Search size={18} />
          </button>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-6">
          <span className="text-gray-600">Become an Instructor</span>
          <span className="text-gray-600">For Enterprise</span>

          {/* User button */}
          <button className="bg-blue-500 text-white px-4 py-2 rounded-full">
            Hey, Demo Instructor
          </button>

          <Heart className="text-gray-600 cursor-pointer" />
          <Settings className="text-gray-600 cursor-pointer" />
        </div>
        
      </div>
    </div>
  );
}
