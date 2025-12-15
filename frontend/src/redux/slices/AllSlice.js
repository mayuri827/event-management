import { createSlice } from "@reduxjs/toolkit"
import { adminApi } from "../apis/adminApi"
import { customerApi } from "../apis/customerApi"



const AllSlice = createSlice({
    name: "AllSlices",
    initialState: {
        admin: JSON.parse(localStorage.getItem("admin")),
        customer: JSON.parse(localStorage.getItem("customer"))
    },
    reducers: {
        AdminLogout: (state, { payload }) => {
            localStorage.removeItem("admin")
            state.admin = null
        },
        CustomerLogout: (state) => {
            localStorage.removeItem("customer")
            state.customer = null
        }
    },
    extraReducers: builder => builder

        //admin
        .addMatcher(adminApi.endpoints.LoginAdmin.matchFulfilled, (state, { payload }) => {
            state.admin = payload
        })
        .addMatcher(adminApi.endpoints.LogoutAdmin.matchFulfilled, (state, { payload }) => {
            state.admin = null
        })

        //customer
        .addMatcher(customerApi.endpoints.LoginCustomer.matchFulfilled, (state, { payload }) => {
            state.customer = payload
            localStorage.setItem("customer", JSON.stringify(payload))
        })


})

export const { invalidate } = AllSlice.actions
export default AllSlice.reducer