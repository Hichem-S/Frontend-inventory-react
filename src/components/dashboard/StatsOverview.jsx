import React from 'react'
import { Row, Col, Card, Statistic } from 'antd'
import { 
  LaptopOutlined, 
  CheckCircleOutlined, 
  ToolOutlined, 
  DollarCircleOutlined,
  UserOutlined,
  WarningOutlined 
} from '@ant-design/icons'

const StatsOverview = ({ stats, loading }) => {
  const {
    totalEquipment,
    available,
    underMaintenance,
    totalValue,
    inUse,
    criticalCondition
  } = stats

  return (
    <Row gutter={16}>
      <Col span={4}>
        <Card>
          <Statistic
            title="Équipements Totaux"
            value={totalEquipment}
            prefix={<LaptopOutlined />}
            valueStyle={{ color: '#1890ff' }}
            loading={loading}
          />
        </Card>
      </Col>
      <Col span={4}>
        <Card>
          <Statistic
            title="Disponibles"
            value={available}
            prefix={<CheckCircleOutlined />}
            valueStyle={{ color: '#52c41a' }}
            loading={loading}
          />
        </Card>
      </Col>
      <Col span={4}>
        <Card>
          <Statistic
            title="En Usage"
            value={inUse}
            prefix={<UserOutlined />}
            valueStyle={{ color: '#722ed1' }}
            loading={loading}
          />
        </Card>
      </Col>
      <Col span={4}>
        <Card>
          <Statistic
            title="En Maintenance"
            value={underMaintenance}
            prefix={<ToolOutlined />}
            valueStyle={{ color: '#fa8c16' }}
            loading={loading}
          />
        </Card>
      </Col>
      <Col span={4}>
        <Card>
          <Statistic
            title="Condition Critique"
            value={criticalCondition}
            prefix={<WarningOutlined />}
            valueStyle={{ color: '#cf1322' }}
            loading={loading}
          />
        </Card>
      </Col>
      <Col span={4}>
        <Card>
          <Statistic
            title="Valeur Totale"
            value={totalValue}
            prefix="TND"
            valueStyle={{ color: '#389e0d' }}
            loading={loading}
            formatter={value => value.toLocaleString()}
          />
        </Card>
      </Col>
    </Row>
  )
}

export default StatsOverview