
// import React, { useState } from "react";
// import {
//     useGetAdminDataQuery,
//     useLogoutAdminMutation,
// } from "../../redux/apis/adminApi";
// import { FiLogOut, FiUser } from "react-icons/fi";
// import { Link } from "react-router-dom";

// const AdminNavbar = () => {
//     const { data } = useGetAdminDataQuery();
//     const [logout] = useLogoutAdminMutation();
//     const [open, setOpen] = useState(false);

//     return (
//         <div className="navbar bg-gradient-to-r from-slate-900 to-indigo-800 shadow-sm px-4 relative">
//             {/* Left side */}
//             <div className="navbar-start flex items-center gap-2">
//                 {/* Drawer toggle for small screens */}
//                 <label
//                     htmlFor="my-drawer-2"
//                     className="btn btn-ghost text-white lg:hidden"
//                 >
//                     ☰
//                 </label>
//                 <span className="text-lg sm:text-xl font-semibold text-cyan-500">
//                     Admin Dashboard
//                 </span>
//             </div>

//             {/* Right side */}
//             <div className="navbar-end flex items-center gap-4">
//                 {/* Profile Dropdown */}
//                 <div className="relative">
//                     <button
//                         onClick={() => setOpen(!open)}
//                         className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-3 py-1.5 rounded-2xl shadow-md"
//                     >
//                         {data?.image && (
//                             <img
//                                 src={data.image}
//                                 alt="Admin"
//                                 className="w-8 h-8 rounded-full border-2 border-white object-cover"
//                             />
//                         )}
//                         <span className="font-semibold text-sm sm:text-base">
//                             {data?.name}
//                         </span>
//                     </button>

//                     {open && (
//                         <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg overflow-hidden z-50">
//                             <Link to="/admin/adminprofile"
//                                 className="flex items-center w-full px-4 py-2 bg-gradient-to-r from-slate-700 to-indigo-600 text-white  hover:bg-gray-100 gap-2"
//                             >
//                                 <FiUser size={16} /> Profile
//                             </Link>
//                             <button
//                                 onClick={() => logout()}
//                                 className="flex items-center w-full px-4 py-2 bg-gradient-to-r from-slate-700 to-indigo-600 text-white  hover:bg-red-100 gap-2"
//                             >
//                                 <FiLogOut size={16} /> Logout
//                             </button>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default AdminNavbar;


