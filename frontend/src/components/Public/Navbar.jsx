// import React from 'react'
// import { Link } from 'react-router-dom'

// const Navbar = () => {
//     return (
//         <>
//             <div className="navbar shadow-sm bg-black text-white">
//                 <div className="navbar-start">
//                     <div className="dropdown">
//                         <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//                             <svg xmlns="http://www.w3.org/2000/svg"
//                                 className="h-6 w-6"
//                                 fill="none"
//                                 viewBox="0 0 24 24"
//                                 stroke="currentColor">
//                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
//                                     d="M4 6h16M4 12h16M4 18h16" />
//                             </svg>
//                         </div>
//                         <ul
//                             tabIndex={0}
//                             className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 text-black">
//                             <li><a>Live Streams</a></li>
//                             <li><Link to="allevents">Event</Link></li>
//                             <li><Link to="aboutus">About_Us</Link></li>
//                             <li><Link to="contactus">Contact_US</Link></li>
//                             {/* <li><a>Festivals</a></li> */}
//                         </ul>
//                     </div>

//                     <Link to="/" className="text-2xl font-bold tracking-wide ps-2">MOSHING.</Link>
//                 </div>

//                 <div className="navbar-center hidden lg:flex">
//                     <ul className="menu menu-horizontal px-1 gap-8">
//                         <li><a>Live Streams</a></li>
//                         <li><Link to="allevents">Event</Link></li>
//                         <li><Link to="aboutus">About_Us</Link></li>
//                         <li><Link to="contactus">Contact_US</Link></li>
//                         {/* <li><a>Festivals</a></li> */}
//                     </ul>
//                 </div>

//                 <div className="navbar-end">
//                     <Link to="/customerlogin" className="btn bg-purple-600 border-none text-white rounded-lg px-6 hover:bg-purple-700">
//                         Sign up
//                     </Link>
//                 </div>
//             </div>
//         </>
//     )
// }

// export default Navbar



import React from 'react'
import { Link } from 'react-router-dom'
import { useLogoutCustomerMutation } from '../../redux/apis/customerApi'

const Navbar = () => {

    const customer = JSON.parse(localStorage.getItem("customer"));
    const [logoutCustomer] = useLogoutCustomerMutation();

    const handleLogout = async () => {
        await logoutCustomer();
        localStorage.removeItem("customer");
        window.location.href = "/customerlogin";
    };

    return (
        <>
            <div className="navbar shadow-sm bg-black text-white">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </div>

                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 text-black">
                            <li><a>Live Streams</a></li>
                            <li><Link to="/allevents">Event</Link></li>
                            <li><Link to="/aboutus">About_Us</Link></li>
                            <li><Link to="/contactus">Contact_US</Link></li>
                        </ul>
                    </div>

                    <Link to="/" className="text-2xl font-bold tracking-wide ps-2">MOSHING.</Link>
                </div>

                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 gap-8">
                        <li><a>Live Streams</a></li>
                        <li><Link to="/allevents">Event</Link></li>
                        <li><Link to="/aboutus">About_Us</Link></li>
                        <li><Link to="/contactus">Contact_US</Link></li>
                    </ul>
                </div>

                <div className="navbar-end">

                    {customer ? (
                        <div className="flex items-center gap-4">
                            <p className="font-semibold text-purple-400">
                                Hi, {customer.name}
                            </p>

                            <button
                                onClick={handleLogout}
                                className="btn bg-red-600 border-none text-white rounded-lg px-6 hover:bg-red-700">
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/customerlogin"
                            className="btn bg-purple-600 border-none text-white rounded-lg px-6 hover:bg-purple-700">
                            Sign up
                        </Link>
                    )}

                </div>
            </div>
        </>
    )
}

export default Navbar

