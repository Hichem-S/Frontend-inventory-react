import React, { useState, useEffect } from 'react'
import { Table, Tag, Space, Button, Popconfirm, message } from 'antd'
import { EditOutlined, DeleteOutlined, EyeOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'  // ← ADD THIS IMPORT
import { fetchEquipment, deleteEquipment } from '../../store/slices/equipmentSlice'
import EquipmentForm from './EquipmentForm'

const EquipmentTable = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()  // ← ADD THIS HOOK
  const { items: equipment, loading, error } = useSelector(state => state.equipment)
  const filters = useSelector(state => state.equipment.filters)
  
  const [formVisible, setFormVisible] = useState(false)
  const [editingEquipment, setEditingEquipment] = useState(null)

  useEffect(() => {
    dispatch(fetchEquipment())
  }, [dispatch])

  // Show error messages
  useEffect(() => {
    if (error) {
      message.error(error)
    }
  }, [error])

  // Apply filters
  const filteredEquipment = equipment.filter(item => {
    const matchesCategory = !filters.category || item.category === filters.category
    const matchesStatus = !filters.status || item.status === filters.status
    const matchesSearch = !filters.search || 
      item.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.model?.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.serialNumber?.toLowerCase().includes(filters.search.toLowerCase())
    
    return matchesCategory && matchesStatus && matchesSearch
  })

  const handleAdd = () => {
    setEditingEquipment(null)
    setFormVisible(true)
  }

  const handleEdit = (equipment) => {
    setEditingEquipment(equipment)
    setFormVisible(true)
  }

  const handleDelete = async (id) => {
    try {
      await dispatch(deleteEquipment(id)).unwrap()
      message.success('Équipement supprimé avec succès')
    } catch (error) {
      message.error('Erreur lors de la suppression')
    }
  }

  const handleRefresh = () => {
    dispatch(fetchEquipment())
  }

  const handleFormClose = () => {
    setFormVisible(false)
    setEditingEquipment(null)
  }

  const columns = [
    {
      title: 'ID',
      dataIndex: 'serialNumber',
      key: 'serialNumber',
      width: 120,
    },
    {
      title: 'Nom',
      dataIndex: 'name',
      key: 'name',
      render: (name, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{name}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            {record.model} • {record.serialNumber}
          </div>
        </div>
      ),
    },
    {
      title: 'Spécifications',
      key: 'specs',
      render: (_, record) => (
        <div>
          <div>{record.specifications?.processor}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            {record.specifications?.ram} • {record.specifications?.storage}
          </div>
        </div>
      ),
    },
    {
      title: 'Catégorie',
      dataIndex: 'category',
      key: 'category',
      render: (category) => category || 'Non spécifié',
    },
    {
      title: 'Statut',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const statusConfig = {
          available: { color: 'green', text: 'Disponible' },
          'in-use': { color: 'blue', text: 'En usage' },  // ← UPDATED TO MATCH YOUR API
          maintenance: { color: 'orange', text: 'Maintenance' },
          'out-of-service': { color: 'red', text: 'Hors service' },  // ← UPDATED TO MATCH YOUR API
          reserved: { color: 'purple', text: 'Réservé' },  // ← ADDED
          lost: { color: 'default', text: 'Perdu' }  // ← ADDED
        }
        const config = statusConfig[status] || { color: 'default', text: status }
        return <Tag color={config.color}>{config.text}</Tag>
      },
    },
    {
      title: 'Condition',
      dataIndex: 'condition',
      key: 'condition',
      render: (condition) => {
        const conditionConfig = {
          excellent: { color: 'green', text: 'Excellent' },
          good: { color: 'blue', text: 'Bon' },
          fair: { color: 'orange', text: 'Correct' },
          poor: { color: 'red', text: 'Mauvais' },
          critical: { color: 'red', text: 'Critique' }  // ← ADDED
        }
        const config = conditionConfig[condition] || { color: 'default', text: condition }
        return <Tag color={config.color}>{config.text}</Tag>
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button 
            type="link" 
            icon={<EyeOutlined />} 
            size="small"
            onClick={() => navigate(`/admin/equipment/${record._id}`)}  // ← UPDATED THIS
          >
            Voir
          </Button>
          <Button 
            type="link" 
            icon={<EditOutlined />} 
            size="small"
            onClick={() => handleEdit(record)}
          >
            Modifier
          </Button>
          <Popconfirm
            title="Supprimer l'équipement"
            description="Êtes-vous sûr de vouloir supprimer cet équipement ?"
            onConfirm={() => handleDelete(record._id)}
            okText="Oui"
            cancelText="Non"
          >
            <Button 
              type="link" 
              icon={<DeleteOutlined />} 
              size="small"
              danger
            >
              Supprimer
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button 
          icon={<ReloadOutlined />} 
          onClick={handleRefresh}
          loading={loading}
        >
          Actualiser
        </Button>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Ajouter un Équipement
        </Button>
      </div>

      <Table 
        columns={columns} 
        dataSource={filteredEquipment}
        rowKey="_id"
        loading={loading}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => 
            `${range[0]}-${range[1]} sur ${total} équipements`,
        }}
      />

      <EquipmentForm
        visible={formVisible}
        onCancel={handleFormClose}
        editingEquipment={editingEquipment}
      />
    </>
  )
}

export default EquipmentTable