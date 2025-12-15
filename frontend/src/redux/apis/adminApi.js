import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const adminApi = createApi({
    reducerPath: "adminApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BACKEND_URL}/admin`, credentials: "include" }),
    tagTypes: ["adminApi"],
    endpoints: (builder) => {
        return {
            RegisterAdmin: builder.mutation({
                query: (formData) => {
                    return {
                        url: "/admin-Register",
                        method: "POST",
                        body: formData
                    }
                },
                providesTags: ["adminApi"]
            }),
            LoginAdmin: builder.mutation({
                query: (userData) => {
                    return {
                        url: "/admin-Login",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.setItem("admin", JSON.stringify(data.result))
                    return data.result
                },
                invalidatesTags: ["adminApi"]
            }),
            LogoutAdmin: builder.mutation({
                query: userData => {
                    return {
                        url: "/admin-logout",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.removeItem("admin")
                    return data.result
                },
                invalidatesTags: ["adminApi"]
            }),



            GetAdminData: builder.query({
                query: () => {
                    return {
                        url: "/admin-profile-fetch",
                        method: "GET"
                    }
                },
                transformResponse: data => data.result,
                providesTags: ["adminApi"]
            }),

            updateProfile: builder.mutation({
                query: ({ id, formData }) => ({
                    url: `/admin-profile-update/${id}`,
                    method: "PUT",
                    body: formData,
                }),
                invalidatesTags: ["adminApi"],
            }),






        }
    }
})

export const {
    useLoginAdminMutation, useLogoutAdminMutation, useRegisterAdminMutation,
    useGetAdminDataQuery, useUpdateProfileMutation
} = adminApi
