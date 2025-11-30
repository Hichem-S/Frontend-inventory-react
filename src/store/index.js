import { configureStore } from '@reduxjs/toolkit'
import equipmentSlice from './slices/equipmentSlice'

export const store = configureStore({
  reducer: {
    equipment: equipmentSlice,
    // We'll add more slices later (stock, auth, etc.)
  },
})

export default store