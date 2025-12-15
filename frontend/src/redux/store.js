import { configureStore } from "@reduxjs/toolkit"
import { eventApi } from "./apis/eventApi"
import { adminApi } from "./apis/adminApi"
import AllSlice from "./slices/AllSlice"
import { customerApi } from "./apis/customerApi"
import { paymentApi } from "./apis/paymentApi"


const reduxStore = configureStore({
    reducer: {
        [eventApi.reducerPath]: eventApi.reducer,
        [adminApi.reducerPath]: adminApi.reducer,
        [customerApi.reducerPath]: customerApi.reducer,
        [paymentApi.reducerPath]: paymentApi.reducer,
        adminauth: AllSlice
    },
    middleware: def => [...def(),
    eventApi.middleware,
    adminApi.middleware,
    customerApi.middleware,
    paymentApi.middleware
    ]
})

export default reduxStore