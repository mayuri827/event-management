
// import React, { useState } from "react";
// import { useDeleteEventMutation, useGetMyEventsQuery, useUpdateEventMutation } from "../../redux/apis/eventApi"
// import { useNavigate } from "react-router-dom";

// const MyEvents = () => {
//     const navigate = useNavigate();
//     const { data, isLoading, isError, refetch } = useGetMyEventsQuery()
//     const events = data || []

//     const [updateEvent] = useUpdateEventMutation()
//     const [deleteEvent] = useDeleteEventMutation()

//     const [modalOpen, setModalOpen] = useState(false)
//     const [selectedEvent, setSelectedEvent] = useState(null)
//     const [formData, setFormData] = useState({
//         title: "",
//         description: "",
//         category: "",
//         date: "",
//         time: "",
//         venue: "",
//         city: "",
//         organizerName: "",
//         organizerContact: "",
//         tickets: "",
//         image: null,
//     });

//     const openModal = (event) => {
//         setSelectedEvent(event);
//         setFormData({
//             title: event.title || "",
//             description: event.description || "",
//             category: event.category || "",
//             date: event.date ? new Date(event.date).toISOString().split("T")[0] : "",
//             time: event.time || "",
//             venue: event.venue || "",
//             city: event.city || "",
//             organizerName: event.organizerName || "",
//             organizerContact: event.organizerContact || "",
//             tickets: event.tickets ? JSON.stringify(event.tickets) : "",
//             image: null,
//         });
//         setModalOpen(true);
//     };

//     const handleChange = (e) => {
//         const { name, value, files } = e.target;
//         if (files) {
//             setFormData({ ...formData, [name]: files[0] });
//         } else {
//             setFormData({ ...formData, [name]: value });
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault()
//         if (!selectedEvent) return

//         try {
//             const dataToSend = new FormData();
//             for (let key in formData) {
//                 dataToSend.append(key, formData[key]);
//             }

//             await updateEvent({ id: selectedEvent._id, formData: dataToSend }).unwrap()

//             alert("Event updated successfully ✅")
//             setModalOpen(false);
//             refetch(); // fetch events again
//         } catch (err) {
//             console.error(err);
//             alert("Update failed ❌")
//         }
//     };

//     // ✅ Delete function
//     const handleDelete = async (id) => {
//         if (!window.confirm("Are you sure you want to delete this event?")) return;

//         try {
//             await deleteEvent(id).unwrap();
//             alert("Event deleted successfully ✅");
//             refetch();
//         } catch (err) {
//             console.error(err);
//             alert("Delete failed ❌");
//         }
//     };

//     if (isLoading) return <p>Loading...</p>;
//     if (isError) return <p>Failed to load events</p>;

//     return <>
//         <div className='bg-white ps-7 text-2xl font-serif'>
//             <h1>My-Events</h1>
//         </div>
//         <div className="p-4 bg-white min-h-screen">
//             <div className="grid md:grid-cols-3 gap-6">
//                 {events.length === 0 ? (
//                     <p className="text-center text-gray-500 mt-10">No events found</p>
//                 ) : (
//                     events.map((event) => (
//                         <div
//                             key={event._id}
//                             onClick={() => navigate(`/admin/eventdashboard/${event._id}`)}
//                             className="relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
//                         >
//                             {/* Date */}
//                             <div className="absolute top-3 left-3 bg-gray-600 text-white font-bold px-3 py-2 rounded-lg text-center">
//                                 <div className="text-lg">{new Date(event.date).getDate()}</div>
//                                 <div className="text-xs uppercase">
//                                     {new Date(event.date).toLocaleString("default", { month: "short" })}
//                                 </div>
//                             </div>

//                             {/* Image */}
//                             <div className="overflow-hidden h-48 rounded-t-xl">
//                                 <img src={event.image} alt={event.title} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300" />
//                             </div>

//                             {/* Event Info */}
//                             <div className="p-4">
//                                 <h3 className="font-bold text-xl mb-2 text-gray-800">{event.title}</h3>
//                                 <div className="text-gray-600 text-sm mb-1 flex items-center gap-2">🤵‍♂️ {event.organizerName}</div>
//                                 <div className="text-gray-600 text-sm mb-1 flex items-center gap-2">📞 {event.organizerContact}</div>
//                                 <div className="text-gray-600 text-sm mb-1 flex items-center gap-2">📍 {event.venue}</div>
//                                 <div className="text-gray-600 text-sm mb-1 flex items-center gap-2">🏙️ {event.city}</div>
//                                 {/* <div className="text-gray-600 text-sm mb-2 flex items-center gap-2">📃 {event.description}</div> */}
//                                 <div className="text-gray-700 text-sm mb-2 flex items-start gap-2">
//                                     <span className="mt-0.5">📃</span>
//                                     <p className="line-clamp-3">{event.description}</p>
//                                 </div>

//                                 <div className="text-gray-500 text-sm mb-4 flex items-center gap-2">
//                                     📅 {new Date(event.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
//                                 </div>

//                                 {event.tickets && event.tickets.length > 0 && (
//                                     <div className="mb-4">
//                                         <h4 className="font-semibold text-purple-600 mb-1">Tickets:</h4>
//                                         <ul className="text-gray-600 text-sm">
//                                             {event.tickets.map((ticket, i) => (
//                                                 <li key={i}>
//                                                     {ticket.type} - ₹{ticket.price} ({ticket.available} available)
//                                                 </li>
//                                             ))}
//                                         </ul>
//                                     </div>
//                                 )}

//                                 <div className="flex justify-between gap-2 mt-4">
//                                     <button
//                                         className="flex-1 bg-blue-600 text-white rounded-lg py-2 font-semibold hover:bg-orange-700 transition"
//                                         onClick={(e) => {
//                                             e.stopPropagation(); // ✅ Card click थांबवतो
//                                             openModal(event);
//                                         }}
//                                     >
//                                         Update
//                                     </button>
//                                     <button
//                                         className="flex-1 bg-red-500 text-white rounded-lg py-2 font-semibold hover:bg-red-600 transition"
//                                         onClick={(e) => {
//                                             e.stopPropagation(); // ✅ Card click थांबवतो
//                                             handleDelete(event._id);
//                                         }}
//                                     >
//                                         Delete
//                                     </button>
//                                 </div>

//                             </div>
//                         </div>
//                     ))
//                 )}
//             </div>





//             {modalOpen && (
//                 <div className="fixed inset-0  flex justify-center items-center z-50 p-4">
//                     <div className="bg-white p-6 rounded-xl w-full max-w-3xl shadow-lg overflow-y-auto max-h-[90vh]">
//                         <h2 className="text-2xl font-bold mb-6 text-gray-800">Update Event</h2>
//                         <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             {/* Title */}
//                             <input
//                                 type="text"
//                                 name="title"
//                                 value={formData.title}
//                                 onChange={handleChange}
//                                 placeholder="Title"
//                                 className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none w-full"
//                                 required
//                             />

//                             {/* Category */}
//                             <input
//                                 type="text"
//                                 name="category"
//                                 value={formData.category}
//                                 onChange={handleChange}
//                                 placeholder="Category"
//                                 className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none w-full"
//                                 required
//                             />

//                             {/* Date */}
//                             <input
//                                 type="date"
//                                 name="date"
//                                 value={formData.date}
//                                 onChange={handleChange}
//                                 className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none w-full"
//                                 required
//                             />

//                             {/* Time */}
//                             <input
//                                 type="time"
//                                 name="time"
//                                 value={formData.time}
//                                 onChange={handleChange}
//                                 className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none w-full"
//                                 required
//                             />

//                             {/* Venue */}
//                             <input
//                                 type="text"
//                                 name="venue"
//                                 value={formData.venue}
//                                 onChange={handleChange}
//                                 placeholder="Venue"
//                                 className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none w-full"
//                                 required
//                             />

//                             {/* City */}
//                             <input
//                                 type="text"
//                                 name="city"
//                                 value={formData.city}
//                                 onChange={handleChange}
//                                 placeholder="City"
//                                 className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none w-full"
//                                 required
//                             />

//                             {/* Organizer Name */}
//                             <input
//                                 type="text"
//                                 name="organizerName"
//                                 value={formData.organizerName}
//                                 onChange={handleChange}
//                                 placeholder="Organizer Name"
//                                 className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none w-full"
//                                 required
//                             />

//                             {/* Organizer Contact */}
//                             <input
//                                 type="text"
//                                 name="organizerContact"
//                                 value={formData.organizerContact}
//                                 onChange={handleChange}
//                                 placeholder="Organizer Contact"
//                                 className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none w-full"
//                                 required
//                             />

//                             {/* Tickets */}
//                             <input
//                                 type="text"
//                                 name="tickets"
//                                 value={formData.tickets}
//                                 onChange={handleChange}
//                                 placeholder='Tickets JSON e.g. [{"type":"VIP","price":1000,"available":50}]'
//                                 className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none w-full"
//                             />

//                             {/* Description (spans full width) */}
//                             <textarea
//                                 name="description"
//                                 value={formData.description}
//                                 onChange={handleChange}
//                                 placeholder="Description"
//                                 className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none w-full col-span-1 md:col-span-3"
//                                 required
//                             />

//                             {/* Image Upload (spans full width) */}
//                             <input
//                                 type="file"
//                                 name="image"
//                                 onChange={handleChange}
//                                 className="border p-2 rounded-lg w-full col-span-1 md:col-span-3"
//                             />

//                             {/* Buttons */}
//                             <div className="flex justify-end gap-3 col-span-1 md:col-span-3 mt-4">
//                                 <button
//                                     type="button"
//                                     onClick={() => setModalOpen(false)}
//                                     className="px-6 py-2 bg-gray-300 rounded-lg font-medium hover:bg-gray-400 transition"
//                                 >
//                                     Cancel
//                                 </button>
//                                 <button
//                                     type="submit"
//                                     className="px-6 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition"
//                                 >
//                                     Save
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}

//         </div>
//     </>
// }

// export default MyEvents;




import React, { useState } from "react";
import { useDeleteEventMutation, useGetMyEventsQuery, useUpdateEventMutation } from "../../redux/apis/eventApi";
import { useNavigate } from "react-router-dom";

const MyEvents = () => {
    const navigate = useNavigate();
    const { data, isLoading, isError, refetch } = useGetMyEventsQuery();
    const events = data || [];

    const [updateEvent] = useUpdateEventMutation();
    const [deleteEvent] = useDeleteEventMutation();

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        date: "",
        time: "",
        venue: "",
        city: "",
        organizerName: "",
        organizerContact: "",
        tickets: [],
        image: null,
    });

    const openModal = (event) => {
        setSelectedEvent(event);
        setFormData({
            title: event.title || "",
            description: event.description || "",
            category: event.category || "",
            date: event.date ? new Date(event.date).toISOString().split("T")[0] : "",
            time: event.time || "",
            venue: event.venue || "",
            city: event.city || "",
            organizerName: event.organizerName || "",
            organizerContact: event.organizerContact || "",
            tickets: Array.isArray(event.tickets)
                ? event.tickets.map((t) => ({
                    type: t.type || "",
                    price: t.price || "",
                    available: t.available || "",
                }))
                : [],
            image: null,
        });
        setModalOpen(true);
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setFormData({ ...formData, [name]: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    // ✅ Ticket change handler
    const handleTicketChange = (index, field, value) => {
        const updatedTickets = [...formData.tickets];
        updatedTickets[index][field] = value;
        setFormData({ ...formData, tickets: updatedTickets });
    };

    const addTicket = () => {
        setFormData({
            ...formData,
            tickets: [...formData.tickets, { type: "", price: "", available: "" }],
        });
    };

    const removeTicket = (index) => {
        const updatedTickets = formData.tickets.filter((_, i) => i !== index);
        setFormData({ ...formData, tickets: updatedTickets });
    };

    // ✅ FRONTEND fix for ticket array (JSON handling)
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedEvent) return;

        try {
            const dataToSend = new FormData();
            Object.keys(formData).forEach((key) => {
                if (key === "tickets") {
                    // ✅ Convert array safely before sending
                    const cleanTickets = formData.tickets.map((t) => ({
                        type: String(t.type || "").trim(),
                        price: Number(t.price || 0),
                        available: Number(t.available || 0),
                    }));
                    dataToSend.append("tickets", JSON.stringify(cleanTickets));
                } else if (formData[key] !== null && formData[key] !== "") {
                    dataToSend.append(key, formData[key]);
                }
            });

            await updateEvent({ id: selectedEvent._id, formData: dataToSend }).unwrap();

            alert("🎉 Event updated successfully!");
            setModalOpen(false);
            refetch();
        } catch (err) {
            console.error(err);
            alert("❌ Update failed");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this event?")) return;
        try {
            await deleteEvent(id).unwrap();
            alert("✅ Event deleted successfully!");
            refetch();
        } catch (err) {
            console.error(err);
            alert("❌ Delete failed");
        }
    };

    if (isLoading) return <p>Loading...</p>;
    if (isError) return <p>Failed to load events</p>;

    return (
        <>
            <div className="bg-white ps-7 text-2xl font-serif">
                <h1>My Events</h1>
            </div>

            <div className="p-4 bg-white min-h-screen">
                <div className="grid md:grid-cols-3 gap-6">
                    {events.length === 0 ? (
                        <p className="text-center text-gray-500 mt-10">No events found</p>
                    ) : (
                        events.map((event) => (
                            <div
                                key={event._id}
                                onClick={() => navigate(`/admin/eventdashboard/${event._id}`)}
                                className="relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                            >
                                <div className="absolute top-3 left-3 bg-gray-600 text-white font-bold px-3 py-2 rounded-lg text-center">
                                    <div className="text-lg">{new Date(event.date).getDate()}</div>
                                    <div className="text-xs uppercase">
                                        {new Date(event.date).toLocaleString("default", { month: "short" })}
                                    </div>
                                </div>

                                <div className="overflow-hidden h-48 rounded-t-xl">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                                    />
                                </div>

                                <div className="p-4">
                                    <h3 className="font-bold text-xl mb-2 text-gray-800">{event.title}</h3>
                                    <div className="text-gray-600 text-sm mb-1">🤵‍♂️ {event.organizerName}</div>
                                    <div className="text-gray-600 text-sm mb-1">📞 {event.organizerContact}</div>
                                    <div className="text-gray-600 text-sm mb-1">📍 {event.venue}</div>
                                    <div className="text-gray-600 text-sm mb-1">🏙️ {event.city}</div>

                                    {event.tickets?.length > 0 && (
                                        <div className="mb-4">
                                            <h4 className="font-semibold text-purple-600 mb-1">Tickets:</h4>
                                            <ul className="text-gray-600 text-sm">
                                                {event.tickets.map((ticket, i) => (
                                                    <li key={i}>
                                                        {ticket.type} - ₹{ticket.price} ({ticket.available} available)
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    <div className="flex justify-between gap-2 mt-4">
                                        <button
                                            className="flex-1 bg-blue-600 text-white rounded-lg py-2 font-semibold hover:bg-orange-700 transition"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                openModal(event);
                                            }}
                                        >
                                            Update
                                        </button>
                                        <button
                                            className="flex-1 bg-red-500 text-white rounded-lg py-2 font-semibold hover:bg-red-600 transition"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleDelete(event._id);
                                            }}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {modalOpen && (
                    <div className="fixed inset-0 flex justify-center items-center z-50 p-4 bg-black/40">
                        <div className="bg-white p-6 rounded-xl w-full max-w-3xl shadow-lg overflow-y-auto max-h-[90vh]">
                            <h2 className="text-2xl font-bold mb-6 text-gray-800">Update Event</h2>
                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {/* Inputs */}
                                <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" className="border p-2 rounded-lg" required />
                                <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="Category" className="border p-2 rounded-lg" required />
                                <input type="date" name="date" value={formData.date} onChange={handleChange} className="border p-2 rounded-lg" required />
                                <input type="time" name="time" value={formData.time} onChange={handleChange} className="border p-2 rounded-lg" required />
                                <input type="text" name="venue" value={formData.venue} onChange={handleChange} placeholder="Venue" className="border p-2 rounded-lg" required />
                                <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City" className="border p-2 rounded-lg" required />
                                <input type="text" name="organizerName" value={formData.organizerName} onChange={handleChange} placeholder="Organizer Name" className="border p-2 rounded-lg" required />
                                <input type="text" name="organizerContact" value={formData.organizerContact} onChange={handleChange} placeholder="Organizer Contact" className="border p-2 rounded-lg" required />

                                {/* ✅ Tickets Section */}
                                <div className="col-span-1 md:col-span-3">
                                    <h3 className="font-semibold text-purple-700 mb-2">Tickets</h3>
                                    {formData.tickets.map((ticket, index) => (
                                        <div key={index} className="grid grid-cols-3 gap-2 mb-2 items-center">
                                            <input
                                                type="text"
                                                placeholder="Type"
                                                value={ticket.type}
                                                onChange={(e) => handleTicketChange(index, "type", e.target.value)}
                                                className="border p-2 rounded-lg"
                                            />
                                            <input
                                                type="number"
                                                placeholder="Price"
                                                value={ticket.price}
                                                onChange={(e) => handleTicketChange(index, "price", e.target.value)}
                                                className="border p-2 rounded-lg"
                                            />
                                            <input
                                                type="number"
                                                placeholder="Available"
                                                value={ticket.available}
                                                onChange={(e) => handleTicketChange(index, "available", e.target.value)}
                                                className="border p-2 rounded-lg"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeTicket(index)}
                                                className="text-red-500 font-bold col-span-3 text-right hover:text-red-700"
                                            >
                                                ❌ Remove
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={addTicket}
                                        className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-600 transition"
                                    >
                                        ➕ Add Ticket
                                    </button>
                                </div>

                                <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className="border p-2 rounded-lg col-span-3" required />
                                <input type="file" name="image" onChange={handleChange} className="border p-2 rounded-lg col-span-3" />

                                <div className="flex justify-end gap-3 col-span-3 mt-4">
                                    <button type="button" onClick={() => setModalOpen(false)} className="px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">
                                        Cancel
                                    </button>
                                    <button type="submit" className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                                        Save
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default MyEvents;

