

import React, { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaUserShield, FaPlusCircle, FaTicketAlt, FaCalendarAlt, FaBars, FaSignOutAlt } from "react-icons/fa";
import { useGetAdminDataQuery, useLogoutAdminMutation } from "../../redux/apis/adminApi";

const AdminSideBar = () => {
    const { data } = useGetAdminDataQuery()
    const [adminlogout] = useLogoutAdminMutation()
    const drawerToggleRef = useRef(null);

    const location = useLocation();
    const [activePath, setActivePath] = useState(location.pathname);

    const AdminInfo = () => (
        <div className="flex items-center gap-3 p-4 hover:bg-[#3A5D23] text-white">
            <img
                src={data?.image || "https://via.placeholder.com/50"}
                alt="admin"
                className="w-12 h-12 rounded-full border-2 border-white object-cover"
            />
            <div className="flex-1">
                <h2 className="font-semibold">{data?.name || "Loading..."}</h2>
            </div>
        </div>
    );

    const closeDrawer = (path) => {
        setActivePath(path);
        if (drawerToggleRef.current) drawerToggleRef.current.checked = false;
    };

    const links = [
        { to: "/admin/bookinglist", label: "Dashboard", icon: <FaTicketAlt size={18} className="text-pink-400" /> },
        { to: "/admin/adminprofile", label: "Admin-profile", icon: <FaUserShield size={18} className="text-yellow-400" /> },
        { to: "/admin/addevnt", label: "Event-Add", icon: <FaPlusCircle size={18} className="text-green-400" /> },
        { to: "/admin/myevent", label: "My-event-list", icon: <FaCalendarAlt size={18} className="text-orange-400" /> },
    ];

    return (
        <div className="drawer lg:drawer-open">
            <input ref={drawerToggleRef} id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col">
                <div className="lg:hidden fixed top-2 left-2 z-50">
                    <label htmlFor="my-drawer-2" className="btn btn-ghost text-xl">
                        <FaBars />
                    </label>
                </div>
            </div>

            <div className="drawer-side">
                <label htmlFor="my-drawer-2" className="drawer-overlay"></label>

                <div className="w-60 h-screen flex flex-col bg-[#3b4f71] text-white font-semibold overflow-y-auto">
                    <AdminInfo />

                    <ul className="menu flex-1 p-4 gap-2">
                        {links.map((link) => {
                            const isActive = activePath === link.to;
                            return (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        onClick={() => closeDrawer(link.to)}
                                        className={`flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-300
                  ${isActive ? "bg-[#334155]" : "hover:bg-[#475569]"}`}
                                    >
                                        <div className="flex items-center gap-3">
                                            {link.icon}
                                            <span>{link.label}</span>
                                        </div>
                                        {isActive && (
                                            <span className="block h-0.5 w-4 bg-blue-400 rounded-full mt-1 mx-auto"></span>
                                        )}
                                    </Link>
                                </li>

                            )
                        })}

                        <li>
                            <button
                                onClick={adminlogout}
                                className="flex items-center gap-3 px-3 py-2 rounded-lg text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 w-full"
                            >
                                <FaSignOutAlt size={18} />
                                <span>Logout</span>
                            </button>
                        </li>

                    </ul>


                </div>


            </div>
        </div>
    );
};

export default AdminSideBar





