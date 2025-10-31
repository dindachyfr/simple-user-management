// userSlice.ts
import { createSelector } from "@reduxjs/toolkit"
import type { RootState } from "@/redux/store"

const selectList = (state: RootState) => state.usersLocal.list
const selectQuery = (state: RootState) => state.usersLocal.query
const selectId = (state: RootState) => state.usersLocal.id

export const selectFilteredUsers = createSelector([selectList, selectQuery], (users, query) => {
  if (!query) return users
  return users.filter((user) => user.name.toLowerCase().includes(query.toLowerCase()))
})

export const selectDetailUser = createSelector([selectList, selectId], (users, id) => {
  if (id) return users.find((x) => x.id == id)
  else return null
})
