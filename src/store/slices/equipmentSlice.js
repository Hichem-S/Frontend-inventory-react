import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { equipmentApi } from '../../services/equipmentApi'  // CORRECT PATH

// Async thunks
export const fetchEquipment = createAsyncThunk(
  'equipment/fetchEquipment',
  async (_, { rejectWithValue }) => {
    try {
      return await equipmentApi.getAllEquipment()
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const createEquipment = createAsyncThunk(
  'equipment/createEquipment',
  async (equipmentData, { rejectWithValue }) => {
    try {
      return await equipmentApi.createEquipment(equipmentData)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const updateEquipment = createAsyncThunk(
  'equipment/updateEquipment',
  async ({ id, equipmentData }, { rejectWithValue }) => {
    try {
      return await equipmentApi.updateEquipment(id, equipmentData)
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

export const deleteEquipment = createAsyncThunk(
  'equipment/deleteEquipment',
  async (id, { rejectWithValue }) => {
    try {
      await equipmentApi.deleteEquipment(id)
      return id
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const equipmentSlice = createSlice({
  name: 'equipment',
  initialState: {
    items: [],
    loading: false,
    error: null,
    filters: {
      category: '',
      status: '',
      search: ''
    }
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    clearFilters: (state) => {
      state.filters = { category: '', status: '', search: '' }
    },
    clearError: (state) => {
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Equipment
      .addCase(fetchEquipment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchEquipment.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchEquipment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // Create Equipment
      .addCase(createEquipment.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
      .addCase(createEquipment.rejected, (state, action) => {
        state.error = action.payload
      })
      // Update Equipment
      .addCase(updateEquipment.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item._id === action.payload._id)
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })
      .addCase(updateEquipment.rejected, (state, action) => {
        state.error = action.payload
      })
      // Delete Equipment
      .addCase(deleteEquipment.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item._id !== action.payload)
      })
      .addCase(deleteEquipment.rejected, (state, action) => {
        state.error = action.payload
      })
  }
})

export const { setFilters, clearFilters, clearError } = equipmentSlice.actions
export default equipmentSlice.reducer