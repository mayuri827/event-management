import React from 'react'
import { FaSearch, FaTicketAlt, FaCreditCard } from "react-icons/fa";

const About = () => {
    return (
        <div className="bg-black text-white py-16 px-6 md:px-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                {/* Left Section */}
                <div>
                    <p className="text-fuchsia-600 font-semibold mb-2 text-center md:text-left">
                        BOOK NOW
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center md:text-left">
                        How to Buy Tickets
                    </h2>

                    <div className="space-y-6">
                        {/* Step 1 */}
                        <div className="flex items-start space-x-4">
                            <div className="bg-fuchsia-800 p-3 rounded-lg flex-shrink-0">
                                <FaSearch size={22} />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Search Your Favourite Event</h3>
                                <p className="text-gray-400 text-sm">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.
                                </p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex items-start space-x-4">
                            <div className="bg-fuchsia-800 p-3 rounded-lg flex-shrink-0">
                                <FaTicketAlt size={22} />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Book the Tickets</h3>
                                <p className="text-gray-400 text-sm">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.
                                </p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex items-start space-x-4">
                            <div className="bg-fuchsia-800 p-3 rounded-lg flex-shrink-0">
                                <FaCreditCard size={22} />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Complete Payment</h3>
                                <p className="text-gray-400 text-sm">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section (Image) */}
                <div className="flex justify-center md:justify-end">
                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfHHS3V8tSxunCODE1_BQyGTtztbIMAqu62ZhJnjdY7xnkfhtk"
                        alt="Event"
                        className="rounded-2xl shadow-lg w-full max-w-sm md:max-w-md lg:max-w-lg object-cover"
                    />
                </div>
            </div>
        </div>
    )
}

export default About
