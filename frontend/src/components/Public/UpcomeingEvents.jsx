

// import React from 'react';
// import { motion } from "framer-motion";
// import { Link } from 'react-router-dom';
// import { useGetUpcomingEventsQuery } from '../../redux/apis/eventApi';

// const UpcomeingEvents = () => {

//     const { data: events, isLoading, isError } = useGetUpcomingEventsQuery()

//     if (isLoading) {
//         return <p className="text-center text-white">Loading upcoming events...</p>
//     }

//     if (isError) {
//         return <p className="text-center text-red-500">Failed to load events</p>
//     }

//     return (
//         <div className="bg-black py-10 ">
//             <div className="text-center mb-10">
//                 <h6 className="text-fuchsia-600 uppercase tracking-wider"> Explore Our Events</h6>
//                 <h3 className="font-bold text-white text-4xl">Upcoming Events</h3>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto ">
//                 {events?.slice(0, 6).map((event, index) => (  // fkr 6 event che card ite disar ahe
//                     <motion.div
//                         key={event._id || index}
//                         initial={{ opacity: 0, scale: 0.8, y: 50 }}
//                         animate={{ opacity: 1, scale: 1, y: 0 }}
//                         transition={{ duration: 0.3, delay: index * 0.1 }}
//                         whileHover={{ scale: 1.05 }}
//                         className="bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-white/20 w-full max-w-sm mx-auto"
//                     >
//                         <div className="relative">
//                             <img
//                                 src={event.image}
//                                 alt={event.title}
//                                 className="w-full h-48 object-cover"
//                             />
//                             <div className="absolute top-3 left-3 bg-fuchsia-600 text-white rounded-md px-3 py-2 text-center shadow-md leading-tight">
//                                 <div className="text-xl font-extrabold">{new Date(event.date).getDate()}</div>
//                                 <div className="text-xs uppercase tracking-wide">
//                                     {new Date(event.date).toLocaleString("default", { month: "short" })}
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="p-5 text-white">
//                             <h3 className="text-lg font-bold mb-3">{event.title}</h3>
//                             <p className="text-sm text-gray-400 mb-1"> 📅{event.date}</p>
//                             <p className="text-sm text-gray-400 mb-1"> 🕒{event.time}</p>
//                             <p className="text-sm text-gray-400 mb-4">📍 {event.venue},{event.city}</p>

//                             <div>
//                                 <Link to={`/booking/${event._id}`} className="btn btn-outline btn-black">BUY NOW</Link>
//                             </div>
//                         </div>

//                     </motion.div>
//                 ))}
//             </div>
//             <br />
//             <div className="my-6 text-center">
//                 <Link to="/allevents" className="btn btn-outline text-white rounded-3xl w-40">
//                     VIEW MORE
//                 </Link>
//             </div>
//         </div>
//     );
// };

// export default UpcomeingEvents;






import React from 'react';
import { motion } from "framer-motion";
import { Link } from 'react-router-dom';
import { useGetUpcomingEventsQuery } from '../../redux/apis/eventApi';

const UpcomeingEvents = () => {
    const { data: events, isLoading, isError } = useGetUpcomingEventsQuery();

    if (isLoading) {
        return <p className="text-center text-white">Loading upcoming events...</p>;
    }

    if (isError) {
        return <p className="text-center text-red-500">Failed to load events</p>;
    }

    return (
        <div className="bg-black py-10">
            <div className="text-center mb-10">
                <h6 className="text-fuchsia-600 uppercase tracking-wider"> Explore Our Events</h6>
                <h3 className="font-bold text-white text-4xl">Upcoming Events</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {events?.slice(0, 6).map((event, index) => {
                    const eventDate = new Date(event.date);
                    const formattedDate = eventDate.toLocaleDateString("en-GB"); // ✅ DD/MM/YYYY format

                    return (
                        <motion.div
                            key={event._id || index}
                            initial={{ opacity: 0, scale: 0.8, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            className="bg-gray-900 rounded-xl shadow-lg overflow-hidden border border-white/20 w-full max-w-sm mx-auto"
                        >
                            <div className="relative">
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="absolute top-3 left-3 bg-fuchsia-600 text-white rounded-md px-3 py-2 text-center shadow-md leading-tight">
                                    <div className="text-xl font-extrabold">{eventDate.getDate()}</div>
                                    <div className="text-xs uppercase tracking-wide">
                                        {eventDate.toLocaleString("default", { month: "short" })}
                                    </div>
                                </div>
                            </div>
                            <div className="p-5 text-white">
                                <h3 className="text-lg font-bold mb-3">{event.title}</h3>
                                <p className="text-sm text-gray-400 mb-1"> 📅 {formattedDate}</p>
                                <p className="text-sm text-gray-400 mb-1"> 🕒 {event.time}</p>
                                <p className="text-sm text-gray-400 mb-4">📍 {event.venue}, {event.city}</p>

                                <div>
                                    <Link to={`/booking/${event._id}`} className="btn btn-outline btn-black">
                                        BUY NOW
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
            <br />
            <div className="my-6 text-center">
                <Link to="/allevents" className="btn btn-outline text-white rounded-3xl w-40">
                    VIEW MORE
                </Link>
            </div>
        </div>
    );
};

export default UpcomeingEvents;



