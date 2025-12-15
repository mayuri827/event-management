
import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { useGetEventByIdQuery } from "../../redux/apis/eventApi";
import AboutEvent from "./AboutEvent";
import VenueDetails from "./VenueDetailsMap";
import { useBookingPaymentMutation, useVerifyPaymentMutation } from "../../redux/apis/paymentApi";
import { useSelector } from "react-redux";
import Artistlist from "./Artistlist";
import Artistlist2 from "./Artistlist2";

const Booking = () => {
    const { id } = useParams()
    const { data: event, isLoading, isError } = useGetEventByIdQuery(id)

    // Ticket quantity state (from backend)
    const [tickets, setTickets] = useState({});


    const buyRef = useRef(null)
    const infoRef = useRef(null)
    const venueRef = useRef(null)
    const termsRef = useRef(null)

    const scrollToSection = (ref) => {
        ref.current.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (event?.tickets) {
            const initial = {}
            event.tickets.forEach(t => {
                initial[t.type] = 0;
            });
            setTickets(initial)
        }
    }, [event]);

    // Booking.jsx

    // Booking.jsx मधल्या handlePayment सुधारित
    const [bookingPayment] = useBookingPaymentMutation()
    const [verifyPayment] = useVerifyPaymentMutation()
    const { customer } = useSelector(state => state.adminauth)
    console.log(customer)

    const handlePayment = async () => {
        try {
            if (!customer || !customer._id) {
                alert("⚠ Please login first");
                return;
            }

            // selected tickets filter करा
            const selectedTickets = Object.entries(tickets)
                .filter(([type, qty]) => qty > 0)
                .map(([type, qty]) => {
                    const ticket = event.tickets.find(t => t.type === type);
                    return {
                        type, // backend expects 'type'
                        quantity: qty,
                        amount: ticket.price * qty, // backend expects 'amount'
                    };
                });

            if (selectedTickets.length === 0) {
                alert("⚠ Please select at least one ticket")
                return;
            }

            // ticket availability check
            const notEnough = selectedTickets.find(t => t.quantity > (event.tickets.find(e => e.type === t.type)?.available || 0));
            if (notEnough) {
                alert(`⚠ Only ${notEnough.available || 0} tickets available for ${notEnough.type}`);
                return;
            }

            const totalAmount = selectedTickets.reduce((sum, t) => sum + t.amount, 0);

            // 🟢 Step 1: Backend ला order create करायला call
            const order = await bookingPayment({
                userId: customer._id,
                eventId: event._id,
                tickets: selectedTickets,
                totalAmount,
            }).unwrap();

            // 🟢 Step 2: Razorpay Options
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY,
                amount: totalAmount * 100,
                currency: "INR",
                name: "Event Booking",
                description: "Ticket Payment",
                order_id: order.order.id,
                handler: async (response) => {
                    try {
                        // 🟢 Step 3: Verify payment (eventId, userId, tickets पण पाठवायचं)
                        const verifyRes = await verifyPayment({
                            ...response,
                            eventId: event._id,
                            userId: customer._id,
                            tickets: selectedTickets,
                            totalAmount,
                        }).unwrap();

                        if (verifyRes.payment && verifyRes.payment.status === "Success") {
                            alert("✅ Payment Successful!");
                        } else {
                            alert("❌ Payment Failed!");
                        }
                    } catch (err) {
                        console.error("Verify Error:", err);
                        alert("❌ Payment Verification Failed!");
                    }
                },
                prefill: {
                    name: customer.name || customer.result?.name,
                    email: customer.email || customer.result?.email,
                    contact: customer.mobile?.toString() || customer.result?.mobile?.toString() || "",
                },
                theme: { color: "#3399cc" },
            };

            const rzp = new window.Razorpay(options);
            rzp.open();

        } catch (err) {
            console.error("Init Error:", err);
            alert("❌ Payment could not be initiated!");
        }
    };

    const handleChange = (ticketType, value, maxAvailable) => {
        const qty = parseInt(value)
        if (qty > maxAvailable) {
            alert("Not enough tickets available!")
            return
        }
        setTickets(prev => ({
            ...prev,
            [ticketType]: qty
        }));
    };

    // Total calculation
    const totalPrice = event?.tickets
        ? event.tickets.reduce(
            (total, t) => total + (tickets[t.type] || 0) * t.price,
            0
        )
        : 0;

    const totalWithFees = totalPrice + 2.17 + 1

    if (isLoading) return <p className="text-center p-6">Loading event...</p>
    if (isError) return <p className="text-center text-red-500 p-6">Failed to load event</p>
    if (!event) return <p className="text-center text-gray-500 p-6">No event found</p>

    return <>
        {/* Top Banner */}
        <div className="max-w-screen bg-white shadow-md rounded-md overflow-hidden">
            <div className="relative w-full p-11">
                <img
                    src={event?.image}
                    alt={event?.title || "Event Banner"}
                    className="w-1000 h-75"
                />
            </div>
            <div className="ps-11">
                <div className="flex flex-wrap gap-2 mb-2">
                    <span className="bg-green-600 text-white text-xs px-2 py-1 rounded">Live Concert</span>
                    {/* <span className="bg-yellow-600 text-white text-xs px-2 py-1 rounded">Navratri/Dandiya</span> */}
                    <span className="bg-teal-600 text-white text-xs px-2 py-1 rounded">Food & Drink</span>
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">Hindi</span>
                </div>
                <h2 className="text-2xl font-bold">{event?.title}</h2>
                <div className="flex justify-between items-center text-gray-600 text-sm mt-2">
                    <div>
                        <span className="mr-2">🕰️ {event?.time}</span>
                        <br />
                        <span>📍 <a href="#" className="text-blue-600">{event?.venue}, {event?.city}</a></span>
                    </div>
                    <div className="text-right pe-10">
                        <button className="bg-red-600 text-white font-semibold px-6 py-2 rounded-md hover:bg-red-700">
                            Buy Tickets
                        </button>
                        <p className="text-gray-600 text-sm mt-1">
                            Ticket range: <span className="font-bold">${event?.tickets?.[0]?.price} - ${event?.tickets?.slice(-1)[0]?.price}</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Tabs navbar */}
        <div className="p-6 bg-gray-100 min-h-screen">
            <div className="border p-2 max-w-3xl mx-6 bg-white rounded shadow-sm sticky top-0 z-50 ">
                <div role="tablist" className="flex items-center gap-4 border-b border-gray-200">
                    <button onClick={() => scrollToSection(buyRef)} role="tab" className="tab tab-active font-semibold">
                        Buy tickets
                    </button>
                    <span className="border-l h-6"></span>
                    <button onClick={() => scrollToSection(infoRef)} role="tab" className="tab">
                        Event Info
                    </button>
                    <span className="border-l h-6"></span>
                    <button onClick={() => scrollToSection(venueRef)} role="tab" className="tab">
                        Venue
                    </button>
                    <span className="border-l h-6"></span>
                    <button onClick={() => scrollToSection(termsRef)} role="tab" className="tab">
                        T & C
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-6 mt-6">

                {/* Left side */}
                <div ref={buyRef} className="md:col-span-2 space-y-6">
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <h2 className="text-xl font-bold">Ticket Information</h2>
                            <button
                                onClick={handlePayment}
                                className="bg-red-500 text-white px-3 py-2 rounded shadow">
                                Pay ${totalWithFees.toFixed(2)}
                            </button>
                        </div>

                        {/* Ticket Cards (dynamic) */}
                        {event?.tickets?.map((ticket, index) => (
                            <div key={index} className="bg-white  rounded-lg shadow p-4 flex justify-between items-start mb-4">
                                <div>
                                    <p className="font-medium">{ticket.type}</p>
                                </div>
                                <div className="text-right ms-9">
                                    <p className="text-green-600 font-bold">${ticket.price.toFixed(2)}</p>
                                    <p className="text-sm text-gray-500">Available: {ticket.available}</p>
                                </div>
                                <div className="flex flex-col items-end">
                                    <select
                                        className="border rounded p-1 w-20"
                                        value={tickets[ticket.type] || 0}
                                        onChange={e => handleChange(ticket.type, e.target.value, ticket.available)}
                                        disabled={ticket.available === 0} // 🟢 disable if sold out
                                    >
                                        {Array.from({ length: ticket.available + 1 }, (_, i) => (
                                            <option key={i} value={i}>{i}</option>
                                        ))}
                                    </select>
                                    {ticket.available === 0 && (
                                        <p className="text-red-500 text-xs mt-1">Sold Out</p>
                                    )}
                                    <p className="text-xs text-gray-500 mt-1">
                                        Ticket close on {new Date(event?.date).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        ))}

                        <div className="bg-gray-200 shadow p-3 flex justify-between items-center rounded">
                            <p className="font-semibold">{Object.values(tickets).reduce((a, b) => a + b, 0)} Tickets / Total</p>
                            <button
                                onClick={handlePayment}
                                className="bg-red-500 text-white px-5 py-2 rounded shadow">
                                Pay ${totalWithFees.toFixed(2)}
                            </button>
                        </div>
                    </div>

                    {/* Event Details */}
                    <div ref={infoRef} className="bg-white shadow rounded p-4">
                        <h2 className="font-bold text-lg mb-2">Event Details</h2>
                        <hr className="my-1" />
                        <br />
                        <img src={event?.image} alt="" className="rounded mb-4 w-[700px] h-full" />
                        <div className="mt-4">
                            <p className="text-gray-700 leading-relaxed">{event?.description}</p>
                        </div>
                    </div>

                    <div ref={venueRef}>
                        <VenueDetails />
                    </div>

                    <div>
                        <AboutEvent />
                    </div>

                    {/* Terms Section */}
                    <div>
                        <div ref={termsRef} className="bg-white border rounded shadow mb-5 p-3 max-w-7xl mx-auto">
                            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 text-center md:text-left">Terms & Conditions</h2>
                            <hr />
                            <div className="mt-4 text-sm md:text-base text-gray-700 space-y-2 px-4 md:px-6">
                                <ol className="list-decimal space-y-2 pl-4">
                                    <li>Tickets once purchased cannot be modified or cancelled. Refunds will be initiated only in case of event cancellation.</li>
                                    <li>Transaction fee per ticket may be levied. Please check the total amount before payment.</li>
                                    <li>Organizers hold the right to deny late entry to the event. Hence, we recommend reaching the venue an hour before the event starts to ensure smooth entry.</li>
                                    <li>If an event is canceled/postponed, Sulekha will refund only the face value of the ticket and NOT the transaction fee.</li>
                                    <li>Every venue has its own rules and regulations. They hold the right to deny entry on the basis of the same.</li>
                                    <li>These terms and conditions are subject to change from time to time at the discretion of the organiser.</li>
                                    <li><strong>Important Alert:</strong> Tickets purchased from third parties are not authorized by Sulekha and will be denied entry. Buy only from Sulekha to ensure valid access.</li>
                                </ol>
                            </div>
                        </div>
                    </div>


                </div>

                {/* Right side: Order Summary + Organizer + Artists */}
                <div className="space-y-6 self-start">
                    {/* Order Summary */}
                    <div className="bg-white shadow rounded-lg p-4">
                        <h3 className="font-bold mb-4">Order Summary</h3>
                        <ul className="mb-4 space-y-2">
                            {event?.tickets?.map((ticket, i) => (
                                <li key={i} className="flex justify-between">
                                    <span>{ticket.type} : {tickets[ticket.type] || 0} × ${ticket.price}</span>
                                    <span>${((tickets[ticket.type] || 0) * ticket.price).toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mb-4">
                            <h4 className="font-semibold text-gray-700 mb-2">Fee</h4>
                            <p className="flex justify-between text-sm"><span>Transaction Fee</span><span>$2.17</span></p>
                            <p className="flex justify-between text-sm mt-1"><span>Convenience Fee</span><span>$1.00</span></p>
                        </div>
                        <div className="bg-yellow-100 p-2 rounded font-semibold flex justify-between">
                            <span>Amount Payable</span>
                            <span>${totalWithFees.toFixed(2)}</span>
                        </div>
                        <button
                            onClick={handlePayment}
                            className="bg-red-500 w-full mt-4 py-2 rounded text-white font-bold">
                            Pay Now
                        </button>
                    </div>
                    <div className="bg-white shadow rounded p-4">
                        <p className="font-bold text-lg">Organizer Details</p>
                        <hr className="my-1" />
                        <div className="flex items-center gap-4 mt-4">
                            <img
                                className="rounded-full w-16 h-16 object-cover"
                                src="https://plus.unsplash.com/premium_photo-1738637233381-6f857ce13eb9?q=80&w=1332&auto=format&fit=crop"
                                alt=""
                            />
                            <h2 className="font-bold text-sm"> {event?.organizerName}</h2>
                        </div>
                    </div>

                    {/* artist */}
                    <Artistlist2 />
                    <div className="w-full max-w-2xl mx-auto bg-white shadow rounded-md p-3">
                        <h2 className="text-l font-bold  mb-3">
                            Navratri Dandiya Event Tickets in New Jersey Area
                            <div className="border"></div>
                        </h2>

                        <Artistlist />
                    </div>
                </div>
            </div>
        </div >
    </>

}

export default Booking














