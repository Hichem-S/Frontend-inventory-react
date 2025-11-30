import React from 'react'
import { Row, Col, Input, Select, Button, Space } from 'antd'
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons'
import { useDispatch, useSelector } from 'react-redux'
import { setFilters, clearFilters } from '../../store/slices/equipmentSlice'

const { Search } = Input
const { Option } = Select

const EquipmentFilters = () => {
  const dispatch = useDispatch()
  const filters = useSelector(state => state.equipment.filters)

  const handleSearch = (value) => {
  dispatch(setFilters({ search: value }))
}
  const handleCategoryChange = (value) => {
    dispatch(setFilters({ category: value }))
  }

  const handleStatusChange = (value) => {
    dispatch(setFilters({ status: value }))
  }

  const handleClearFilters = () => {
    dispatch(clearFilters())
  }

  return (
    <Row gutter={16} align="middle">
      <Col span={8}>
        <Input
          placeholder="Rechercher par nom ou marque..."
          allowClear
          value={filters.search}
          onChange={(e) => handleSearch(e.target.value)}
          prefix={<SearchOutlined />}
          style={{ width: '100%' }}
            />
      </Col>
      <Col span={6}>
        <Select
          placeholder="Catégorie"
          style={{ width: '100%' }}
          allowClear
          onChange={handleCategoryChange}
          value={filters.category || undefined}
        >
          <Option value="desktop">Ordinateur Bureau</Option>
          <Option value="laptop">Portable</Option>
          <Option value="projector">Projecteur</Option>
          <Option value="printer">Imprimante</Option>
        </Select>
      </Col>
      <Col span={6}>
        <Select
          placeholder="Statut"
          style={{ width: '100%' }}
          allowClear
          onChange={handleStatusChange}
          value={filters.status || undefined}
        >
          <Option value="available">Disponible</Option>
          <Option value="in_use">En usage</Option>
          <Option value="maintenance">Maintenance</Option>
          <Option value="retired">Retiré</Option>
        </Select>
      </Col>
      <Col span={4}>
        <Button 
          icon={<ReloadOutlined />} 
          onClick={handleClearFilters}
          style={{ width: '100%' }}
        >
          Réinitialiser
        </Button>
      </Col>
    </Row>
  )
}

export default EquipmentFilters