import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const eventApi = createApi({
    reducerPath: "eventapi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/event`, credentials: "include" }),
    tagTypes: ["eventapi"],
    endpoints: (builder) => {
        return {
            addevent: builder.mutation({
                query: (userData) => {
                    return {
                        url: "/add-event",
                        method: "POST",
                        body: userData
                    }
                },
                invalidatesTags: ["eventapi"]

            }),
            getevnet: builder.query({
                query: () => {
                    return {
                        url: "/get-event",
                        method: "GET",
                        // body: userData
                    }
                },
                providesTags: ["eventapi"]

            }),


            getEventById: builder.query({
                query: (id) => {
                    return {
                        url: `/event/${id}`,
                        method: "GET",
                    };
                },
            }),

            getUpcomingEvents: builder.query({
                query: () => {
                    return {
                        url: "/upcoming-events",
                        method: "GET",
                    }
                },
            }),


            GetMyEvents: builder.query({
                query: () => ({
                    url: "/get-myevents",
                    method: "GET"
                }),
                transformResponse: (data) => data.events,
                providesTags: ["eventapi"]
            }),

            updateEvent: builder.mutation({
                query: ({ id, formData }) => ({
                    url: `/event-update/${id}`,
                    method: "PUT",
                    body: formData,
                }),
                invalidatesTags: ["Event"],
            }),
            deleteEvent: builder.mutation({
                query: (id) => ({
                    url: `/event-delete/${id}`,
                    method: "DELETE",
                }),
                invalidatesTags: ["Event"],
            }),





        }
    }
})

export const {
    useGetevnetQuery, useAddeventMutation, useGetEventByIdQuery, useGetUpcomingEventsQuery,
    useGetMyEventsQuery, useUpdateEventMutation, useDeleteEventMutation
} = eventApi
