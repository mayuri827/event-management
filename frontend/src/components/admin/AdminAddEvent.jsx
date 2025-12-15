import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import { useAddeventMutation } from '../../redux/apis/eventApi';
import { toast } from 'react-toastify';
import clsx from 'clsx';
import * as yup from 'yup';

const validationSchema = yup.object({
    title: yup.string().required("Title is required"),
    category: yup.string().required("Category is required"),
    date: yup.date().required("Date is required"),
    time: yup.string().required("Time is required"),
    venue: yup.string().required("Venue is required"),
    city: yup.string().required("City is required"),
    organizerName: yup.string().required("Organizer Name is required"),
    organizerContact: yup.string().required("Organizer Contact is required"),
    description: yup.string().required("Description is required"),
});

const AdminAddEvent = () => {
    const [addevent, { isError, isSuccess }] = useAddeventMutation()

    const formik = useFormik({
        initialValues: {
            title: '',
            description: '',
            category: '',
            date: '',
            time: '',
            venue: '',
            city: '',
            organizerName: '',
            organizerContact: '',
            image: "",
            tickets: [{ type: '', price: '', available: '' }],
        },
        validationSchema,
        onSubmit: async (values, { resetForm }) => {
            const fd = new FormData()
            fd.append('title', values.title)
            fd.append('description', values.description)
            fd.append('category', values.category)
            fd.append('date', values.date)
            fd.append('time', values.time)
            fd.append('venue', values.venue)
            fd.append('city', values.city)
            fd.append('organizerName', values.organizerName)
            fd.append('organizerContact', values.organizerContact)
            fd.append('image', values.image)
            fd.append('tickets', JSON.stringify(values.tickets))
            addevent(fd);
            resetForm();
        },
    });

    useEffect(() => {
        if (isError) toast.error('Event Add fail')
    }, [isError])

    useEffect(() => {
        if (isSuccess) toast.success('Event Add Successfully!')
    }, [isSuccess])

    const handleTicketChange = (index, field, value) => {
        const updatedTickets = [...formik.values.tickets]
        updatedTickets[index][field] = value
        formik.setFieldValue('tickets', updatedTickets)
    }

    const addTicket = () => {
        formik.setFieldValue('tickets', [
            ...formik.values.tickets,
            { type: '', price: '', available: '' }
        ])
    }

    const handleClass = (field) =>
        clsx("flex-1 border p-2 rounded focus:outline-none focus:ring-2", {
            "border-red-500 ring-red-300": formik.touched[field] && formik.errors[field],
            "border-green-500 ring-green-300": formik.touched[field] && !formik.errors[field],
            "border-gray-300": !formik.touched[field],
        })

    return <>
        <div className='bg-white ps-7 text-2xl font-serif'>
            <h1>Add-Event</h1>
        </div>
        <div className="min-h-screen flex justify-center items-center bg-white p-6">
            <div className="card w-full max-w-3xl bg-white shadow-2xl rounded-3xl p-8 md:p-12 border border-purple-100">
                <h2 className="text-4xl font-extrabold text-center text-purple-700 mb-8 tracking-wide">
                    Add Event
                </h2>

                <form onSubmit={formik.handleSubmit} className="space-y-6">

                    {/* Title + Category */}
                    <div className="flex flex-col md:flex-row gap-5">
                        <input
                            type="text"
                            placeholder="Title"
                            {...formik.getFieldProps('title')}
                            className={handleClass("title") + " placeholder-purple-300 bg-purple-50 focus:bg-white transition-colors"}
                        />
                        <input
                            type="text"
                            placeholder="Category"
                            {...formik.getFieldProps('category')}
                            className={handleClass("category") + " placeholder-purple-300 bg-purple-50 focus:bg-white transition-colors"}
                        />
                    </div>

                    {/* Date + Time */}
                    <div className="flex flex-col md:flex-row gap-5">
                        <input
                            type="date"
                            {...formik.getFieldProps('date')}
                            className={handleClass("date") + " placeholder-purple-300 bg-purple-50 focus:bg-white transition-colors"}
                        />
                        <input
                            type="time"
                            {...formik.getFieldProps('time')}
                            className={handleClass("time") + " placeholder-purple-300 bg-purple-50 focus:bg-white transition-colors"}
                        />
                    </div>

                    {/* Venue + City */}
                    <div className="flex flex-col md:flex-row gap-5">
                        <input
                            type="text"
                            placeholder="Venue"
                            {...formik.getFieldProps('venue')}
                            className={handleClass("venue") + " placeholder-purple-300 bg-purple-50 focus:bg-white transition-colors"}
                        />
                        <input
                            type="text"
                            placeholder="City"
                            {...formik.getFieldProps('city')}
                            className={handleClass("city") + " placeholder-purple-300 bg-purple-50 focus:bg-white transition-colors"}
                        />
                    </div>

                    {/* Organizer Name + Contact */}
                    <div className="flex flex-col md:flex-row gap-5">
                        <input
                            type="text"
                            placeholder="Organizer Name"
                            {...formik.getFieldProps('organizerName')}
                            className={handleClass("organizerName") + " placeholder-purple-300 bg-purple-50 focus:bg-white transition-colors"}
                        />
                        <input
                            type="text"
                            placeholder="Organizer Contact"
                            {...formik.getFieldProps('organizerContact')}
                            className={handleClass("organizerContact") + " placeholder-purple-300 bg-purple-50 focus:bg-white transition-colors"}
                        />
                    </div>

                    {/* Description */}
                    <textarea
                        placeholder="Description"
                        {...formik.getFieldProps('description')}
                        className={handleClass("description") + " placeholder-purple-300 bg-purple-50 focus:bg-white transition-colors resize-none w-full h-32 rounded-xl p-4 shadow-inner"}
                    />

                    {/* Image Upload */}
                    <input
                        type="file"
                        onChange={(e) => formik.setFieldValue('image', e.currentTarget.files[0])}
                        className="w-full border p-3 rounded-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-400 bg-purple-50 hover:bg-purple-100 transition-colors"
                    />

                    {/* Tickets */}
                    <div className="mt-6">
                        <h3 className="font-semibold text-purple-700 mb-4 text-lg">Tickets</h3>
                        {formik.values.tickets.map((ticket, index) => (
                            <div key={index} className="flex flex-col sm:flex-row gap-4 mb-4">
                                <input
                                    type="text"
                                    placeholder="Type"
                                    value={ticket.type}
                                    onChange={(e) => handleTicketChange(index, 'type', e.target.value)}
                                    className="flex-1 border p-3 rounded-xl focus:ring-2 focus:ring-purple-400 bg-purple-50 placeholder-purple-300 transition-colors"
                                />
                                <input
                                    type="number"
                                    placeholder="Price"
                                    value={ticket.price}
                                    onChange={(e) => handleTicketChange(index, 'price', e.target.value)}
                                    className="flex-1 border p-3 rounded-xl focus:ring-2 focus:ring-purple-400 bg-purple-50 placeholder-purple-300 transition-colors"
                                />
                                <input
                                    type="number"
                                    placeholder="Available"
                                    value={ticket.available}
                                    onChange={(e) => handleTicketChange(index, 'available', e.target.value)}
                                    className="flex-1 border p-3 rounded-xl focus:ring-2 focus:ring-purple-400 bg-purple-50 placeholder-purple-300 transition-colors"
                                />
                            </div>
                        ))}
                        <button type="button" onClick={addTicket} className="text-purple-600 hover:underline font-medium">
                            + Add Ticket
                        </button>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white p-4 rounded-2xl mt-6 font-bold shadow-lg hover:scale-105 transform transition-all"
                    >
                        Add Event
                    </button>
                </form>
            </div>
        </div>

    </>
};

export default AdminAddEvent
