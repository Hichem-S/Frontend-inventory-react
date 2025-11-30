import React from 'react'
import { Card, Row, Col, Tag, Statistic } from 'antd'
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'
import { WarningOutlined } from '@ant-design/icons'

const EquipmentCharts = ({ equipment }) => {
  // Early return if no data
  if (!equipment || equipment.length === 0) {
    return (
      <Card title="Analytique des Équipements">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <Statistic
            title="Aucune donnée disponible"
            value={0}
            prefix={<WarningOutlined />}
          />
        </div>
      </Card>
    )
  }

  // --- Data Processing ---

  const statusData = Object.entries(
    equipment.reduce((acc, item) => {
      if (item?.status) acc[item.status] = (acc[item.status] || 0) + 1
      return acc
    }, {})
  ).map(([status, count]) => ({ 
    name: getStatusLabel(status), 
    value: count,
    status 
  }))

  const categoryData = Object.entries(
    equipment.reduce((acc, item) => {
      if (item?.category) acc[item.category] = (acc[item.category] || 0) + 1
      return acc
    }, {})
  ).map(([category, count]) => ({ 
    name: getCategoryLabel(category), 
    count: count,
    category 
  })).sort((a, b) => b.count - a.count)

  const conditionData = Object.entries(
    equipment.reduce((acc, item) => {
      if (item?.condition) acc[item.condition] = (acc[item.condition] || 0) + 1
      return acc
    }, {})
  ).map(([condition, count]) => ({ 
    name: getConditionLabel(condition), 
    count: count,
    condition 
  }))

  const valueByCategory = equipment.reduce((acc, item) => {
    if (item?.category) {
      const category = getCategoryLabel(item.category)
      const value = item.purchaseInfo?.purchasePrice || 0
      acc[category] = (acc[category] || 0) + value
    }
    return acc
  }, {})

  const valueData = Object.entries(valueByCategory)
    .map(([category, value]) => ({ 
      category, 
      value: Number(value) || 0 
    }))
    .sort((a, b) => b.value - a.value)

  // --- Metrics ---
  const totalCount = equipment.length
  const availableRate = ((equipment.filter(e => e.status === 'available').length / totalCount) * 100).toFixed(1)
  const maintenanceRate = ((equipment.filter(e => e.status === 'maintenance').length / totalCount) * 100).toFixed(1)
  const criticalRate = ((equipment.filter(e => ['critical', 'poor'].includes(e.condition)).length / totalCount) * 100).toFixed(1)

  // --- Helpers ---
  function getStatusLabel(status) {
    const labels = { 'available': 'Disponible', 'in-use': 'En usage', 'maintenance': 'Maintenance', 'out-of-service': 'Hors service', 'reserved': 'Réservé', 'lost': 'Perdu' }
    return labels[status] || status
  }

  function getCategoryLabel(category) {
    const labels = { 'computers': 'Ordinateurs', 'networking': 'Réseau', 'lab-equipment': 'Laboratoire', 'medical': 'Médical', 'office-equipment': 'Bureau', 'electronics': 'Électronique', 'other': 'Autre' }
    return labels[category] || category
  }

  function getConditionLabel(condition) {
    const labels = { 'excellent': 'Excellent', 'good': 'Bon', 'fair': 'Correct', 'poor': 'Mauvais', 'critical': 'Critique' }
    return labels[condition] || condition
  }

  const statusColors = { 'available': '#52c41a', 'in-use': '#1890ff', 'maintenance': '#fa8c16', 'out-of-service': '#f5222d', 'reserved': '#722ed1', 'lost': '#8c8c8c' }
  const conditionColors = { 'excellent': '#52c41a', 'good': '#1890ff', 'fair': '#faad14', 'poor': '#fa8c16', 'critical': '#f5222d' }

  // --- Render ---
  return (
    <div>
      {/* Charts Row 1 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} lg={12}>
          <Card title="Distribution par Statut">
            <div style={{ width: '100%', height: 300 }}>
              {statusData.length > 0 ? (
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={statusColors[entry.status] || '#8884d8'} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value} équipements`, 'Quantité']} />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChart message="Aucune donnée de statut" />
              )}
            </div>
          </Card>
        </Col>
        
        <Col xs={24} lg={12}>
          <Card title="Équipements par Catégorie">
            <div style={{ width: '100%', height: 300 }}>
              {categoryData.length > 0 ? (
                <ResponsiveContainer>
                  <BarChart data={categoryData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip formatter={(value) => [`${value}`, 'Quantité']} />
                    <Bar dataKey="count" fill="#1890ff" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChart message="Aucune donnée de catégorie" />
              )}
            </div>
          </Card>
        </Col>
      </Row>

      {/* Charts Row 2 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="État des Équipements">
            <div style={{ width: '100%', height: 300 }}>
              {conditionData.length > 0 ? (
                <ResponsiveContainer>
                  <BarChart data={conditionData} layout="vertical" margin={{ top: 20, right: 30, left: 40, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" allowDecimals={false} />
                    <YAxis type="category" dataKey="name" width={80} tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(value) => [`${value}`, 'Quantité']} />
                    <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                      {conditionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={conditionColors[entry.condition] || '#8884d8'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChart message="Aucune donnée de condition" />
              )}
            </div>
          </Card>
        </Col>
        
        <Col xs={24} lg={12}>
          <Card title="Valeur par Catégorie (TND)">
            <div style={{ width: '100%', height: 300 }}>
              {valueData.length > 0 ? (
                <ResponsiveContainer>
                  <BarChart data={valueData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`TND${Number(value).toLocaleString()}`, 'Valeur']} />
                    <Bar dataKey="value" fill="#52c41a" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChart message="Aucune donnée de valeur" />
              )}
            </div>
          </Card>
        </Col>
      </Row>

      {/* Insights Section */}
      <Card 
        title=" Insights & Recommandations" 
        style={{ marginTop: 16 }}
        styles={{ body: { padding: '16px 24px' } }}
      >
        <Row gutter={16}>
          <Col span={8}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: availableRate > 80 ? '#52c41a' : '#faad14' }}>
                {availableRate}%
              </div>
              <div style={{ fontSize: '14px', color: '#666' }}>Taux de disponibilité</div>
              {availableRate < 70 && (
                <Tag color="orange" style={{ marginTop: 8 }}>
                  ⚠️ Considérer plus d'équipements
                </Tag>
              )}
            </div>
          </Col>
          <Col span={8}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: maintenanceRate < 10 ? '#52c41a' : '#faad14' }}>
                {maintenanceRate}%
              </div>
              <div style={{ fontSize: '14px', color: '#666' }}>En maintenance</div>
              {maintenanceRate > 15 && (
                <Tag color="red" style={{ marginTop: 8 }}>
                  🔧 Maintenance élevée
                </Tag>
              )}
            </div>
          </Col>
          <Col span={8}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: criticalRate < 5 ? '#52c41a' : '#f5222d' }}>
                {criticalRate}%
              </div>
              <div style={{ fontSize: '14px', color: '#666' }}>Condition critique</div>
              {criticalRate > 10 && (
                <Tag color="red" style={{ marginTop: 8 }}>
                  🚨 Remplacer bientôt
                </Tag>
              )}
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  )
}

const EmptyChart = ({ message }) => (
  <div style={{ textAlign: 'center', padding: '80px 20px', height: '100%' }}>
    <Statistic
      title={message}
      value={0}
      prefix={<WarningOutlined />}
      valueStyle={{ color: '#999', fontSize: '24px' }}
    />
  </div>
)

export default EquipmentCharts