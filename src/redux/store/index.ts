import { configureStore } from "@reduxjs/toolkit"
import { setupListeners } from "@reduxjs/toolkit/query"
import userReducer from "@/redux/services/user/userSlice"
import { userApi } from "@/redux/services/user/userApi"

export const store = configureStore({
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat([userApi.middleware]),
  reducer: {
    usersLocal: userReducer,
    [userApi.reducerPath]: userApi.reducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

setupListeners(store.dispatch)
