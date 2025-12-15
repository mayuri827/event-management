import React from "react";
import { FaCar, FaTrain, FaMotorcycle, FaWalking } from "react-icons/fa"
import { useGetevnetQuery } from "../../redux/apis/eventApi";

const VenueDetails = () => {
    const { data, isSuccess } = useGetevnetQuery()
    return (
        <div className="bg-white p-4 shadow-md rounded-md">
            {/* Title */}
            <h2 className="text-lg font-semibold mb-1">Venue Details</h2>

            {/* Venue Name + Address */}
            <div className="text-center">
                <h3 className="text-blue-600 font-bold">Secaucus Rec Center</h3>
                <p className="text-sm text-gray-600">
                    1200 Koelle Boulevard , Secaucus , NJ 07094
                </p>
            </div>

            {/* Icons */}
            <div className="flex justify-center gap-4 my-3 text-2xl text-gray-700">
                <FaCar className="hover:text-blue-500" />
                <FaTrain className="hover:text-blue-500" />
                <FaMotorcycle className="hover:text-blue-500" />
                <FaWalking className="hover:text-blue-500" />
            </div>

            {/* Map */}
            <div className="w-full h-96">
                <iframe
                    title="venue-map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3026.7860587404545!2d-74.0653099235371!3d40.78046063469144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f7a1d60dfce1%3A0x32b57a7e7c52b6a2!2sSecaucus%20Recreation%20Center!5e0!3m2!1sen!2sin!4v1693924866575!5m2!1sen!2sin"
                    className="w-full h-full border rounded-md"
                    allowFullScreen=""
                    loading="lazy"
                ></iframe>
            </div>
        </div>
    );
};

export default VenueDetails
