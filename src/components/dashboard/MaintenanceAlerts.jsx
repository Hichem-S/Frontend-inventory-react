import React from 'react'
import { Card, List, Tag, Button, Empty, Progress, Space } from 'antd'
import { WarningOutlined, CalendarOutlined, ToolOutlined, ClockCircleOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const MaintenanceAlerts = ({ equipment }) => {
  const navigate = useNavigate()

  // Enhanced maintenance alerts with priority
  const maintenanceAlerts = equipment
    .filter(item => {
      const needsAttention = 
        item.status === 'maintenance' || 
        item.condition === 'poor' || 
        item.condition === 'critical' ||
        (item.maintenance?.nextMaintenanceDate && new Date(item.maintenance.nextMaintenanceDate) < new Date())
      
      return needsAttention
    })
    .map(item => {
      let priority = 1
      let type = 'maintenance'
      let description = ''
      
      if (item.condition === 'critical') {
        priority = 3
        type = 'critical'
        description = 'Condition critique - Remplacer immédiatement'
      } else if (item.condition === 'poor') {
        priority = 2
        type = 'poor'
        description = 'Condition mauvaise - Inspection nécessaire'
      } else if (item.status === 'maintenance') {
        priority = 2
        type = 'maintenance'
        description = 'En cours de maintenance'
      } else if (item.maintenance?.nextMaintenanceDate && new Date(item.maintenance.nextMaintenanceDate) < new Date()) {
        priority = 2
        type = 'overdue'
        description = 'Maintenance en retard'
      }

      return {
        ...item,
        priority,
        type,
        description
      }
    })
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 6)

  const getAlertConfig = (item) => {
    const configs = {
      critical: { color: 'red', icon: <WarningOutlined />, text: 'CRITIQUE' },
      poor: { color: 'volcano', icon: <WarningOutlined />, text: 'MAUVAIS' },
      maintenance: { color: 'orange', icon: <ToolOutlined />, text: 'MAINTENANCE' },
      overdue: { color: 'gold', icon: <ClockCircleOutlined />, text: 'EN RETARD' }
    }
    return configs[item.type] || { color: 'default', icon: <WarningOutlined />, text: 'ALERTE' }
  }

  // Calculate maintenance metrics
  const totalAlerts = maintenanceAlerts.length
  const criticalAlerts = maintenanceAlerts.filter(a => a.priority === 3).length
  const maintenanceProgress = equipment.length > 0 ? 
    ((equipment.length - maintenanceAlerts.length) / equipment.length) * 100 : 0

  return (
    <Card 
      title={
        <Space>
          <WarningOutlined />
          Alertes Maintenance
          <Tag color={criticalAlerts > 0 ? 'red' : 'green'}>
            {totalAlerts} alertes
          </Tag>
        </Space>
      }
      extra={
        <Button 
          type="link" 
          size="small"
          onClick={() => navigate('/admin/maintenance')}
        >
          Voir tout
        </Button>
      }
    >
      {/* Maintenance Health Indicator */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span>Santé de l'équipement:</span>
          <span style={{ fontWeight: 'bold', color: maintenanceProgress > 80 ? '#52c41a' : maintenanceProgress > 60 ? '#faad14' : '#f5222d' }}>
            {maintenanceProgress.toFixed(0)}%
          </span>
        </div>
        <Progress 
          percent={maintenanceProgress} 
          status={maintenanceProgress > 80 ? 'success' : maintenanceProgress > 60 ? 'normal' : 'exception'}
          size="small"
        />
      </div>

      {maintenanceAlerts.length > 0 ? (
        <List
          size="small"
          dataSource={maintenanceAlerts}
          renderItem={(item) => {
            const config = getAlertConfig(item)
            return (
              <List.Item
                actions={[
                  <Button 
                    type="link" 
                    size="small"
                    onClick={() => navigate(`/admin/equipment/${item._id}`)}
                  >
                    Détails
                  </Button>
                ]}
              >
                <List.Item.Meta
                  avatar={config.icon}
                  title={
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span>{item.name}</span>
                      <Tag color={config.color} style={{ margin: 0 }}>
                        {config.text}
                      </Tag>
                    </div>
                  }
                  description={
                    <div>
                      <div>{config.description}</div>
                      <div style={{ fontSize: '12px', color: '#999', marginTop: 4 }}>
                        {item.model} • {item.serialNumber}
                      </div>
                    </div>
                  }
                />
              </List.Item>
            )
          }}
        />
      ) : (
        <Empty 
          image={Empty.PRESENTED_IMAGE_SIMPLE} 
          description={
            <div>
              <div>Aucune alerte de maintenance</div>
              <div style={{ fontSize: '12px', color: '#999', marginTop: 8 }}>
                Tous les équipements sont en bon état
              </div>
            </div>
          }
        />
      )}

      {/* Quick Stats */}
      {maintenanceAlerts.length > 0 && (
        <div style={{ marginTop: 16, padding: '12px', background: '#f5f5f5', borderRadius: 6 }}>
          <div style={{ fontSize: '12px', color: '#666' }}>
            <div>• {criticalAlerts} équipements critiques</div>
            <div>• {maintenanceAlerts.filter(a => a.type === 'maintenance').length} en maintenance</div>
            <div>• {maintenanceAlerts.filter(a => a.type === 'overdue').length} maintenance en retard</div>
          </div>
        </div>
      )}
    </Card>
  )
}

export default MaintenanceAlerts