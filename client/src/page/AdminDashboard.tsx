import { PiChalkboardTeacherFill } from "react-icons/pi";
import { AiOutlineBarChart } from "react-icons/ai";
import { PiStudentFill } from "react-icons/pi";
import { LuBookOpenText } from "react-icons/lu";
import { FaRegClock } from "react-icons/fa";
import { SiGoogleclassroom } from "react-icons/si";
import { TbFolderQuestion } from "react-icons/tb";
import { PiExam } from "react-icons/pi";
import { Outlet, NavLink } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa"
import { useState } from "react";

export default function AdminDashboard() {
  const sidebarItemCls = ({ isActive }: { isActive: boolean }) =>
    `flex items-center w-full px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-100 cursor-pointer
     ${
       isActive
       //  ?
       //  "bg-[#D7EDFF] text-blue-0 border-blue-700"
       //  :
       //  "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
     }`;
  const [openLogout, setOpenLogout] = useState(false);
  const handleLogout = () => {
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen bg-slate-100 text-slate-900 p-1">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 p-4 flex flex-col">
        {/* Logo */}
        <div className="flex items-center mb-6">
          <img
            src="https://lms.mankai.edu.vn/assets/logoMankai-BAUk9hXJ.png"
            alt="anh-loi"
          />
        </div>

        {/* Nav */}
        <div className="space-y-1">
          {/* Tổng quan */}
          <NavLink to="" className={sidebarItemCls}>
            <AiOutlineBarChart className=" text-2xl" />
            <span className="flex-1 text-left mx-2 font-medium text-[18px]">
              Tổng quan
            </span>
          </NavLink>

          {/* Quản lý giảng viên */}
          <NavLink to="" className={sidebarItemCls}>
            <PiChalkboardTeacherFill className="text-2xl" />
            <span className="flex-1 text-left mx-2 font-medium text-[18px]">
              Quản lý giảng viên
            </span>
          </NavLink>

          {/* Quản lý học viên */}
          <NavLink to="" className={sidebarItemCls}>
            <PiStudentFill className=" text-2xl" />
            <span className="flex-1 text-left mx-2 font-medium text-[18px]">
              Quản lý học viên
            </span>
          </NavLink>

          {/* Quản lý khóa học */}
          <NavLink to="" className={sidebarItemCls}>
            <LuBookOpenText className=" text-2xl" />
            <span className="flex-1 text-left mx-2 font-medium text-[18px]">
              Quản lý khóa học
            </span>
          </NavLink>

          {/* Quản lý ca học */}
          <NavLink to="" className={sidebarItemCls}>
            <FaRegClock className=" text-2xl" />
            <span className="flex-1 text-left mx-2 font-medium text-[18px]">
              Quản lý ca học
            </span>
          </NavLink>

          {/* Quản lý lớp học */}
          <NavLink to="" className={sidebarItemCls}>
            <SiGoogleclassroom className=" text-2xl" />
            <span className="flex-1 text-left mx-2 font-medium text-[18px]">
              Quản lý lớp học
            </span>
          </NavLink>

          {/* Quản lý ngân hàng câu hỏi */}
          <NavLink to="" className={sidebarItemCls}>
            <TbFolderQuestion className=" text-2xl" />
            <span className="flex-1 text-left mx-2 font-medium text-[18px]">
              Quản lý ngân hàng câu hỏi
            </span>
          </NavLink>

          {/* Quản lý bài thi */}
          <NavLink to="" className={sidebarItemCls}>
            <PiExam className=" text-2xl" />
            <span className="flex-1 text-left mx-2 font-medium text-[18px]">
              Quản lý bài thi
            </span>
          </NavLink>
        </div>
      </aside>

      {/* Main Conten */}
      <div className="flex-1 flex flex-col px-1">
        {/* Header */}
        <header className="flex items-center justify-between mb-2 bg-white p-4">
          <h1 className="text-2xl font-semibold"></h1>

          <div className="flex items-center space-x-5">
            <div className="text-[18px]">Chào, Tên (Role)</div>
            {/* User Dropdown */}
            <div className="relative">
              <button
                onClick={() => setOpenLogout(!openLogout)}
                className="flex items-center"
              >
                <FaUserCircle className="text-2xl cursor-pointer" />
              </button>

              {openLogout && (
                <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-md shadow-md w-40 z-50">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50"
                  >
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-6 bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
