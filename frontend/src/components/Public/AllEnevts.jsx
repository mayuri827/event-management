// import React, { useState } from 'react'
// import { FaCalendarAlt, FaSearch } from 'react-icons/fa';
// import { Link } from 'react-router-dom';
// import { useGetevnetQuery } from '../../redux/apis/eventApi';

// const AllEnevts = () => {
//     const { data, isError, isLoading, isSuccess } = useGetevnetQuery()
//     const [search, setSearch] = useState("")

//     return <>
//         <div className="relative bg-gradient-to-r from-purple-700 via-purple-800 to-blue-800 text-white py-16 px-6 overflow-hidden">
//             <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8">
//                 <div>
//                     <p className="text-cyan-300 font-medium mb-3">
//                         Find Your Next Experience
//                     </p>
//                     <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
//                         Discover & Promote <br /> Upcoming Event
//                     </h1>
//                 </div>

//                 <div className="relative flex justify-center md:justify-end space-x-6">
//                     <img
//                         src="https://images.unsplash.com/photo-1595971294624-80bcf0d7eb24?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//                         alt="Event person"
//                         className="w-80 rounded-full border-4 border-white shadow-lg"
//                     />
//                 </div>
//             </div>
//         </div>

//         <div className="py-10 bg-white">
//             <div className="ps-9 m-10 relative ">
//                 <input
//                     type="text"
//                     placeholder="Search Here"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     className="input w-full rounded-2xl font-bold pr-10 ps-8"
//                 />
//                 <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-black-500" />
//             </div>

//             <div className="text-center mb-10">
//                 <p className="text-pink-600 font-semibold italic">Upcoming Event</p>
//                 <h2 className="text-4xl font-bold text-gray-800">Featured Events</h2>
//             </div>

//             <div className="grid md:grid-cols-3 gap-8 px-6 md:px-20">
//                 {
//                     data?.result
//                         ?.filter(item =>
//                             item.title.toLowerCase().includes(search.toLowerCase())
//                         )
//                         .map(item =>
//                             <div key={item._id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition">
//                                 <img
//                                     src={item.image}
//                                     className="w-full h-48 object-cover"
//                                 />
//                                 <div className="p-4">
//                                     <h3 className="text-lg font-bold text-gray-800 mb-2">
//                                         {item.title}
//                                     </h3>
//                                     <div className="flex items-center text-gray-600 text-sm mb-3">
//                                         <FaCalendarAlt className="mr-2 text-gray-500" />
//                                         <span>{new Date(item.date).toLocaleDateString("en-GB")}</span>

//                                     </div>
//                                     <div className='flex justify-between'>
//                                         <p className="text-sm text-gray-500">
//                                             Organized By
//                                             <br />
//                                             <span className="text-pink-600 font-semibold">{item.organizerName}</span>
//                                             <span className="text-pink-600 font-semibold ml-2">{item.organizercontact}</span>
//                                         </p>
//                                         <Link to={`/booking/${item._id}`} className="btn btn-outline btn-black">BUY NOW</Link>
//                                     </div>
//                                 </div>
//                             </div>
//                         )
//                 }
//             </div>
//         </div>
//     </>
// }

// export default AllEnevts





import React, { useState } from 'react'
import { FaCalendarAlt, FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useGetevnetQuery } from '../../redux/apis/eventApi';

const AllEnevts = () => {
    const { data, isError, isLoading, isSuccess } = useGetevnetQuery()
    const [search, setSearch] = useState("")

    return <>
        <div className="relative bg-gradient-to-r from-purple-700 via-purple-800 to-blue-800 text-white py-16 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8">
                <div>
                    <p className="text-cyan-300 font-medium mb-3">
                        Find Your Next Experience
                    </p>
                    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                        Discover & Promote <br /> Upcoming Event
                    </h1>
                </div>

                <div className="relative flex justify-center md:justify-end space-x-6">
                    <img
                        src="https://images.unsplash.com/photo-1595971294624-80bcf0d7eb24?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="Event person"
                        className="w-80 rounded-full border-4 border-white shadow-lg"
                    />
                </div>
            </div>
        </div>

        <div className="py-10 bg-white">
            <div className="ps-9 m-10 relative ">
                <input
                    type="text"
                    placeholder="Search Here"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="input w-full rounded-2xl font-bold pr-10 ps-8"
                />
                <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-black-500" />
            </div>

            <div className="text-center mb-10">
                <p className="text-pink-600 font-semibold italic">Upcoming Event</p>
                <h2 className="text-4xl font-bold text-gray-800">Featured Events</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 px-6 md:px-20">
                {
                    data?.result
                        ?.filter(item => {
                            const eventDate = new Date(item.date);
                            const today = new Date();
                            today.setHours(0, 0, 0, 0); // reset time for comparison

                            const matchSearch = item.title
                                .toLowerCase()
                                .includes(search.toLowerCase());

                            const isFutureEvent = eventDate >= today;

                            return matchSearch && isFutureEvent;
                        })
                        .map(item =>
                            <div key={item._id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition">
                                <img
                                    src={item.image}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4">
                                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                                        {item.title}
                                    </h3>
                                    <div className="flex items-center text-gray-600 text-sm mb-3">
                                        <FaCalendarAlt className="mr-2 text-gray-500" />
                                        <span>{new Date(item.date).toLocaleDateString("en-GB")}</span>

                                    </div>
                                    <div className='flex justify-between'>
                                        <p className="text-sm text-gray-500">
                                            Organized By
                                            <br />
                                            <span className="text-pink-600 font-semibold">{item.organizerName}</span>
                                            <span className="text-pink-600 font-semibold ml-2">{item.organizercontact}</span>
                                        </p>
                                        <Link to={`/booking/${item._id}`} className="btn btn-outline btn-black">BUY NOW</Link>
                                    </div>
                                </div>
                            </div>
                        )
                }
            </div>
        </div>
    </>
}

export default AllEnevts

