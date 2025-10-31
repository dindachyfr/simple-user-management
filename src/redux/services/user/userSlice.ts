import type { PayloadAction } from "@reduxjs/toolkit"
import { createSlice } from "@reduxjs/toolkit"
import type { User, UserForm } from "@/types"

interface UserState {
  list: User[]
  query: string
  id: number | null
}

const initialState: UserState = {
  list: [],
  query: "",
  id: null,
}

const profilePicture = "https://picsum.photos/200.webp"

const userSlice = createSlice({
  name: "usersLocal",
  initialState,
  reducers: {
    set: (state, action: PayloadAction<User[]>) => {
      state.list = action.payload.map((x: User) => {
        return {
          ...x,
          profilePicture: `${profilePicture}?random=${Math.floor(Math.random() * 1000)}`,
        }
      })
    },
    add: (state, action: PayloadAction<UserForm>) => {
      const data = {
        ...action.payload,
        profilePicture: `${profilePicture}?random=${Math.floor(Math.random() * 1000)}`,
        id: Math.random() * 1000,
      }
      state.list.push(data)
    },
    update: (state, action: PayloadAction<User>) => {
      const i = state.list.findIndex((x) => x.id === action.payload.id)
      if (i !== -1) {
        state.list[i] = { ...state.list[i], ...action.payload }
      }
    },
    remove: (state, action: PayloadAction<number>) => {
      state.list = state.list.filter((x) => x.id !== action.payload)
    },
    setQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload
    },
    setId: (state, action: PayloadAction<number | null>) => {
      state.id = action.payload
    },
  },
})

export const { set, add, update, remove, setQuery, setId } = userSlice.actions
export default userSlice.reducer
