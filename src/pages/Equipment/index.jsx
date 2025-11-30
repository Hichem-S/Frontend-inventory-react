import React from 'react'
import { Card } from 'antd'
import EquipmentTable from '../../components/equipment/EquipmentTable'
import EquipmentFilters from '../../components/equipment/EquipmentFilters'

const EquipmentPage = () => {
  return (
    <div>
      <h1 style={{ marginBottom: 16 }}>Gestion des Équipements</h1>

      <Card>
        <EquipmentFilters />
        <div style={{ marginTop: 16 }}>
          <EquipmentTable />
        </div>
      </Card>
    </div>
  )
}

export default EquipmentPage