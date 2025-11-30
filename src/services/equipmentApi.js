import axios from 'axios'

const API_BASE_URL = 'http://localhost:3000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

class EquipmentApi {
  async getAllEquipment() {
    try {
      const response = await api.get('/equipment')
      return response.data.equipment || []
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch equipment')
    }
  }

  async getEquipmentById(id) {
    try {
      const response = await api.get(`/equipment/${id}`)
      return response.data.equipment
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch equipment')
    }
  }

  async createEquipment(equipmentData) {
    try {
      // Transform to match backend schema
      const backendData = {
        name: equipmentData.name,
        model: equipmentData.model,
        serialNumber: equipmentData.serialNumber,
        category: equipmentData.category,
        status: equipmentData.status,
        condition: equipmentData.condition,
        specifications: {
          manufacturer: equipmentData.manufacturer,
          // Add other specs if needed
          dimensions: {
            unit: 'cm'
          }
        },
        location: {
          specificLocation: equipmentData.location
        },
        purchaseInfo: {
          purchaseDate: equipmentData.purchaseDate,
          purchasePrice: equipmentData.purchasePrice,
          vendor: {
            name: equipmentData.vendorName
          }
        },
        notes: equipmentData.notes
      }

      const response = await api.post('/equipment', backendData)
      return response.data.equipment
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create equipment')
    }
  }

  async updateEquipment(id, equipmentData) {
    try {
      const backendData = {
        name: equipmentData.name,
        model: equipmentData.model,
        serialNumber: equipmentData.serialNumber,
        category: equipmentData.category,
        status: equipmentData.status,
        condition: equipmentData.condition,
        specifications: {
          manufacturer: equipmentData.manufacturer,
          dimensions: {
            unit: 'cm'
          }
        },
        location: {
          specificLocation: equipmentData.location
        },
        purchaseInfo: {
          purchaseDate: equipmentData.purchaseDate,
          purchasePrice: equipmentData.purchasePrice,
          vendor: {
            name: equipmentData.vendorName
          }
        },
        notes: equipmentData.notes
      }

      const response = await api.put(`/equipment/${id}`, backendData)
      return response.data.equipment
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update equipment')
    }
  }

  async deleteEquipment(id) {
    try {
      await api.delete(`/equipment/${id}`)
      return { success: true }
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete equipment')
    }
  }
}

export const equipmentApi = new EquipmentApi()