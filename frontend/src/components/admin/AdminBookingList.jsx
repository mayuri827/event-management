

import React, { useState } from "react";
import { useGetBookingHistoryQuery } from "../../redux/apis/paymentApi";
import { useGetMyEventsQuery } from "../../redux/apis/eventApi";
import { FaCheckCircle, FaClock, FaTimesCircle } from "react-icons/fa";
import GraphChart from "./Graphchat";
import { Link } from "react-router-dom";


const AdminBookingList = () => {
    // ✅ Bookings Query
    const { data: bookings = [], isLoading: isBookingLoading, isError: isBookingError, error: bookingError,
    } = useGetBookingHistoryQuery();

    // ✅ My Events Query
    const {
        data: myEvents = [],
        isLoading: isEventsLoading,
        isError: isEventsError,
        error: eventsError,
    } = useGetMyEventsQuery();

    const [showFullTable, setShowFullTable] = useState(false);

    // ✅ Totals
    const totalEvents = myEvents.length;
    const totalBookings = bookings.length;
    const totalEarnings = bookings.reduce((sum, b) => {
        if (!b.tickets) return sum;
        return (
            sum +
            b.tickets.reduce(
                (sub, t) =>
                    sub + (Number(t.amount) || 0) * (Number(t.quantity) || 0),
                0
            )
        );
    }, 0);

    const paidBookings = bookings.filter((b) =>
        ["paid", "success", "completed"].includes(b.status?.toLowerCase())
    ).length;
    const paidPercentage = totalBookings
        ? Math.round((paidBookings / totalBookings) * 100)
        : 0;

    const renderStatus = (status) => {
        if (!status)
            return (
                <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-semibold">
                    N/A
                </span>
            );
        const s = status.toLowerCase();
        if (["paid", "success", "completed"].includes(s)) {
            return (
                <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                    <FaCheckCircle className="text-green-600" /> {status}
                </span>
            );
        }
        if (s === "pending" || s === "created") {
            return (
                <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">
                    <FaClock className="text-yellow-600" /> {status}
                </span>
            );
        }
        if (s === "cancelled" || s === "failed") {
            return (
                <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                    <FaTimesCircle className="text-red-600" /> {status}
                </span>
            );
        }
        return (
            <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-semibold">
                {status}
            </span>
        );
    };

    // ✅ Loading & Error states
    if (isBookingLoading || isEventsLoading)
        return <div className="p-6">Loading Dashboard...</div>;

    if (isBookingError)
        return (
            <div className="p-6 text-red-500">
                Error: {bookingError?.data?.message || "Something went wrong"}
            </div>
        );

    if (isEventsError)
        return (
            <div className="p-6 text-red-500">
                Error: {eventsError?.data?.message || "Failed to load events"}
            </div>
        );



    return (
        <div className="bg-white min-h-screen p-6 w-full  space-y-6">
            {/* ==== Stat Cards ==== */}

            <div className='bg-white ps-7 text-2xl font-serif'>
                <h1>Dashboard</h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Total Events */}
                <div className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                        <div>
                            <div className="text-gray-500 text-sm">Total Events</div>
                            <div className="text-3xl font-bold text-gray-800">{totalEvents}</div>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center overflow-hidden">
                            <img
                                src="https://cdn-icons-png.freepik.com/512/2558/2558944.png"
                                alt="Events"
                                className="w-10 h-10 object-cover"
                            />
                        </div>
                    </div>
                    <div className="text-red-500 text-sm mt-3">
                        ↓ 15% <span className="text-gray-500">Decrease from last week</span>
                    </div>
                </div>

                {/* Total Bookings */}
                <div className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                        <div>
                            <div className="text-gray-500 text-sm">Total Bookings</div>
                            <div className="text-3xl font-bold text-gray-800">{totalBookings}</div>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center overflow-hidden">
                            <img
                                src="https://media.istockphoto.com/id/536016669/photo/two-orange-movie-tickets-isolated-on-a-white-background.jpg?s=612x612&w=0&k=20&c=WPtxvqn6qgEIvndKS97lK92oobj8UmLDmTlLnmRxAhw="
                                alt="Bookings"
                                className="w-10 h-10 object-cover"
                            />
                        </div>
                    </div>
                    <div className="text-green-600 text-sm mt-3">
                        ↑ 20% <span className="text-gray-500">Increase from last week</span>
                    </div>
                </div>

                {/* Total Earnings */}
                <div className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                        <div>
                            <div className="text-gray-500 text-sm">Earnings</div>
                            <div className="text-3xl font-bold text-gray-800">
                                ₹ {totalEarnings.toLocaleString()}
                            </div>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center overflow-hidden">
                            <img
                                src="https://png.pngtree.com/png-clipart/20230524/original/pngtree-money-bag-vector-png-image_9168976.png"
                                alt="Earnings"
                                className="w-10 h-10 object-cover"
                            />
                        </div>
                    </div>
                    <div className="text-green-600 text-sm mt-3">
                        ↑ 10% <span className="text-gray-500">Increase from last week</span>
                    </div>
                </div>
            </div>



            {/* ==== Chart + Small Table ==== */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chart vegla component */}
                <div className="lg:col-span-2">
                    <GraphChart bookings={bookings} />
                </div>

                {/* Small Table */}
                <div className="bg-white rounded-xl shadow-md p-6 flex flex-col justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-700 mb-4">
                            Recent Customers
                        </h2>
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-green-100 text-green-800 uppercase">
                                <tr>
                                    <th className="px-4 py-2 text-left">Customer</th>
                                    <th className="px-4 py-2 text-left">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {bookings.slice(0, 5).map((b, i) => (
                                    <tr key={b._id || i} className="hover:bg-green-50 transition">
                                        <td className="px-4 py-2">{b.user?.name || "N/A"}</td>
                                        <td className="px-4 py-2">{renderStatus(b.status)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex justify-between">
                        <Link to="/admin/myevent" className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition">show-event</Link>
                        <button
                            onClick={() => setShowFullTable(!showFullTable)}
                            className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
                        >
                            {showFullTable ? "Hide All" : "All View"}
                        </button>
                    </div>
                </div>
            </div>

            {/* ==== Full Bookings Table ==== */}
            {showFullTable && (
                <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">
                        🎟 Booked Tickets
                    </h2>
                    {!bookings || bookings.length === 0 ? (
                        <p className="text-gray-500">No bookings found.</p>
                    ) : (
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                            <thead className="bg-green-100 text-green-800 uppercase">
                                <tr>
                                    <th className="px-4 py-2 text-center">#</th>
                                    <th className="px-4 py-2 text-center">Event</th>
                                    <th className="px-4 py-2 text-center">User</th>
                                    <th className="px-4 py-2 text-center">Email</th>
                                    <th className="px-4 py-2 text-center">Mobile</th>
                                    <th className="px-4 py-2 text-center">Customer ID</th>
                                    <th className="px-4 py-2 text-center">Ticket Details</th>
                                    <th className="px-4 py-2 text-center">Booked At</th>
                                    <th className="px-4 py-2 text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {bookings.map((b, i) => (
                                    <tr key={b._id || i} className="hover:bg-green-50 transition">
                                        <td className="px-4 py-3 text-center font-semibold text-gray-800">
                                            {i + 1}
                                        </td>
                                        <td className="px-4 py-3 text-center font-semibold text-gray-800">
                                            {b.event?.title || "N/A"}
                                        </td>
                                        <td className="px-4 py-3 text-center">{b.user?.name || "N/A"}</td>
                                        <td className="px-4 py-3 text-center text-blue-600">
                                            {b.user?.email || "N/A"}
                                        </td>
                                        <td className="px-4 py-3 text-center">{b.user?.mobile || "N/A"}</td>
                                        <td className="px-4 py-3 text-center font-mono text-gray-500">
                                            {b.user?._id || "N/A"}
                                        </td>
                                        <td className="px-4 py-3 max-w-[200px]">
                                            {b.tickets && b.tickets.length > 0 ? (
                                                <div className="max-h-32 overflow-y-auto">
                                                    <ul className="list-disc ml-4 space-y-1">
                                                        {b.tickets.map((t, idx) => (
                                                            <li
                                                                key={idx}
                                                                className="flex justify-between text-sm"
                                                            >
                                                                <span>
                                                                    <span className="font-medium">{t.type}</span> x{" "}
                                                                    {t.quantity}
                                                                </span>
                                                                <span className="text-green-600 font-semibold">
                                                                    ₹{t.amount}
                                                                </span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                    <p className="mt-1 font-bold text-right text-blue-600">
                                                        Total: ₹
                                                        {b.tickets.reduce(
                                                            (sum, t) =>
                                                                sum +
                                                                (Number(t.amount) || 0) *
                                                                (Number(t.quantity) || 0),
                                                            0
                                                        )}
                                                    </p>
                                                </div>
                                            ) : (
                                                "N/A"
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-center text-gray-600">
                                            {b.createdAt
                                                ? new Date(b.createdAt).toLocaleString()
                                                : "N/A"}
                                        </td>
                                        <td className="px-4 py-3 text-center">{renderStatus(b.status)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    )
}

export default AdminBookingList;











