// import React from "react";
// import { useSelector } from "react-redux";
// import { Link } from "react-router-dom";

// const AdminProtected = ({ compo }) => {
//     const { admin } = useSelector((state) => state.adminauth);

//     return (
//         <>
//             {admin ? (
//                 <>{compo}</>
//             ) : (
//                 <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
//                     <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md text-center border border-gray-200">
//                         <h1 className="text-2xl font-bold text-red-600 mb-4">
//                             Admin Not Logged In
//                         </h1>
//                         <p className="text-gray-600 mb-6">
//                             Please login to access the <span className="font-semibold">Admin Dashboard</span> 👎
//                         </p>
//                         <Link
//                             to="/login"
//                             className="inline-block bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium px-6 py-2 rounded-lg shadow hover:scale-105 transform transition"
//                         >
//                             Login
//                         </Link>
//                     </div>
//                 </div>
//             )}
//         </>
//     );
// };

// export default AdminProtected;





import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const AdminProtected = ({ compo }) => {
    const { admin } = useSelector((state) => state.adminauth);

    // ✅ जर admin logged in नसेल तर login page वर redirect करा
    if (!admin) {
        return <Navigate to="/login" replace />;
    }

    // logged in असल्यास component render करा
    return <>{compo}</>;
};

export default AdminProtected;
