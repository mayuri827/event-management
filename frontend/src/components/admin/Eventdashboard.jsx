
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useGetEventByIdQuery } from "../../redux/apis/eventApi";
import { useGetBookingHistoryQuery } from "../../redux/apis/paymentApi";
import { FaCheckCircle, FaClock, FaTimesCircle } from "react-icons/fa";
import GraphChart from "./Graphchat";

const EventDashboard = () => {
    const { id } = useParams(); // URL मधून Event ID

    // Event fetch
    const { data: event, isLoading: isEventLoading, isError: isEventError } = useGetEventByIdQuery(id);

    // सर्व bookings fetch
    const { data: allBookings = [], isLoading: isBookingLoading, isError: isBookingError } = useGetBookingHistoryQuery();

    const [showFullTable, setShowFullTable] = useState(false);


    // ✅ फक्त त्या event ची bookings
    const bookings = allBookings.filter(
        b => String(b.event?._id || b.eventId) === String(id)
    );

    if (isEventLoading || isBookingLoading) return <div className="p-6">Loading Dashboard...</div>;
    if (isEventError || isBookingError) return <div className="p-6 text-red-500">Failed to load data</div>;

    // Totals
    // ✅ बरोबर
    const selectedEvent = event;

    const totalBookings = bookings.length;
    const totalEarnings = bookings.reduce((sum, b) => {
        if (!b.tickets) return sum;
        return sum + b.tickets.reduce((sub, t) => sub + (Number(t.amount) || 0) * (Number(t.quantity) || 0), 0);
    }, 0);

    const paidBookings = bookings.filter(b => ["paid", "success", "completed"].includes(b.status?.toLowerCase())).length;
    const paidPercentage = totalBookings ? Math.round((paidBookings / totalBookings) * 100) : 0;

    // Status badge
    const renderStatus = (status) => {
        if (!status) return <span className="bg-gray-100 px-2 py-1 rounded-full text-xs">N/A</span>;
        const s = status.toLowerCase();
        if (["paid", "success", "completed"].includes(s))
            return <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-green-100 text-green-800"><FaCheckCircle /> {status}</span>;
        if (["pending", "created"].includes(s))
            return <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800"><FaClock /> {status}</span>;
        if (["cancelled", "failed"].includes(s))
            return <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-red-100 text-red-800"><FaTimesCircle /> {status}</span>;
        return <span className="bg-gray-100 px-2 py-1 rounded-full text-xs">{status}</span>;
    };

    return (
        <div className="bg-[#f6fff8] min-h-screen p-6 space-y-6">

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">


                {/* 1card vrch */}
                <div className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                        <div>
                            <div className="text-gray-500 text-sm">event name</div>
                            <div className="text-3xl font-bold text-gray-800">{isEventLoading ? "Loading..." : selectedEvent?.title || "N/A"}</div>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center overflow-hidden">
                            <img src="https://cdn-icons-png.freepik.com/512/2558/2558944.png" alt="Bookings" className="w-10 h-10" />
                        </div>
                    </div>
                    <div className="text-green-600 text-sm mt-3">↑ {paidPercentage}% Paid</div>
                </div>
                {/* 2card vrch */}
                <div className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                        <div>
                            <div className="text-gray-500 text-sm">Total Bookings</div>
                            <div className="text-3xl font-bold text-gray-800">{totalBookings}</div>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center overflow-hidden">
                            <img src="https://media.istockphoto.com/id/536016669/photo/two-orange-movie-tickets-isolated-on-a-white-background.jpg?s=612x612&w=0&k=20&c=WPtxvqn6qgEIvndKS97lK92oobj8UmLDmTlLnmRxAhw="
                                alt="Bookings" className="w-10 h-10" />
                        </div>
                    </div>
                    <div className="text-green-600 text-sm mt-3">↑ {paidPercentage}% Paid</div>
                </div>
                {/* 3 card vrch */}
                <div className="bg-white rounded-xl shadow-md p-5 flex flex-col justify-between">
                    <div className="flex justify-between items-center">
                        <div>
                            <div className="text-gray-500 text-sm">Earnings</div>
                            <div className="text-3xl font-bold text-gray-800">₹ {totalEarnings.toLocaleString()}</div>
                        </div>
                        <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center overflow-hidden">
                            <img src="https://cdn-icons-png.flaticon.com/512/3135/3135706.png" alt="Earnings" className="w-10 h-10" />
                        </div>
                    </div>
                    <div className="text-green-600 text-sm mt-3">↑ Good Sales</div>
                </div>
            </div>

            {/* Chart + Recent Customers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <GraphChart bookings={bookings} />
                </div>

                <div className="bg-white rounded-xl shadow-md p-6 flex flex-col justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-700 mb-4">Recent Customers</h2>
                        {bookings.length === 0 ? (
                            <p className="text-gray-500 py-4 text-center">No bookings found for this event.</p>
                        ) : (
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
                        )}
                    </div>
                    {bookings.length > 0 && (
                        <button
                            onClick={() => setShowFullTable(!showFullTable)}
                            className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
                        >
                            {showFullTable ? "Hide All" : "View All"}
                        </button>
                    )}
                </div>
            </div>

            {/* Full Table */}
            {showFullTable && bookings.length > 0 && (
                <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">🎟 Booked Tickets</h2>
                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                        <thead className="bg-green-100 text-green-800 uppercase">
                            <tr>
                                <th className="px-4 py-2">#</th>
                                <th className="px-4 py-2">User</th>
                                <th className="px-4 py-2">Email</th>
                                <th className="px-4 py-2">Mobile</th>
                                <th className="px-4 py-2">Tickets</th>
                                <th className="px-4 py-2">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {bookings.map((b, i) => (
                                <tr key={b._id || i} className="hover:bg-green-50 transition">
                                    <td className="px-4 py-2">{i + 1}</td>
                                    <td className="px-4 py-2">{b.user?.name || "N/A"}</td>
                                    <td className="px-4 py-2">{b.user?.email || "N/A"}</td>
                                    <td className="px-4 py-2">{b.user?.mobile || "N/A"}</td>
                                    <td className="px-4 py-2">
                                        {b.tickets?.length > 0 ? b.tickets.map((t, idx) => (
                                            <div key={idx}>{t.type} x {t.quantity} = ₹{t.amount}</div>
                                        )) : "No Tickets"}
                                    </td>
                                    <td className="px-4 py-2">{renderStatus(b.status)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

        </div>
    );
};

export default EventDashboard;
































