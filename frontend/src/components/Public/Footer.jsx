import React from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-black text-white py-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 px-6 md:px-12">

                {/* Left Section */}
                <div>
                    <h2 className="text-xl font-bold">
                        LIVE <span className="text-purple-500">ENTERTAINMENT</span>
                    </h2>
                    <p className="text-gray-400 mt-3 text-sm">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sit eget
                        feugiat nunc dapibus platea risus dictumst elit.
                    </p>
                    <div className="flex gap-3 mt-4">
                        <FaFacebookF className="w-8 h-8 p-2 rounded-full bg-purple-600 cursor-pointer hover:bg-purple-700 transition" />
                        <FaTwitter className="w-8 h-8 p-2 rounded-full bg-purple-600 cursor-pointer hover:bg-purple-700 transition" />
                        <FaLinkedinIn className="w-8 h-8 p-2 rounded-full bg-purple-600 cursor-pointer hover:bg-purple-700 transition" />
                    </div>
                </div>

                {/* Plan Events */}
                <div>
                    <h3 className="font-bold mb-3">Plan Events</h3>
                    <ul className="space-y-1 text-gray-400 text-sm">
                        <li>Create and Set Up</li>
                        <li>Sell Tickets</li>
                        <li>Online RSVP</li>
                        <li>Online Events</li>
                    </ul>
                </div>

                {/* Outside Live */}
                <div>
                    <h3 className="font-bold mb-3">Outside Live</h3>
                    <ul className="space-y-1 text-gray-400 text-sm">
                        <li>About Us</li>
                        <li>Press</li>
                        <li>Contact Us</li>
                        <li>Help Center</li>
                        <li>How it Works</li>
                        <li>Privacy</li>
                        <li>Terms</li>
                    </ul>
                </div>

                {/* Subscribe */}
                <div>
                    <h3 className="font-bold mb-3">Stay In The Loop</h3>
                    <p className="text-gray-400 text-sm mb-4">
                        Join our mailing list to stay in the loop with our newest Event
                        and concert updates.
                    </p>
                    <div className="flex flex-col sm:flex-row">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="p-3 rounded-t-full sm:rounded-l-full sm:rounded-tr-none w-full text-black focus:outline-none bg-white"
                        />
                        <button className="bg-purple-600 px-5 py-3 rounded-b-full sm:rounded-r-full sm:rounded-bl-none text-white hover:bg-purple-700 transition">
                            Subscribe Now
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
