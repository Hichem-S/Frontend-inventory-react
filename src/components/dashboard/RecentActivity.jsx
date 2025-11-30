import React from 'react'
import { Table, Tag, Typography, Space, Avatar, Empty } from 'antd'
import { 
  DesktopOutlined, 
  CalendarOutlined,
  RightOutlined
} from '@ant-design/icons'
import dayjs from 'dayjs'

const { Text } = Typography

const RecentActivity = ({ equipment }) => {
  
  // 1. Sort by 'createdAt' descending (newest first) and take top 5
  const recentItems = [...(equipment || [])]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  // Helper for Status Colors
  const getStatusColor = (status) => {
    const colors = {
      'available': 'success',
      'in-use': 'processing',
      'maintenance': 'warning',
      'broken': 'error',
      'lost': 'default'
    }
    return colors[status] || 'default'
  }

  // Helper for French Status Labels
  const getStatusLabel = (status) => {
    const labels = {
      'available': 'Disponible',
      'in-use': 'En utilisation',
      'maintenance': 'Maintenance',
      'broken': 'Cassé',
      'lost': 'Perdu'
    }
    return labels[status] || status
  }

  const columns = [
    {
      title: 'Équipement',
      key: 'name',
      render: (_, record) => (
        <Space>
          <Avatar 
            shape="square" 
            style={{ backgroundColor: '#e6f7ff', color: '#1890ff' }}
            icon={<DesktopOutlined />} 
          />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <Text strong style={{ fontSize: '13px' }}>{record.name}</Text>
            <Text type="secondary" style={{ fontSize: '11px' }}>
              {record.model || 'Modèle inconnu'}
            </Text>
          </div>
        </Space>
      ),
    },
    {
      title: 'Date d\'ajout',
      dataIndex: 'createdAt',
      key: 'createdAt',
      align: 'right',
      render: (date) => (
        <Space size={4}>
          <CalendarOutlined style={{ color: '#bfbfbf' }} />
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {dayjs(date).format('DD/MM/YYYY')}
          </Text>
        </Space>
      ),
    },
    {
      title: 'Statut',
      dataIndex: 'status',
      key: 'status',
      align: 'right',
      width: 100,
      render: (status) => (
        <Tag color={getStatusColor(status)} style={{ marginRight: 0 }}>
          {getStatusLabel(status)}
        </Tag>
      ),
    },
  ]

  if (!equipment || equipment.length === 0) {
    return (
      <Empty 
        image={Empty.PRESENTED_IMAGE_SIMPLE} 
        description="Aucune activité récente" 
      />
    )
  }

  return (
    <Table
      dataSource={recentItems}
      columns={columns}
      rowKey="_id" // Ensure this matches your DB ID field (usually _id or id)
      pagination={false}
      size="small"
      showHeader={false} // Optional: Hide header for a cleaner "widget" look
      style={{ margin: '-12px -12px' }} // Pull edges to fill card
    />
  )
}

export default RecentActivity