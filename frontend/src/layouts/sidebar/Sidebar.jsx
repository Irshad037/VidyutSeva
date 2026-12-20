
import React from "react";
import { navItems } from "./navItems";
import { NavLink } from "react-router-dom";
import { ChevronDown, LogOut } from "lucide-react";

import logo from "../../assets/logo/logo6.png";
import { useLogout } from "../../hooks/auth/useLogout";
import { useAuth } from "../../hooks/auth/useAuth";

const Sidebar = ({ isOpen, toggleSidebar }) => {

    const logoutMutation = useLogout();
 
     const { data, isPending } = useAuth();
       const currRole = data?.user.role;

    const handleLogout = () => {
        logoutMutation.mutate();
    };

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 lg:hidden"
                    onClick={toggleSidebar}
                />
            )}

            <aside
                className={`fixed top-0 left-0 h-screen z-40 transition-transform duration-300 fontcorm
                ${isOpen
                    ? "translate-x-0"
                    : "-translate-x-[110%] md:translate-x-0"
                }`}
            >
                <div className="h-full w-50 lg:w-72 bg-[#fffef6] border border-[#dacbe1] flex flex-col">

                    {/* Logo */}
                    <div className="flex flex-col items-center">
                        <img
                            src={logo}
                            alt="Vidyut Seva"
                            className="w-40 lg:w-56 object-contain"
                        />
                    </div>

                    {/* Navigation */}
                    <nav className="mt-5 px-5 flex-1">
                        <ul className="space-y-5">
                            {navItems
                                .filter(
                                    item =>
                                        item.role === currRole ||
                                        item.role === "common"
                                )
                                .map((item) => (
                                    <li key={item.path}>
                                        <NavLink
                                            to={item.path}
                                            onClick={() => {
                                                if (window.innerWidth < 768) {
                                                    toggleSidebar();
                                                }
                                            }}
                                        >
                                            {({ isActive }) => (
                                                <div
                                                    className={`flex items-center justify-between rounded-2xl px-4 py-3 border-y border-transparent transition-all duration-300
                                                    ${isActive
                                                        ? "bg-[#61197b] text-white"
                                                        : "hover:bg-[#7b3097] hover:text-white"
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <div
                                                            className={`w-7 h-7 flex items-center justify-center rounded-lg
                                                            ${isActive
                                                                ? "bg-[#f3eee1] text-[#61197b]"
                                                                : "bg-[#61197b] text-white"
                                                            }`}
                                                        >
                                                            {item.icon}
                                                        </div>

                                                        <span className="text-[14px] lg:text-[18px] font-medium">
                                                            {item.label}
                                                        </span>
                                                    </div>

                                                    {item.children && (
                                                        <ChevronDown size={18} />
                                                    )}
                                                </div>
                                            )}
                                        </NavLink>
                                    </li>
                                ))}
                        </ul>
                    </nav>

                    {/* Logout */}
                    <div className="px-5 pb-6 mt-auto">

                        <button
                            onClick={handleLogout}
                            disabled={logoutMutation.isPending}
                            className="cursor-pointer  w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-purple-700 font-semibold bg-[#FFFEF6] border border-[#D8C6E4] hover:bg-red-50 transition-all duration-300 disabled:opacity-50"
                        >
                            <LogOut size={20} />

                            <span className="text-[14px] lg:text-[18px]">
                                {logoutMutation.isPending
                                    ? "Logging out..."
                                    : "Logout"}
                            </span>
                        </button>

                        {logoutMutation.isError && (
                            <p className="text-xs text-red-500 mt-2">
                                {logoutMutation.error?.response?.data?.error ||
                                    "Logout failed. Please try again."}
                            </p>
                        )}
                    </div>

                </div>
            </aside>
        </>
    );
};

export default Sidebar;
