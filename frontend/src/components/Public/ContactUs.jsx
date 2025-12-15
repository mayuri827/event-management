import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactUs = () => {
    return (
        <div className="bg-black text-white min-h-screen">
            {/* Header */}


            {/* Contact Information */}
            <section className="max-w-6xl mx-auto px-6 py-10">
                <h2 className="text-center text-5xl font-extrabold text-gray-700">
                    Contact US
                </h2>
                <h3 className="text-center text-2xl font-semibold mt-2">
                    Contact Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 text-center">
                    <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
                        <div className="flex justify-center text-yellow-400 text-3xl mb-4">
                            <FaPhoneAlt />
                        </div>
                        <h4 className="text-lg font-semibold">+82 543 6544</h4>
                        <p className="text-gray-400 mt-2">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit ut elit
                            tellus.
                        </p>
                    </div>

                    <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
                        <div className="flex justify-center text-yellow-400 text-3xl mb-4">
                            <FaEnvelope />
                        </div>
                        <h4 className="text-lg font-semibold">mail@grance.co</h4>
                        <p className="text-gray-400 mt-2">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit ut elit
                            tellus.
                        </p>
                    </div>

                    <div className="bg-gray-900 p-6 rounded-2xl shadow-lg">
                        <div className="flex justify-center text-yellow-400 text-3xl mb-4">
                            <FaMapMarkerAlt />
                        </div>
                        <h4 className="text-lg font-semibold">London Eye, UK</h4>
                        <p className="text-gray-400 mt-2">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit ut elit
                            tellus.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="max-w-4xl mx-auto px-6 py-12">
                <h2 className="text-5xl font-extrabold text-gray-700">Form</h2>
                <h3 className="text-2xl font-bold mt-2">Get In Touch !!</h3>
                <p className="text-gray-400 mt-2 mb-6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>

                <form className="space-y-4">
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full p-3 rounded-md bg-transparent border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                    <input
                        type="text"
                        placeholder="Phone"
                        className="w-full p-3 rounded-md bg-transparent border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                    <input
                        type="text"
                        placeholder="Name"
                        className="w-full p-3 rounded-md bg-transparent border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                    <textarea
                        rows="4"
                        placeholder="Message"
                        className="w-full p-3 rounded-md bg-transparent border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                    <button
                        type="submit"
                        className="bg-yellow-400 text-black px-6 py-3 rounded-md font-semibold hover:bg-yellow-500 transition"
                    >
                        Submit Button
                    </button>
                </form>
            </section>

            {/* Google Map */}
            <div className="w-full h-80">
                <iframe
                    className="w-full h-full"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19801.07073490658!2d-0.124625485943631!3d51.50329780044013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604bf8a2c7b91%3A0x2a57b8c39e10abf0!2sLondon%20Eye!5e0!3m2!1sen!2suk!4v1695034054621!5m2!1sen!2suk"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Map"
                ></iframe>
            </div>
        </div>
    );
};

export default ContactUs;
