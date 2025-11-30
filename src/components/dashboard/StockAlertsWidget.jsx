import React from 'react'
import { Card, Alert, Empty } from 'antd'
import { WarningOutlined, InfoOutlined } from '@ant-design/icons'

const StockAlertsWidget = () => {
  // Mock stock alerts - in Phase 3 we'll replace with real stock data
  const stockAlerts = [
    {
      type: 'warning',
      message: 'Stock faible pour les projecteurs vidéo (3 restants)',
      description: 'Seulement 3 projecteurs disponibles sur 15'
    },
    {
      type: 'info',
      message: 'Nouveaux ordinateurs portables arrivés',
      description: '15 nouveaux laptops Dell ajoutés au stock'
    }
  ]

  return (
    <Card 
      title={
        <span>
          <InfoOutlined style={{ marginRight: 8 }} />
          Alertes Stock
        </span>
      }
    >
      {stockAlerts.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {stockAlerts.map((alert, index) => (
            <Alert
              key={index}
              message={alert.message}
              description={alert.description}
              type={alert.type}
              showIcon
              icon={alert.type === 'warning' ? <WarningOutlined /> : <InfoOutlined />}
            />
          ))}
        </div>
      ) : (
        <Empty 
          image={Empty.PRESENTED_IMAGE_SIMPLE} 
          description="Aucune alerte de stock"
        />
      )}
    </Card>
  )
}

export default StockAlertsWidget