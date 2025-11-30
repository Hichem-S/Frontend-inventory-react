import React, { useEffect, useMemo } from 'react'
import { Row, Col, Typography, Alert, Card, Space, Empty, Spin } from 'antd'
import { 
  DashboardOutlined, 
  BarChartOutlined, 
  AlertOutlined, 
  HistoryOutlined, 
  ShopOutlined 
} from '@ant-design/icons'
import { useSelector, useDispatch } from 'react-redux'
import { fetchEquipment } from '../../store/slices/equipmentSlice'

// Import components
import StatsOverview from '../../components/dashboard/StatsOverview'
import EquipmentCharts from '../../components/dashboard/EquipmentCharts'
import MaintenanceAlerts from '../../components/dashboard/MaintenanceAlerts'
import RecentActivity from '../../components/dashboard/RecentActivity'
import StockAlertsWidget from '../../components/dashboard/StockAlertsWidget'

const { Title, Text } = Typography

const Dashboard = () => {
  const dispatch = useDispatch()
  const { items: equipment, loading, error } = useSelector(state => state.equipment)

  useEffect(() => {
    dispatch(fetchEquipment())
  }, [dispatch])

  // Memoize stats calculation to improve performance
  const statsData = useMemo(() => {
    if (!equipment) return {}
    return {
      totalEquipment: equipment.length,
      available: equipment.filter(item => item.status === 'available').length,
      inUse: equipment.filter(item => item.status === 'in-use').length,
      underMaintenance: equipment.filter(item => item.status === 'maintenance').length,
      criticalCondition: equipment.filter(item => ['critical', 'poor'].includes(item.condition)).length,
      totalValue: equipment.reduce((sum, item) => sum + (item.purchaseInfo?.purchasePrice || 0), 0),
      currency: 'TND' // ← ADD CURRENCY TO STATS DATA
    }
  }, [equipment])

  if (error) {
    return (
      <Alert
        message="Erreur de chargement"
        description={error}
        type="error"
        showIcon
        style={{ margin: 24 }}
      />
    )
  }

  return (
    <div style={{ paddingBottom: 24 }}>
      {/* Header Section - REMOVED REFRESH BUTTON */}
      <div style={{ marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0 }}>
          <Space>
            <DashboardOutlined style={{ color: '#1890ff' }} />
            Tableau de Bord
          </Space>
        </Title>
        <Text type="secondary" style={{ display: 'block', marginTop: 4, marginLeft: 36 }}>
          Aperçu global de l'inventaire et des opérations
        </Text>
      </div>

      {/* Stats Overview */}
      <div style={{ marginBottom: 24 }}>
        <StatsOverview stats={statsData} loading={loading} />
      </div>

      {/* Main Analytics Section */}
      <Card 
        title={
          <Space>
            <BarChartOutlined />
            <span>Analytique & Performance</span>
          </Space>
        }
        style={{ marginBottom: 24, boxShadow: '0 1px 2px 0 rgba(0,0,0,0.03)' }}
        styles={{ body: { padding: 0 } }}
      >
        {loading && equipment.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center' }}><Spin /></div>
        ) : equipment.length > 0 ? (
          <EquipmentCharts equipment={equipment} />
        ) : (
          <div style={{ padding: '60px 0' }}>
            <Empty description="Aucune donnée disponible pour les graphiques" />
          </div>
        )}
      </Card>

      {/* Secondary Info Grid */}
      <Row gutter={[24, 24]}>
        {/* Left Col: Maintenance & Activity */}
        <Col xs={24} lg={12}>
          <Space direction="vertical" size={24} style={{ width: '100%' }}>
            
            {/* Maintenance Alerts */}
            <Card 
              title={
                <Space>
                  <AlertOutlined style={{ color: '#faad14' }} />
                  <span>Alertes Maintenance</span>
                </Space>
              }
              bordered={false}
              style={{ boxShadow: '0 1px 2px 0 rgba(0,0,0,0.03)' }}
            >
              <MaintenanceAlerts equipment={equipment} />
            </Card>

            {/* Recent Activity */}
            <Card 
              title={
                <Space>
                  <HistoryOutlined />
                  <span>Activité Récente</span>
                </Space>
              }
              bordered={false}
              style={{ boxShadow: '0 1px 2px 0 rgba(0,0,0,0.03)' }}
            >
              <RecentActivity equipment={equipment} />
            </Card>

          </Space>
        </Col>

        {/* Right Col: Stock Alerts */}
        <Col xs={24} lg={12}>
          <Card 
            title={
              <Space>
                <ShopOutlined style={{ color: '#f5222d' }} />
                <span>Alertes de Stock</span>
              </Space>
            }
            bordered={false}
            style={{ height: '100%', boxShadow: '0 1px 2px 0 rgba(0,0,0,0.03)' }}
          >
            <StockAlertsWidget />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Dashboard