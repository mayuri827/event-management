import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const customerApi = createApi({
    reducerPath: "customerApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/customer`, credentials: "include" }),
    tagTypes: ["customerApi"],
    endpoints: (builder) => {
        return {
            RegisterCustomer: builder.mutation({
                query: userData => {
                    return {
                        url: "/customer-register",
                        method: "POST",
                        body: userData
                    }
                },
                providesTags: ["customerApi"]
            }),
            LoginCustomer: builder.mutation({
                query: userData => {
                    return {
                        url: "/customer-login",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.setItem("customer", JSON.stringify(data.result))
                    return data.result
                },
                invalidatesTags: ["customerApi"]
            }),
            LogoutCustomer: builder.mutation({
                query: userData => {
                    return {
                        url: "/customer-logout",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.removeItem("customer")
                    return data.result
                },
                invalidatesTags: ["customerApi"]
            }),

        }
    }
})

export const {
    useRegisterCustomerMutation,
    useLoginCustomerMutation,
    useLogoutCustomerMutation } = customerApi






