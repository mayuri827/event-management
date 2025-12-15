import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const paymentApi = createApi({
    reducerPath: "paymentApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/payment`, credentials: "include" }),
    tagTypes: ["paymentapi"],
    endpoints: (builder) => {
        return {
            getBookingHistory: builder.query({
                query: () => {
                    return {
                        url: "/bookings", // URL me adminId pass kar rahe hain
                        method: "GET"
                    };
                },
                providesTags: ["paymentapi"],
                transformResponse: data => data.bookings

            }),

            BookingPayment: builder.mutation({
                query: (userData) => ({
                    url: "/order",
                    method: "POST",
                    body: userData,
                }),
                invalidatesTags: ["paymentapi"],
            }),
            VerifyPayment: builder.mutation({
                query: (verifyData) => ({
                    url: "/verify",
                    method: "POST",
                    body: verifyData,
                }),
                invalidatesTags: ["paymentapi"],
            }),

        }
    }
})

export const {
    useBookingPaymentMutation,
    useGetBookingHistoryQuery,
    useVerifyPaymentMutation
} = paymentApi